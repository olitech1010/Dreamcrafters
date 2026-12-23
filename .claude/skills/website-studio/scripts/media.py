"""python3 media.py manifest.json <public-dir>
manifest: [{"name": "hero", "src": "<https url or local file>", "width": 2200, "source": "Unsplash"}]
Writes <public-dir>/images/<name>.webp and <public-dir>/CREDITS.md."""
import io, json, os, sys, urllib.request
from PIL import Image

items, public = json.load(open(sys.argv[1])), sys.argv[2]
os.makedirs(f"{public}/images", exist_ok=True)
rows = []
for it in items:
    src = it["src"]
    if src.startswith("https://"):
        data = urllib.request.urlopen(urllib.request.Request(src, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    else:
        data = open(src, "rb").read()
    im = Image.open(io.BytesIO(data)).convert("RGB")
    width = it.get("width", 1400)
    im.thumbnail((width, width))
    im.save(f"{public}/images/{it['name']}.webp", "WEBP", quality=76, method=6)
    rows.append(f"| images/{it['name']}.webp | {it['source']} | {src.split('?')[0] if src.startswith('https') else 'generated or supplied'} |")
    print(it["name"], im.size)
open(f"{public}/CREDITS.md", "w").write("# Media credits\n\n| File | Source | URL |\n|---|---|---|\n" + "\n".join(rows) + "\n")
