// OpenDeaf motion wire v3, sections “OD3M chunk” and “Frame”:
// https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#od3m-chunk

const MAGIC = 0x4f44334d;
const VERSION = 3;
const FPS = 30;
const HEADER_BYTES = 40;
const FRAME_BYTES = 800;
const BONE_COUNT = 55;
const FACE_COUNT = 52;
const ROTATIONS = 12;
const FACE_WEIGHTS = 672;
const FRAME_RESERVED = 778;
const BONE_MASK = 784;
const FACE_MASK = 792;
const IDENTITY_WORDS = [0x3c00, 0, 0, 0, 0x3c00, 0];

const ERROR_MESSAGES = {
  TRUNCATED_HEADER: "The OD3M header requires 40 bytes.",
  INVALID_MAGIC: "The first four bytes must spell OD3M.",
  UNSUPPORTED_VERSION: "The inspector supports OD3M version 3.",
  INVALID_FLAGS: "Only the final-chunk flag (bit 0) may be set.",
  INVALID_STRIDE: "An OD3M v3 frame must occupy 800 bytes.",
  NONZERO_HEADER_RESERVED: "The header's reserved bytes must be zero.",
  FRAME_INDEX_OVERFLOW: "The last frame index exceeds the unsigned 32-bit range.",
  TRUNCATED_PAYLOAD: "The packet ends before the declared frames are complete.",
  TRAILING_BYTES: "The packet contains bytes after the declared frames.",
  NONZERO_FRAME_RESERVED: "The frame's reserved bytes must be zero.",
  INVALID_BONE_MASK: "The bone mask sets bits above bone 54.",
  INVALID_FACE_MASK: "The face mask sets bits above channel 51.",
  NONFINITE_ROOT: "Root coordinates must be finite.",
  NONFINITE_ROTATION: "Rotation components must be finite.",
  ZERO_ROTATION_COLUMN: "Both observed rotation columns must have nonzero length.",
  COLLINEAR_ROTATION_COLUMNS: "The observed rotation columns are too close to parallel.",
  INVALID_MASKED_ROTATION: "A masked bone must use the canonical identity rotation words.",
  NONFINITE_FACE_WEIGHT: "Face weights must be finite.",
  FACE_WEIGHT_OUT_OF_RANGE: "Face weights must be between zero and one inclusive.",
  INVALID_MASKED_FACE_WEIGHT: "A masked face channel must use the positive zero word.",
};

export type PacketErrorCode = keyof typeof ERROR_MESSAGES;

export interface PacketMetadata {
  magic: "OD3M";
  version: 3;
  schemaId: "opendeaf.motion.v3";
  streamId: string;
  firstFrameIndex: number;
  endFrameIndexExclusive: number;
  frameCount: number;
  frameStride: number;
  metadataRevision: number;
  final: boolean;
  /** Fixed by the v3 specification. */
  fps: 30;
  /** Playback span for this chunk, including one sample period per frame. */
  durationSeconds: number;
  byteLength: number;
  headerBytes: number;
  payloadBytes: number;
}

export interface PacketError {
  code: PacketErrorCode;
  message: string;
  /** Zero-based byte offset of the field, or the first missing/extra byte. */
  offset: number;
  /** Absolute frame index in the stream, when the error is within a frame. */
  frameIndex?: number;
}

type PacketFailure = { ok: false; error: PacketError };
export type PacketInspection = { ok: true; metadata: PacketMetadata } | PacketFailure;

function invalid(code: PacketErrorCode, offset: number, frameIndex?: number): PacketFailure {
  const error: PacketError = { code, message: ERROR_MESSAGES[code], offset };
  if (frameIndex !== undefined) error.frameIndex = frameIndex;
  return { ok: false, error };
}

// Call after checking for the reserved binary16 exponent (NaN or infinity).
function finiteHalf(word: number): number {
  const exponent = (word >> 10) & 31;
  const fraction = word & 1023;
  const magnitude = exponent === 0 ? fraction * 2 ** -24 : (1024 + fraction) * 2 ** (exponent - 25);
  return word & 0x8000 ? -magnitude : magnitude;
}

function observed(view: DataView, mask: number, channel: number): boolean {
  return (view.getUint8(mask + (channel >> 3)) & (1 << (channel & 7))) !== 0;
}

