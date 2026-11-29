"""Reproduce the original MIT-licensed Retro Space UI icon (requires Pillow)."""

from pathlib import Path

from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
scale = 4
image = Image.new("RGBA", (256 * scale, 256 * scale), (0, 0, 0, 0))
draw = ImageDraw.Draw(image)


def box(values):
    return tuple(round(value * scale) for value in values)


ink = "#173e42"
cream = "#f5eacb"
mint = "#91baa6"
orange = "#dc6841"
draw.rounded_rectangle(box((12, 12, 244, 244)), radius=50 * scale, fill=ink)
draw.rounded_rectangle(box((22, 22, 234, 234)), radius=40 * scale, outline=cream, width=3 * scale)
draw.ellipse(box((66, 66, 190, 190)), fill=mint, outline=cream, width=4 * scale)
draw.arc(box((35, 99, 221, 161)), start=0, end=360, fill=orange, width=12 * scale)
draw.arc(box((66, 66, 190, 190)), start=180, end=360, fill=cream, width=4 * scale)
for x, y, radius in [(55, 59, 10), (201, 194, 8)]:
    draw.polygon(
        [box((x, y - radius)), box((x + radius, y)), box((x, y + radius)), box((x - radius, y))],
        fill=cream,
    )
for size, name in [(256, "icon.png"), (512, "icon@2x.png")]:
    target = root / "custom_components/retro_space_ui/brand" / name
    target.parent.mkdir(parents=True, exist_ok=True)
    image.resize((size, size), Image.Resampling.LANCZOS).save(target)
    print(target.relative_to(root))
