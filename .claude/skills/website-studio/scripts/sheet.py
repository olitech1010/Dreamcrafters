"""python3 sheet.py <image-folder> <out.png> - labelled contact sheet."""
import glob, os, sys
from PIL import Image, ImageDraw

folder, out = sys.argv[1], sys.argv[2]
files = [f for f in sorted(glob.glob(os.path.join(folder, "*"))) if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and os.path.getsize(f) > 3000]
if not files:
    sys.exit("no images found")
sheet = Image.new("RGB", (1500, 240 * ((len(files) + 4) // 5)), "white")
draw = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    im.thumbnail((296, 220))
    x, y = (i % 5) * 300, (i // 5) * 240
    sheet.paste(im, (x, y))
    draw.text((x + 2, y + 224), os.path.basename(f)[:45], fill="black")
sheet.save(out)