function inspectFrame(view: DataView, start: number, frameIndex: number, rotation: Float64Array): PacketFailure | undefined {
  if (view.getUint16(start + BONE_MASK + 6, true) & 0xff80) {
    return invalid("INVALID_BONE_MASK", start + BONE_MASK, frameIndex);
  }
  if (view.getUint16(start + FACE_MASK + 6, true) & 0xfff0) {
    return invalid("INVALID_FACE_MASK", start + FACE_MASK, frameIndex);
  }
  for (let offset = start + FRAME_RESERVED; offset < start + BONE_MASK; offset++) {
    if (view.getUint8(offset)) return invalid("NONZERO_FRAME_RESERVED", offset, frameIndex);
  }
  for (let offset = start; offset < start + ROTATIONS; offset += 4) {
    if (!Number.isFinite(view.getFloat32(offset, true))) return invalid("NONFINITE_ROOT", offset, frameIndex);
  }

  for (let bone = 0; bone < BONE_COUNT; bone++) {
    const basis = start + ROTATIONS + 12 * bone;
    const isObserved = observed(view, start + BONE_MASK, bone);
    for (let component = 0; component < IDENTITY_WORDS.length; component++) {
      const offset = basis + 2 * component;
      const word = view.getUint16(offset, true);
      if ((word & 0x7c00) === 0x7c00) return invalid("NONFINITE_ROTATION", offset, frameIndex);
      if (isObserved) rotation[component] = finiteHalf(word);
      else if (word !== IDENTITY_WORDS[component]) return invalid("INVALID_MASKED_ROTATION", offset, frameIndex);
    }
    if (!isObserved) continue;

    const [ax, ay, az, bx, by, bz] = rotation;
    const aLength = Math.hypot(ax, ay, az);
    const bLength = Math.hypot(bx, by, bz);
    if (!aLength) return invalid("ZERO_ROTATION_COLUMN", basis, frameIndex);
    if (!bLength) return invalid("ZERO_ROTATION_COLUMN", basis + 6, frameIndex);
    const x = ax / aLength, y = ay / aLength, z = az / aLength;
    const u = bx / bLength, v = by / bLength, w = bz / bLength;
    if (Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) <= 1e-6) {
      return invalid("COLLINEAR_ROTATION_COLUMNS", basis, frameIndex);
    }
  }

  for (let channel = 0; channel < FACE_COUNT; channel++) {
    const offset = start + FACE_WEIGHTS + 2 * channel;
    const word = view.getUint16(offset, true);
    if ((word & 0x7c00) === 0x7c00) return invalid("NONFINITE_FACE_WEIGHT", offset, frameIndex);
    // Positive binary16 words are ordered by value. Observed negative zero is valid.
    if (word > 0x3c00 && word !== 0x8000) return invalid("FACE_WEIGHT_OUT_OF_RANGE", offset, frameIndex);
    if (word !== 0 && !observed(view, start + FACE_MASK, channel)) {
      return invalid("INVALID_MASKED_FACE_WEIGHT", offset, frameIndex);
    }
  }
  // Every contact word is valid, including a set value bit for an unobserved relation.
}

/** Inspects one complete binary chunk. Stream-level control messages are separate. */
export function inspectPacket(bytes: Uint8Array): PacketInspection {
  if (bytes.byteLength < HEADER_BYTES) return invalid("TRUNCATED_HEADER", bytes.byteLength);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0) !== MAGIC) return invalid("INVALID_MAGIC", 0);
  if (view.getUint16(4, true) !== VERSION) return invalid("UNSUPPORTED_VERSION", 4);
  const flags = view.getUint16(6, true);
  if (flags > 1) return invalid("INVALID_FLAGS", 6);
  if (view.getUint16(30, true) !== FRAME_BYTES) return invalid("INVALID_STRIDE", 30);
  if (view.getUint32(36, true) !== 0) return invalid("NONZERO_HEADER_RESERVED", 36);

  const firstFrameIndex = view.getUint32(24, true);
  const frameCount = view.getUint16(28, true);
  const endFrameIndexExclusive = firstFrameIndex + frameCount;
  if (endFrameIndexExclusive > 0x100000000) return invalid("FRAME_INDEX_OVERFLOW", 24);
  const payloadBytes = frameCount * FRAME_BYTES;
  const expectedLength = HEADER_BYTES + payloadBytes;
  if (bytes.byteLength < expectedLength) return invalid("TRUNCATED_PAYLOAD", bytes.byteLength);
  if (bytes.byteLength > expectedLength) return invalid("TRAILING_BYTES", expectedLength);

  const rotation = new Float64Array(IDENTITY_WORDS.length);
  for (let i = 0; i < frameCount; i++) {
    const error = inspectFrame(view, HEADER_BYTES + i * FRAME_BYTES, firstFrameIndex + i, rotation);
    if (error) return error;
  }

  const uuid = Array.from(bytes.subarray(8, 24), byte => byte.toString(16).padStart(2, "0")).join("");
  const streamId = [uuid.slice(0, 8), uuid.slice(8, 12), uuid.slice(12, 16), uuid.slice(16, 20), uuid.slice(20)].join("-");
  return {
    ok: true,
    metadata: {
      magic: "OD3M",
      version: VERSION,
      schemaId: "opendeaf.motion.v3",
      streamId,
      firstFrameIndex,
      endFrameIndexExclusive,
      frameCount,
      frameStride: FRAME_BYTES,
      metadataRevision: view.getUint32(32, true),
      final: flags === 1,
      fps: FPS,
      durationSeconds: frameCount / FPS,
      byteLength: bytes.byteLength,
      headerBytes: HEADER_BYTES,
      payloadBytes,
    },
  };
}

/** A fresh synthetic final chunk with two static frames and a single observed bone. */
export function samplePacket(): Uint8Array {
  const frameCount = 2;
  const bytes = new Uint8Array(HEADER_BYTES + frameCount * FRAME_BYTES);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, MAGIC);
  view.setUint16(4, VERSION, true);
  view.setUint16(6, 1, true);
  // 01234567-89ab-4cde-8f01-23456789abcd
  view.setUint32(8, 0x01234567);
  view.setUint32(12, 0x89ab4cde);
  view.setUint32(16, 0x8f012345);
  view.setUint32(20, 0x6789abcd);
  view.setUint16(28, frameCount, true);
  view.setUint16(30, FRAME_BYTES, true);

  for (let i = 0; i < frameCount; i++) {
    const start = HEADER_BYTES + i * FRAME_BYTES;
    view.setFloat32(start + 4, 1, true);
    view.setUint8(start + BONE_MASK, 1);
    for (let bone = 0; bone < BONE_COUNT; bone++) {
      const basis = start + ROTATIONS + 12 * bone;
      view.setUint16(basis, IDENTITY_WORDS[0], true);
      view.setUint16(basis + 8, IDENTITY_WORDS[4], true);
    }
  }
  return bytes;
}
