# Media

## Stock
Unsplash, Pexels (photos) and Coverr (video) allow free commercial use; check the licence on the page for anything marked paid (e.g. Unsplash+).
Their search pages often refuse automated requests while image servers work. Use web search to find photo IDs, then:
- `https://images.unsplash.com/photo-<id>?w=1600&q=80&fm=jpg`
- `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1600`
- `https://cdn.coverr.co/videos/<slug>/720p.mp4`
Download candidates, run `scripts/sheet.py`, look, then keep the good ones. Compress video with
`ffmpeg -i in.mp4 -t 12 -an -c:v libx264 -crf 30 -movflags +faststart out.mp4` and save a poster frame.

## Generated
Only for people scenes or things stock lacks. Prompt as a photograph: "candid documentary DSLR photograph, 50mm, natural skin texture ... seen from behind / only hands, faces not visible. Not an illustration, not a render. No text, no logos."
Look at the result at full size: models sometimes return flat illustration. In the first build a Gemini image model on the Figma connector gave photographic results most of the time; a second choice of model gave illustration. Credits are limited, so generate few and ask before spending much.

## Sizes
Hero 2200 px wide, cards 900, portfolio 1100. WebP quality about 76. A generated 1200 px image looks soft as a full-width hero.
