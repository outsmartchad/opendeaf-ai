import assert from "node:assert/strict";
import { inspectPacket, samplePacket } from "../src/lib/od3m.ts";

const sample = samplePacket();
const metadata = {
  magic: "OD3M",
  version: 3,
  schemaId: "opendeaf.motion.v3",
  streamId: "01234567-89ab-4cde-8f01-23456789abcd",
  firstFrameIndex: 0,
  endFrameIndexExclusive: 2,
  frameCount: 2,
  frameStride: 800,
  metadataRevision: 0,
  final: true,
  fps: 30,
  durationSeconds: 2 / 30,
  byteLength: 1640,
  headerBytes: 40,
  payloadBytes: 1600,
};
assert.deepEqual(inspectPacket(sample), { ok: true, metadata });
assert.deepEqual(samplePacket(), sample);
assert.notEqual(samplePacket().buffer, sample.buffer);

const container = new Uint8Array(sample.length + 7);
container.set(sample, 3);
assert.deepEqual(inspectPacket(container.subarray(3, 3 + sample.length)), { ok: true, metadata });

function edit(change, original = sample) {
  const bytes = original.slice();
  change(new DataView(bytes.buffer));
  return bytes;
}

function rejects(bytes, code, offset, frameIndex) {
  const result = inspectPacket(bytes);
  assert.equal(result.ok, false, code);
  assert.equal(result.error.code, code);
  assert.equal(result.error.offset, offset, code);
  assert.equal(result.error.frameIndex, frameIndex, code);
  assert.ok(result.error.message);
}

const header = sample.subarray(0, 40);
const empty = edit(view => view.setUint16(28, 0, true), header);
for (const final of [false, true]) {
  const chunk = edit(view => view.setUint16(6, Number(final), true), empty);
  assert.deepEqual(inspectPacket(chunk), {
    ok: true,
    metadata: { ...metadata, final, endFrameIndexExclusive: 0, frameCount: 0, durationSeconds: 0, byteLength: 40, payloadBytes: 0 },
  });
}

const lastTwo = edit(view => {
  view.setUint32(24, 0xfffffffe, true);
  view.setUint32(32, 0xffffffff, true);
});
assert.deepEqual(inspectPacket(lastTwo), {
  ok: true,
  metadata: { ...metadata, firstFrameIndex: 0xfffffffe, endFrameIndexExclusive: 0x100000000, metadataRevision: 0xffffffff },
});

const observedEdges = edit(view => {
  view.setUint16(52, 0x0001, true); // Smallest positive half, nonzero column.
  view.setUint16(54, 0x8000, true); // Observed signed zero.
  view.setUint16(712, 0x8000, true);
  view.setUint16(714, 0x0001, true);
  view.setUint16(814, 0x3c00, true); // Face channel 51.
  view.setUint8(832, 3);
  view.setUint8(838, 8);
  view.setUint16(816, 0x00ff, true); // Values set with no contact observations.
});
assert.deepEqual(inspectPacket(observedEdges), { ok: true, metadata });

rejects(new Uint8Array(), "TRUNCATED_HEADER", 0);
rejects(sample.subarray(0, 39), "TRUNCATED_HEADER", 39);
rejects(header, "TRUNCATED_PAYLOAD", 40);
rejects(sample.subarray(0, 1639), "TRUNCATED_PAYLOAD", 1639);
rejects(new Uint8Array([...sample, 0]), "TRAILING_BYTES", 1640);

const mutations = [
  ["INVALID_MAGIC", 0, view => view.setUint8(0, 0)],
  ["UNSUPPORTED_VERSION", 4, view => view.setUint16(4, 4, true)],
  ["INVALID_FLAGS", 6, view => view.setUint16(6, 0x101, true)],
  ["INVALID_STRIDE", 30, view => view.setUint16(30, 799, true)],
  ["NONZERO_HEADER_RESERVED", 36, view => view.setUint8(39, 1)],
  ["FRAME_INDEX_OVERFLOW", 24, view => view.setUint32(24, 0xffffffff, true)],
  ["NONZERO_FRAME_RESERVED", 823, view => view.setUint8(823, 1), 0],
  ["INVALID_BONE_MASK", 824, view => view.setUint8(830, 0x80), 0],
  ["INVALID_FACE_MASK", 832, view => view.setUint8(838, 0x10), 0],
  ["NONFINITE_ROOT", 40, view => view.setFloat32(40, NaN, true), 0],
  ["NONFINITE_ROTATION", 52, view => view.setUint16(52, 0xfc00, true), 0],
  ["ZERO_ROTATION_COLUMN", 52, view => view.setUint16(52, 0, true), 0],
  ["ZERO_ROTATION_COLUMN", 58, view => view.setUint16(60, 0, true), 0],
  ["COLLINEAR_ROTATION_COLUMNS", 52, view => {
    view.setUint16(58, 0x3c00, true);
    view.setUint16(60, 0x0001, true);
  }, 0],
  ["INVALID_MASKED_ROTATION", 66, view => view.setUint16(66, 0x8000, true), 0],
  ["NONFINITE_FACE_WEIGHT", 712, view => view.setUint16(712, 0x7e00, true), 0],
  ["FACE_WEIGHT_OUT_OF_RANGE", 712, view => view.setUint16(712, 0x3c01, true), 0],
  ["FACE_WEIGHT_OUT_OF_RANGE", 712, view => view.setUint16(712, 0x8001, true), 0],
  ["INVALID_MASKED_FACE_WEIGHT", 712, view => view.setUint16(712, 0x8000, true), 0],
  ["NONFINITE_ROOT", 848, view => view.setFloat32(848, Infinity, true), 0xffffffff, lastTwo],
];
for (const [code, offset, change, frameIndex, original] of mutations) {
  rejects(edit(change, original), code, offset, frameIndex);
}

console.log("OD3M inspector tests passed");
