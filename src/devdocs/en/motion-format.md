## OD3M binary layout

`opendeaf.motion.v3` carries 30 Hz motion for the `opendeaf.vrm55.v1` rig. Each chunk has a 40-byte header followed by `frame_count × 800` bytes. Multibyte numbers are little-endian. The UUID occupies 16 bytes in canonical UUID order. [Wire specification](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#od3m-chunk)

### 40-byte chunk header

| Header offset | Contents |
| --- | --- |
| 0–7 | `OD3M` magic, u16 version `3`, u16 flags (bit 0 means final) |
| 8–23 | Stream UUID |
| 24–31 | u32 first absolute frame index, u16 frame count, u16 stride `800` |
| 32–39 | u32 metadata revision, u32 reserved zero |

### 800-byte motion frame

| Frame offset | Contents |
| --- | --- |
| 0–11 | Root XYZ in meters, three float32 values |
| 12–671 | 55 local rotation deltas, six float16 values per bone |
| 672–775 | 52 ARKit face weights, float16 values in `[0, 1]` |
| 776–783 | u16 contact word, six reserved zero bytes |
| 784–799 | u64 bone validity mask, then u64 face validity mask |

Check the exact length, reserved fields, flag bits and frame-index bounds before decoding. A zero-frame chunk can carry the final flag. A set validity bit means observed. Missing bones carry the canonical identity delta, and missing face weights carry positive zero. Contact bits 0–7 have matching observation bits 8–15. A clear observation bit means unknown. [Frame validity and contacts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#frame)

## VRM55 and retargeting

Use the rig file's array indices as wire order. Before accepting a stream, check both `rig_id` and `rig_hash`. The reference T-pose uses right-handed axes with +X toward the signer's left, +Y up and +Z forward. Each six-value rotation stores the first two columns of a local delta. Reconstruct an orthonormal basis, then compose parent rotation, rest rotation and local delta before mapping to the avatar's bind axes. Keep validity masks for replay and interpolation. [Rig JSON](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/rig-vrm55.json) · [Rest pose and rotation rules](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#rig-and-rest-pose)

## Validate the public fixtures

Run from the public checkout with its Python dependencies installed. The reference decoder validates each chunk, including float ranges and canonical masked values. This example checks both positive fixtures against their JSON sidecars and requires the decoder to reject every negative fixture. [Reference decoder](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/python/opendeaf_pose/motion_v3.py#L146-L213) · [Golden fixtures](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden)

```sh
PYTHONPATH=packages/pose/python python - <<'PY'
import json
from pathlib import Path

from opendeaf_pose.motion_v3 import unpack_chunk

golden = Path("packages/pose/spec/motion-v3/golden")
for name in ("golden_chunk_valid", "golden_chunk_contact_masked"):
    expected = json.loads((golden / f"{name}.json").read_text())
    chunk = unpack_chunk((golden / f"{name}.od3m").read_bytes())
    assert str(chunk.stream_id) == expected["stream_id"]
    assert chunk.first_frame_index == expected["first_frame_index"]
    assert chunk.metadata_revision == expected["metadata_revision"]
    assert chunk.final == expected["final"]
    for frame, want in zip(chunk.frames, expected["frames"], strict=True):
        assert list(frame.root) == want["root"]
        assert [list(rotation) for rotation in frame.rotations] == want["rotations"]
        assert list(frame.face) == want["face"]
        assert frame.contact_word == want["contact_word"]
        assert frame.bone_mask == int(want["bone_mask"], 16)
        assert frame.face_mask == int(want["face_mask"], 16)
    print(name, len(chunk.frames), chunk.final)

invalid = sorted(golden.glob("invalid_*.od3m"))
assert invalid, "Missing invalid fixtures"
for fixture in invalid:
    try:
        unpack_chunk(fixture.read_bytes())
    except ValueError:
        continue
    raise AssertionError(f"Unexpectedly accepted {fixture.name}")
print("Rejected invalid fixtures:", len(invalid))
PY
```
