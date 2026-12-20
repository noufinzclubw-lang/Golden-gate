// Generates brand assets from public/brand/logo-master.png (black-background master).
// Run: npm run brand
import sharp from 'sharp';
const SRC = 'public/brand/logo-master.png';
const out = 'public/brand/';

// Black -> alpha: alpha = max channel, colour un-premultiplied.
async function toTransparent(input, file) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const m = Math.max(data[i], data[i + 1], data[i + 2]);
    const a = m < 45 ? 0 : Math.min(255, (m - 45) * 1.4);
    if (a > 0) { const k = 255 / m; data[i] = Math.min(255, data[i] * k); data[i + 1] = Math.min(255, data[i + 1] * k); data[i + 2] = Math.min(255, data[i + 2] * k); }
    data[i + 3] = a;
  }
  await sharp(data, { raw: info }).png().toFile(out + file);
}
const emblem = { left: 600, top: 60, width: 480, height: 470 };
const emblemBuf = await sharp(SRC).extract(emblem).toBuffer();

await toTransparent(await sharp(SRC).toBuffer(), 'logo-full.png');
await toTransparent(emblemBuf, 'emblem.png');
await sharp(out + 'logo-full.png').resize(900).webp({ quality: 88 }).toFile(out + 'logo-full.webp');
await sharp(out + 'emblem.png').resize(160).webp({ quality: 90 }).toFile(out + 'emblem.webp');
// Favicon / app icons on rich black
const icon = (s) => sharp({ create: { width: s, height: s, channels: 4, background: '#0A0A0B' } })
  .composite([{ input: emblemBuf, gravity: 'center' }]);
const sq = await sharp(emblemBuf).resize(440, 440, { fit: 'contain', background: '#0A0A0B' }).toBuffer();
await sharp(sq).extend({ top: 36, bottom: 36, left: 36, right: 36, background: '#0A0A0B' }).resize(512).png().toFile('app/icon.png');
await sharp(sq).resize(180).png().toFile('app/apple-icon.png');
// OG image 1200x630
const og = await sharp(SRC).resize(1120, 600, { fit: 'contain', background: '#0A0A0B' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0A0A0B' } })
  .composite([{ input: og, gravity: 'center' }]).jpeg({ quality: 86 }).toFile('public/og-image.jpg');
// Hero poster (placeholder until the real video poster frame is supplied)
await sharp(SRC).resize(1600, 900, { fit: 'cover' }).modulate({ brightness: 0.55 }).blur(2).webp({ quality: 70 }).toFile('public/video/hero-poster.webp');
console.log('Brand assets generated');
