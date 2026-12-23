// node logo.js logo.json  (needs: npm i opentype.js@1 @fontsource/<font>)
// logo.json: {"line1":"ACME","line2":"BUILDERS","accent":"#F26B1D","ink":"#1A1A1D",
//   "mark":"<path fill='ACCENT' d='...'/><path fill='INK' d='...'/>",   (drawn on a 100x100 box)
//   "font":"node_modules/@fontsource/archivo/files/archivo-latin-800-normal.woff","out":"public/brand","icon":"app/icon.svg"}
const fs = require("fs");
const opentype = require(require.resolve("opentype.js", { paths: [process.cwd()] }));
const c = JSON.parse(fs.readFileSync(process.argv[2]));
const buf = fs.readFileSync(c.font);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length));
function text(s, x, y, size, track, fill) {
  let d = "", cx = x;
  for (const ch of s) { const g = font.charToGlyph(ch); d += g.getPath(cx, y, size).toPathData(2); cx += (g.advanceWidth * size) / font.unitsPerEm + track; }
  return { svg: `<path fill="${fill}" d="${d}"/>`, width: cx - track - x };
}
const mark = (ink) => c.mark.replaceAll("ACCENT", c.accent).replaceAll("INK", ink);
fs.mkdirSync(c.out, { recursive: true });
for (const [name, ink] of [["logo", c.ink], ["logo-light", "#FFFFFF"]]) {
  const top = text(c.line1, 112, 54, 34, 0.6, ink);
  const natural = text(c.line2, 0, 0, 17, 0, c.accent).width;
  const track = Math.min(14, Math.max(1, (top.width - natural) / Math.max(1, c.line2.length - 1)));
  const sub = text(c.line2, 112, 82, 17, track, c.accent);
  const w = Math.ceil(116 + Math.max(top.width, sub.width));
  fs.writeFileSync(`${c.out}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 100" role="img" aria-label="${c.line1} ${c.line2}">${mark(ink)}${top.svg}${sub.svg}</svg>\n`);
}
fs.writeFileSync(`${c.out}/mark.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${mark(c.ink)}</svg>\n`);
if (c.icon) fs.writeFileSync(c.icon, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 128 128"><rect x="-14" y="-14" width="128" height="128" rx="24" fill="${c.ink}"/>${mark("#FFFFFF")}</svg>\n`);
