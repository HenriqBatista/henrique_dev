// Prepara as máscaras usadas no site: node scripts/riso.mjs <pasta com as chapas do portrait.mjs>
// 1. As duas chapas do retrato em WebP. 2. A textura de falhas de tinta, que se repete sem emenda.
import sharp from 'sharp';
const [plates] = process.argv.slice(2);
const out = new URL('../src/assets/riso/', import.meta.url);
const file = (name) => decodeURIComponent(new URL(name, out).pathname).replace(/^\/([A-Z]:)/, '$1');
await sharp(`${plates}/riso-pink.png`).webp({ quality: 60, alphaQuality: 70, effort: 6 }).toFile(file('retrato-tinta-1.webp'));
await sharp(`${plates}/contrast.png`).webp({ quality: 60, alphaQuality: 80, effort: 6 }).toFile(file('retrato-tinta-2.webp'));

const N = 256;
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const noise = Float32Array.from({ length: N * N }, rand);
const wrap = (v) => (v + N) % N;
const px = Buffer.alloc(N * N * 4, 255);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  let sum = 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) sum += noise[wrap(y + dy) * N + wrap(x + dx)];
  px[(y * N + x) * 4 + 3] = sum / 9 < 0.33 ? 0 : 255;
}
await sharp(px, { raw: { width: N, height: N, channels: 4 } }).webp({ lossless: true }).toFile(file('falhas.webp'));

// 3. Dente do papel: pontinhos esparsos e translúcidos, para as faixas não parecerem cor de tela.
const tooth = Buffer.alloc(N * N * 4);
for (let i = 0; i < N * N; i++) {
  const r = rand();
  if (r < 0.05) { tooth[i * 4] = 27; tooth[i * 4 + 1] = 63; tooth[i * 4 + 2] = 214; tooth[i * 4 + 3] = r < 0.012 ? 46 : 22; }
}
await sharp(tooth, { raw: { width: N, height: N, channels: 4 } }).webp({ lossless: true }).toFile(file('papel.webp'));

// 4. Campo de retícula: pontos que crescem do canto superior esquerdo até o inferior direito, a 15 graus.
const RW = 1200, RH = 640, cell = 16, ang = (15 * Math.PI) / 180;
const ramp = Buffer.alloc(RW * RH * 4);
for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
  const u = (x * Math.cos(ang) + y * Math.sin(ang)) / cell, v = (-x * Math.sin(ang) + y * Math.cos(ang)) / cell;
  const dot = (Math.cos(2 * Math.PI * u) + Math.cos(2 * Math.PI * v)) / 4 + 0.5;
  const tone = Math.min(0.82, Math.max(0, (x / RW) * 0.55 + (y / RH) * 0.6 - 0.22));
  ramp[(y * RW + x) * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, 0.5 + (tone - (1 - dot)) * 5)));
}
await sharp(ramp, { raw: { width: RW, height: RH, channels: 4 } }).webp({ quality: 40, alphaQuality: 35, effort: 6 }).toFile(file('reticula.webp'));
