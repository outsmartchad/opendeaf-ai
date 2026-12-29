## OD3M 二進制格式

`opendeaf.motion.v3` 為 `opendeaf.vrm55.v1` 骨架傳送 30 Hz 的動作資料。每個資料塊有 40 位元組的標頭，其後是 `frame_count × 800` 位元組的資料。多位元組數值採用小端序。UUID 佔 16 位元組，沿用標準 UUID 的位元組次序。[傳輸格式規格](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#od3m-chunk)

### 40 位元組的區塊標頭

| 標頭偏移量 | 內容 |
| --- | --- |
| 0–7 | `OD3M` 識別字元、u16 版本 `3`、u16 旗標（第 0 位元代表最後一塊） |
| 8–23 | 串流 UUID |
| 24–31 | u32 首幀的絕對索引、u16 幀數、u16 每幀步距 `800` |
| 32–39 | u32 元資料版本、預留的 u32 零值 |

### 每幀 800 位元組的動作資料

| 幀偏移量 | 內容 |
| --- | --- |
| 0–11 | 根節點 XYZ 座標，單位為米，三個 float32 值 |
| 12–671 | 55 組局部旋轉增量，每根骨骼六個 float16 值 |
| 672–775 | 52 個 ARKit 表情權重，float16 值域為 `[0, 1]` |
| 776–783 | u16 接觸欄位、六個預留零位元組 |
| 784–799 | u64 骨骼有效性遮罩及 u64 表情有效性遮罩 |

解碼前檢查確切長度、預留欄位、旗標及幀索引範圍。零幀資料塊也可帶有結束旗標。有效性位元設為 1 代表有觀測值。沒有觀測值的骨骼使用規格指定的單位旋轉增量，表情權重則為正零。接觸欄位的第 0 至 7 位元對應第 8 至 15 位元的觀測標記。觀測位元為 0 表示接觸狀態未知。[幀有效性及接觸資訊](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#frame)

## VRM55 及骨架重定向

傳輸次序與骨架檔案的陣列索引一致。接收串流前，請核對 `rig_id` 和 `rig_hash`。參考 T 姿勢採用右手座標系，+X 指向手語使用者的左方、+Y 向上、+Z 向前。每組旋轉的六個數值是局部旋轉增量矩陣的首兩欄。重建正交歸一基底後，依次組合父節點旋轉、靜止姿勢旋轉及局部旋轉增量，再映射至虛擬角色的綁定軸。保留有效性遮罩以供重播和插值。[骨架 JSON](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/rig-vrm55.json) · [靜止姿勢及旋轉規則](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#rig-and-rest-pose)

## 驗證公開測試資料

安裝公開原始碼的 Python 依賴項後，在其根目錄執行以下指令。參考解碼器驗證每個資料塊，包括浮點數範圍及遮罩所要求的標準填充值。範例用配套的 JSON 檔案核對兩個有效樣本，並確認解碼器拒絕每個無效樣本。[參考解碼器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/python/opendeaf_pose/motion_v3.py#L146-L213) · [標準測試資料](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden)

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
