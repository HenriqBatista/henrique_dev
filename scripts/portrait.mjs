// Gera os tratamentos do retrato: node scripts/portrait.mjs <entrada> <pasta-de-saida>
import sharp from 'sharp';
const [src, out] = process.argv.slice(2);
const W = 1380, H = 1380;
const raw = (p) => p.raw().toBuffer();
const smooth = await raw(sharp(src).resize(W, H, { kernel: 'lanczos3' }).blur(5).removeAlpha());
const grey = await raw(sharp(src).resize(W, H, { kernel: 'lanczos3' }).greyscale().blur(1.6));
// Fundo: preenchimento a partir das bordas, seguindo a parede (clara, pouco saturada, variação suave).
const bg = new Uint8Array(W * H), stack = [];
const lum = (i) => 0.3 * smooth[i * 3] + 0.59 * smooth[i * 3 + 1] + 0.11 * smooth[i * 3 + 2];
const push = (i) => { if (!bg[i] && lum(i) > 118) { bg[i] = 1; stack.push(i); } };
for (let x = 0; x < W; x++) push(x);
for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
while (stack.length) {
  const i = stack.pop(), x = i % W, y = (i / W) | 0;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const j = ny * W + nx; if (bg[j]) continue;
    const d = Math.abs(smooth[i * 3] - smooth[j * 3]) + Math.abs(smooth[i * 3 + 1] - smooth[j * 3 + 1]) + Math.abs(smooth[i * 3 + 2] - smooth[j * 3 + 2]);
    if (d < 7) push(j);
  }
}
const mask = await raw(sharp(Buffer.from(bg.map((v) => (v ? 0 : 255))), { raw: { width: W, height: H, channels: 1 } }).blur(1.5).toColourspace('b-w'));
const write = async (name, ink) => {
  const px = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; px[i * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, ink(grey[i], x, y, mask[i] / 255)))); }
  await sharp(px, { raw: { width: W, height: H, channels: 4 } }).png({ palette: true, colours: 32 }).toFile(`${out}/${name}.png`);
};
// Alto contraste, como capa de LP impressa em uma tinta. A camisa usa um corte mais alto para ficar sólida.
const solid = (g, y) => { const t = Math.min(1, Math.max(0, (y - 640) / 120)); return 0.5 + (104 + 34 * t - g) / 22; };
await write("contrast", (g, x, y, m) => m * solid(g, y));
// Xilogravura: rosto sólido e sulcos entalhados só na camisa.
await write("woodcut", (g, x, y, m) => {
  const t = Math.min(1, Math.max(0, (y - 690) / 60));
  const wave = Math.abs((((y + 14 * Math.sin(x / 90) + 5 * Math.sin(x / 31)) / 24) % 1 + 1) % 1 - 0.5) * 2;
  const groove = 0.5 + (wave - Math.min(0.62, Math.max(0.08, (g - 48) / 85))) * 7;
  return m * Math.min(solid(g, y), t ? 1 - t + t * groove : 1);
});
await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).png().toFile(`${out}/mask.png`);
// Silhueta completa: preenche o rosto, que a máscara da parede deixa vazado.
const full = new Uint8Array(W * H);
for (let y = 0; y < H; y++) {
  let a = -1, b = -1;
  for (let x = 0; x < W; x++) if (mask[y * W + x] > 128) { if (a < 0) a = x; b = x; }
  if (y >= 535 && y < 640) { const half = y < 600 ? 118 - (y - 535) * 0.45 : 89 + (y - 600) * 0.3; a = Math.round(698 - half); b = Math.round(698 + half); }
  if (a >= 0) for (let x = a; x <= b; x++) full[y * W + x] = 255;
}
const body = await raw(sharp(Buffer.from(full), { raw: { width: W, height: H, channels: 1 } }).blur(3).toColourspace('b-w'));
// Retículas de risografia: duas tintas, ângulos diferentes.
const halftone = (cell, deg, tone) => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  return (g, x, y) => {
    const u = (x * c + y * s) / cell, v = (-x * s + y * c) / cell;
    const dot = (Math.cos(2 * Math.PI * u) + Math.cos(2 * Math.PI * v)) / 4 + 0.5;
    return (body[y * W + x] / 255) * (0.5 + (tone(g) - (1 - dot)) * 4);
  };
};
await write('riso-pink', halftone(9, 15, (g) => Math.min(0.8, Math.max(0, 1.02 - g / 165))));
await write('silhouette', (g, x, y) => body[y * W + x] / 255);
