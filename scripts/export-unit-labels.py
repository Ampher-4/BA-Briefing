"""从游戏 GUI 资源包、BA-Units 的 tables 目录和 BA-DeckEditor 的 thumbnails 目录重建单位标签。"""
import argparse
import json
from pathlib import Path

from PIL import Image
import UnityPy

ROOT = Path(__file__).resolve().parents[1]
HUD = ("Label_BG", "Label_Border", "Label_StressGlow", "Label_HP_Bg", "Label_HP_Outline",
       "Label_HP_Progress", "LabelIcon_AimShoot", "LabelIcon_AmmoLoad", "LabelIcon_Optics", "LabelIcon_Mobility",
       "Label_SupplyIcon", "LabelIcon_Radar")


def save_json(path, value):
    path.write_bytes((json.dumps(value, separators=(",", ":")) + "\n").encode())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ("gui_bundle", "tables", "thumbnails"):
        parser.add_argument(arg, type=Path)
    args = parser.parse_args()
    out = ROOT / "src/replay/unit-label-assets"
    out.mkdir(exist_ok=True)

    env = UnityPy.load(str(args.gui_bundle))
    sprites = {obj.peek_name(): obj for obj in env.objects if obj.type.name == "Sprite"}
    for name in HUD:
        sprites[name].read().image.convert("RGBA").save(out / (name + ".png"))

    def table(name):
        return json.loads((args.tables / (name + ".json")).read_bytes())

    units = {row["Id"]: row for row in table("Units")}
    mods = {row["Id"]: row for row in table("Modifications")}
    options = sorted(table("Options"), key=lambda opt: (mods[opt["ModificationId"]]["Order"], opt["ModificationId"], opt["Id"]))
    armors = {r["Id"]: r for r in table("Armors")}
    health = {r["UnitId"]: armors[r["ArmorId"]]["MaxHealthPoints"] for r in table("UnitArmors") if armors[r["ArmorId"]]["IsDefault"]}
    save_json(ROOT / "src/import/status-limits.json", {
        "units": {uid: [health.get(uid), row["MaxStress"]] for uid, row in units.items()},
        "armorOptions": {o["Id"]: armors[o["ArmorId"]]["MaxHealthPoints"] for o in options if o["ArmorId"] in armors},
    })

    names = {u["ThumbnailFileName"] for u in units.values()} | {o["ThumbnailOverride"] for o in options}
    keys = sorted(n for n in names if n and (args.thumbnails / (n + ".webp")).is_file())
    index = {name: i for i, name in enumerate(keys)}
    atlas = Image.new("RGBA", (16 * 104, ((len(keys) + 15) // 16) * 54))
    for i, name in enumerate(keys):
        with Image.open(args.thumbnails / (name + ".webp")) as src:
            im = src.convert("RGBA")
        im.thumbnail((104, 54), Image.Resampling.LANCZOS)
        atlas.paste(im, ((i % 16) * 104 + (104 - im.width) // 2, (i // 16) * 54 + (54 - im.height) // 2))
    atlas.save(out / "units.webp", lossless=True, method=6)
    # 基础剪影在首位。按改型顺序先应用替换单位，再应用显式 ThumbnailOverride，与 BA-DeckEditor 相同。
    rows = {uid: [index.get(u["ThumbnailFileName"], -1)] for uid, u in units.items()}
    for field in ("ReplaceUnitId", "ThumbnailOverride"):
        for opt in options:
            value = opt[field]
            name = units.get(value, {}).get("ThumbnailFileName") if field == "ReplaceUnitId" else value
            if name in index:
                rows[mods[opt["ModificationId"]]["UnitId"]].extend([opt["Id"], index[name]])
    save_json(out / "units.json", rows)


if __name__ == "__main__":
    main()
