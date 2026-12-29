## OD3M 二进制格式

`opendeaf.motion.v3` 为 `opendeaf.vrm55.v1` 骨架传输 30 Hz 的动作数据。每个数据块由 40 字节的头部和 `frame_count × 800` 字节的数据组成。多字节数值采用小端序。UUID 占 16 字节，沿用标准 UUID 的字节顺序。[传输格式规范](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#od3m-chunk)

### 40 字节的数据块头

| 头部偏移量 | 内容 |
| --- | --- |
| 0–7 | `OD3M` 魔数、u16 版本 `3`、u16 标志（第 0 位表示最后一块） |
| 8–23 | 流 UUID |
| 24–31 | u32 首帧绝对索引、u16 帧数、u16 帧步长 `800` |
| 32–39 | u32 元数据版本、预留的 u32 零值 |

### 每帧 800 字节的动作数据

| 帧偏移量 | 内容 |
| --- | --- |
| 0–11 | 根节点 XYZ 坐标，单位为米，三个 float32 值 |
| 12–671 | 55 组局部旋转增量，每根骨骼六个 float16 值 |
| 672–775 | 52 个 ARKit 表情权重，float16 值域为 `[0, 1]` |
| 776–783 | u16 接触字段、六个预留零字节 |
| 784–799 | u64 骨骼有效性掩码和 u64 表情有效性掩码 |

解码前检查确切长度、保留字段、标志位和帧索引范围。零帧数据块也可以带结束标志。有效性位为 1 表示已观测。未观测的骨骼使用规范指定的单位旋转增量，表情权重为正零。接触字段的第 0 至 7 位与第 8 至 15 位的观测标记一一对应。观测位为 0 表示接触状态未知。[帧有效性和接触信息](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#frame)

## VRM55 与骨架重定向

传输顺序与骨架文件的数组索引一致。接收流之前，请核对 `rig_id` 和 `rig_hash`。参考 T 姿势使用右手坐标系，+X 指向手语使用者的左侧、+Y 向上、+Z 向前。每组旋转的六个数值是局部旋转增量矩阵的前两列。重建标准正交基后，依次组合父节点旋转、静止姿势旋转和局部旋转增量，再映射至虚拟角色的绑定轴。保留有效性掩码用于回放和插值。[骨架 JSON](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/rig-vrm55.json) · [静止姿势和旋转规则](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#rig-and-rest-pose)

## 验证公开测试数据

安装公开源码中的 Python 依赖后，在其根目录执行以下命令。参考解码器验证每个数据块，包括浮点数范围和掩码要求的标准填充值。示例用配套的 JSON 文件核对两个有效样本，并确认解码器拒绝每个无效样本。[参考解码器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/python/opendeaf_pose/motion_v3.py#L146-L213) · [标准测试数据](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden)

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
