const sharp = require('sharp');
const FLAME = 'M32 6c4 10 14 14 14 28a14 14 0 0 1-28 0c0-7 4-10 7-14 1 5 3 7 5 7-2-8 0-14 2-21z';
const INNER = 'M32 28c2 5 7 7 7 14a7 7 0 0 1-14 0c0-4 2-5 3.5-7 .5 2.5 1.5 3.5 2.5 3.5-1-4 0-7 1-10.5z';
function art(size, scale) {
  const s = size * scale / 64, off = (size - 64 * s) / 2;
  return '<g transform="translate(' + off + ' ' + (off + size * 0.02) + ') scale(' + s + ')">' +
    '<path d="' + FLAME + '" fill="url(#f)"/><path d="' + INNER + '" fill="#8b5cf6" fill-opacity=".85"/></g>';
}
const defs = '<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd8ff"/></linearGradient>' +
  '<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f6bff"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>';
const svg = (size, body) => Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' + defs + body + '</svg>');
async function out(name, size, body) { await sharp(svg(size, body)).png().toFile('assets/' + name); }
(async () => {
  await out('icon-background.png', 1024, '<rect width="1024" height="1024" fill="url(#b)"/>');
  await out('icon-foreground.png', 1024, art(1024, 0.5));
  await out('icon-only.png', 1024, '<rect width="1024" height="1024" fill="url(#b)"/>' + art(1024, 0.56));
  const splash = '<rect width="2732" height="2732" fill="#0a0b10"/>' + art(2732, 0.16);
  await out('splash.png', 2732, splash);
  await out('splash-dark.png', 2732, splash);
  console.log('icons ok');
})();
