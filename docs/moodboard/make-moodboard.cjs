// Planche de reference "Ricks Clips style" a partir des visuels du depot.
//
// Usage (depuis n'importe ou, apres `npm ci` dans starter/ pour avoir @napi-rs/canvas) :
//   node docs/moodboard/make-moodboard.cjs [sortie.jpg] [still_v1.png]
//
// Le still du tutoriel (look v1) se genere depuis starter/ avec :
//   npx remotion still src/index.ts Hook out/moodboard-v1-f60.png --frame=60 --props=v1.json --timeout=180000
// Sans ce still, la carte "Le monde en 3D" reste vide (cadre pointille).
const { createRequire } = require("module");
const path = require("path");
const fs = require("fs");

const HERE = __dirname;
const STARTER = process.env.STARTER_ROOT
  || (fs.existsSync(path.join(HERE, "..", "assets")) ? path.resolve(HERE, "..") : null)
  || path.resolve(HERE, "..", "..", "plugins", "ricksclips-style-shorts", "skills", "ricksclips-style-shorts", "starter");
const req = createRequire(path.join(STARTER, "package.json"));
const { createCanvas, loadImage, GlobalFonts } = req("@napi-rs/canvas");
const ROOT = STARTER;
const A = (p) => path.join(ROOT, "assets", p);
const outPath = process.argv[2] || path.join(HERE, "planche-reference-ricksclips.jpg");
const v1Still = process.argv[3] || path.join(ROOT, "out", "moodboard-v1-f60.png");

GlobalFonts.registerFromPath(A("final/Montserrat[wght].ttf"), "Montserrat");

const W = 1600, HMAX = 3300, M = 56;
const CREAM = "#F7EDE0", AMBER = "#F4A63C", LAV = "#C9B8E8", MUTED = "#9F92B8", INK = "#130D1F";
const GREEN = "#5FD08F";
const F = (w, s) => `${w} ${s}px Montserrat`;

const canvas = createCanvas(W, HMAX);
const ctx = canvas.getContext("2d");

// ---------- helpers ----------
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
  c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
  c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
  c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r);
  c.closePath();
}
function text(c, s, x, y, font, color, align = "left") {
  c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  c.fillText(s, x, y);
  c.textAlign = "left";
}
function drawCover(c, img, x, y, w, h, fx = 0.5, fy = 0.5) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s, sh = h / s;
  const sx = (img.width - sw) * fx, sy = (img.height - sh) * fy;
  c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}
function drawContain(c, img, x, y, w, h, fx = 0.5, fy = 0.5) {
  const s = Math.min(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  c.drawImage(img, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh);
}
function alphaBBox(img) {
  const s = 200, cc = createCanvas(s, s), g = cc.getContext("2d");
  g.drawImage(img, 0, 0, s, s);
  const d = g.getImageData(0, 0, s, s).data;
  let x0 = s, y0 = s, x1 = 0, y1 = 0;
  for (let yy = 0; yy < s; yy++) for (let xx = 0; xx < s; xx++) {
    if (d[(yy * s + xx) * 4 + 3] > 12) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
  }
  const k = img.width / s, pad = 6 * k;
  return { x: Math.max(0, x0 * k - pad), y: Math.max(0, y0 * k - pad), w: (x1 - x0 + 1) * k + 2 * pad, h: (y1 - y0 + 1) * k + 2 * pad };
}
async function img(p) { return await loadImage(p); }

async function main() {
// ---------- fond ----------
ctx.fillStyle = INK; ctx.fillRect(0, 0, W, HMAX);
const g1 = ctx.createRadialGradient(120, 40, 0, 120, 40, 1100);
g1.addColorStop(0, "rgba(255,150,50,0.34)"); g1.addColorStop(1, "rgba(255,150,50,0)");
ctx.fillStyle = g1; ctx.fillRect(0, 0, W, HMAX);
const g2 = ctx.createRadialGradient(1560, 1250, 0, 1560, 1250, 1000);
g2.addColorStop(0, "rgba(96,80,220,0.30)"); g2.addColorStop(1, "rgba(96,80,220,0)");
ctx.fillStyle = g2; ctx.fillRect(0, 0, W, HMAX);
const g3 = ctx.createRadialGradient(200, 2350, 0, 200, 2350, 1000);
g3.addColorStop(0, "rgba(240,120,40,0.20)"); g3.addColorStop(1, "rgba(240,120,40,0)");
ctx.fillStyle = g3; ctx.fillRect(0, 0, W, HMAX);

// ---------- en-tete ----------
// pastille
rr(ctx, M, 58, 470, 46, 23); ctx.fillStyle = "rgba(244,166,60,0.14)"; ctx.fill();
ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(244,166,60,0.7)"; ctx.stroke();
text(ctx, "PLANCHE DE RÉFÉRENCE · STYLE RICKS CLIPS", M + 24, 88, F(800, 19), AMBER);
// badge 9:16 a droite
rr(ctx, W - M - 186, 58, 186, 46, 23); ctx.fillStyle = "rgba(95,208,143,0.12)"; ctx.fill();
ctx.strokeStyle = "rgba(95,208,143,0.6)"; ctx.stroke();
text(ctx, "1080 × 1920 · 30 i/s", W - M - 93, 88, F(800, 18), GREEN, "center");

text(ctx, "Le style en un coup d’œil", M - 4, 190, F(900, 92), CREAM);
text(ctx, "Personnages 2D en carte dans un monde 3D peint · 100 % code (Remotion + three.js)", M, 244, F(500, 27), LAV);
text(ctx, "D’après le dépôt WinkLore/ricksclips-style-shorts (MIT) — fork Ouryone224", M, 284, F(600, 21), AMBER);

let y = 320;

function section(yy, num, title, sub, accent = AMBER) {
  rr(ctx, M, yy, 62, 42, 12); ctx.fillStyle = accent; ctx.fill();
  text(ctx, num, M + 31, yy + 30, F(900, 24), "#1B1226", "center");
  text(ctx, title, M + 80, yy + 32, F(900, 38), CREAM);
  text(ctx, sub, M + 80, yy + 64, F(500, 21), MUTED);
  return yy + 88;
}

// ---------- 01 PERSONNAGES ----------
y = section(y, "01", "PERSONNAGES", "Cartes 2D : le visage regarde toujours la caméra · 6 expressions, échange en 1 image · shine fixe sur la tête", AMBER);
y += 6;

const EXPR = [["calm", "calme"], ["grin", "sourire"], ["smug", "malin"], ["angry", "colère"], ["shock", "choc"], ["chew", "mâche"]];
const CHARS = [
  { key: "captain", label: "LE CAPITAINE", accent: AMBER, desc: "chapeau de paille, barbe naissante" },
  { key: "swordsman", label: "LE MOUSSAILLON", accent: GREEN, desc: "crête verte, cicatrice sur l’œil" },
];
const GAP = 14, COLS = 7, TILE = Math.floor((W - 2 * M - (COLS - 1) * GAP) / COLS); // 200
for (const ch of CHARS) {
  text(ctx, ch.label, M, y + 24, F(900, 24), ch.accent);
  const lw = ctx.measureText ? 0 : 0;
  ctx.font = F(900, 24); const lwReal = ctx.measureText(ch.label).width;
  text(ctx, "— " + ch.desc, M + lwReal + 14, y + 24, F(500, 21), MUTED);
  y += 40;
  for (let i = 0; i < 6; i++) {
    const x = M + i * (TILE + GAP);
    const g = ctx.createLinearGradient(x, y, x + TILE, y + TILE);
    g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(1, "rgba(10,6,20,0.35)");
    rr(ctx, x, y, TILE, TILE, 20); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.stroke();
    // halo chaud derriere la tete
    const hg = ctx.createRadialGradient(x + TILE / 2, y + TILE * 0.55, 4, x + TILE / 2, y + TILE * 0.55, TILE * 0.55);
    hg.addColorStop(0, "rgba(244,166,60,0.22)"); hg.addColorStop(1, "rgba(244,166,60,0)");
    rr(ctx, x + 2, y + 2, TILE - 4, TILE - 4, 18); ctx.fillStyle = hg; ctx.fill();
    const head = await img(A(`cast/${ch.key}_${EXPR[i][0]}.png`));
    const bb = alphaBBox(head);
    const bx = x + 14, by = y + 8, bw = TILE - 28, bh = TILE - 16;
    const s = Math.min(bw / bb.w, bh / bb.h);
    ctx.drawImage(head, bb.x, bb.y, bb.w, bb.h, bx + (bw - bb.w * s) / 2, by + (bh - bb.h * s) / 2, bb.w * s, bb.h * s);
    text(ctx, EXPR[i][1], x + TILE / 2, y + TILE + 26, F(700, 20), "rgba(247,237,224,0.88)", "center");
  }
  // 7e case : vetements
  {
    const x = M + 6 * (TILE + GAP);
    rr(ctx, x, y, TILE, TILE, 20); ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.stroke();
    const cl = await img(A(`cast/${ch.key}_clothes.png`));
    rr(ctx, x + 10, y + 10, TILE - 20, TILE - 20, 14); ctx.save(); ctx.clip();
    drawCover(ctx, cl, x + 10, y + 10, TILE - 20, TILE - 20, 0.5, 0.5); ctx.restore();
    text(ctx, "vêtements (cylindre)", x + TILE / 2, y + TILE + 26, F(700, 20), "rgba(247,237,224,0.88)", "center");
  }
  y += TILE + 46;
}
y += 14;

// ---------- 02 LE MONDE 3D ----------
y = section(y, "02", "LE MONDE 3D", "Le pont du navire (deck.glb) · ciel HDR · matières peintes Poly Haven (CC0) · lumière chaude, ombres violettes", LAV);
y += 8;
const STILL_W = 380, STILL_H = 676, STILL_GAP = 16;
{
  const sx = M;
  rr(ctx, sx, y, STILL_W, STILL_H, 22); ctx.fillStyle = "rgba(255,255,255,0.07)"; ctx.fill();
  if (fs.existsSync(v1Still)) {
    const im = await img(v1Still);
    ctx.save(); rr(ctx, sx, y, STILL_W, STILL_H, 22); ctx.clip(); drawCover(ctx, im, sx, y, STILL_W, STILL_H, 0.5, 0.5); ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,0.16)"; rr(ctx, sx, y, STILL_W, STILL_H, 22); ctx.stroke();
  } else {
    ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,0.25)"; rr(ctx, sx + 1, y + 1, STILL_W - 2, STILL_H - 2, 21); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, "still non rendu", sx + STILL_W / 2, y + STILL_H / 2, F(700, 22), MUTED, "center");
  }
  text(ctx, "Le monde en 3D — look « v1 »", sx, y + STILL_H + 28, F(800, 21), CREAM);
  text(ctx, "Still Remotion — image 60 / 120", sx, y + STILL_H + 54, F(500, 18), MUTED);
  text(ctx, "Personnages en carte, pont en bois, lumière chaude", sx, y + STILL_H + 78, F(500, 18), MUTED);
}
// carte recette du look final (a cote du still)
const RECIPE_H = 812;
{
  const cx = M + STILL_W + STILL_GAP, cw = 338, ch = RECIPE_H;
  rr(ctx, cx, y, cw, ch, 22); ctx.fillStyle = "rgba(255,255,255,0.055)"; ctx.fill();
  ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.11)"; ctx.stroke();
  let ty = y + 42;
  text(ctx, "RECETTE DU LOOK « FINAL »", cx + 22, ty, F(900, 20), AMBER); ty += 26;
  text(ctx, "Hook par défaut · version jour", cx + 22, ty, F(500, 17), MUTED); ty += 32;
  const LINES = [
    ["Rendu", "1080 × 1920 · 30 i/s · three.js 0.169"],
    ["Ton", "tone mapping Neutre, exposition 1.0 (pas d’ACES)"],
    ["Soleil", "#FFF0D6 · intensité 3,5 · ombres #3A4E9A"],
    ["Ciel", "HDR kloppenheim_06 · #3A8EE4 → #FFE4C2"],
    ["Hémisphère", "#DBE6FA au zénith · #F3DCBC au sol · 1,45"],
    ["Mer", "#0A93AC → #22BCC6 · écume blanche"],
    ["Lanternes", "#FFA64A (halo #FFA850, flaque #FF9A3A)"],
    ["Peau", "#FFF3E3 · reflet fixe 0,012 · encre 0,055 D"],
    ["Brume", "#CFE3F2 de 140 à 1700 m · vignette douce"],
    ["Vérité", "150 images comparées · SSIM moyen 0,985"],
  ];
  for (const [k, v] of LINES) {
    text(ctx, k.toUpperCase(), cx + 22, ty, F(800, 15), LAV);
    ty += 21;
    // retour a la ligne si besoin
    const words = v.split(" "); let line = "";
    for (const mot of words) {
      ctx.font = F(500, 16); const t = line ? line + " " + mot : mot;
      if (ctx.measureText(t).width > cw - 44) { text(ctx, line, cx + 22, ty, F(500, 16), CREAM); ty += 20; line = mot; } else line = t;
    }
    if (line) { text(ctx, line, cx + 22, ty, F(500, 16), CREAM); ty += 20; }
    ty += 6;
  }
}
// colonne de droite : ciel + matieres
const RX = M + STILL_W + STILL_GAP + 338 + 26;
const RW = W - M - RX;
{
  const sky = await img(A("sky_pano.jpg"));
  const skyH = 176;
  ctx.save(); rr(ctx, RX, y, RW, skyH, 20); ctx.clip(); drawCover(ctx, sky, RX, y, RW, skyH, 0.5, 0.42); ctx.restore();
  ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.14)"; rr(ctx, RX, y, RW, skyH, 20); ctx.stroke();
  // bandeau lisible
  const bg = ctx.createLinearGradient(0, y + skyH - 62, 0, y + skyH);
  bg.addColorStop(0, "rgba(10,8,18,0)"); bg.addColorStop(1, "rgba(10,8,18,0.88)");
  rr(ctx, RX + 1, y + skyH - 62, RW - 2, 61, 19); ctx.fillStyle = bg; ctx.fill();
  text(ctx, "Ciel : sky_pano.jpg · kloppenheim_06_puresky_2k.hdr", RX + 16, y + skyH - 18, F(700, 17), CREAM);
  let ty = y + skyH + 20;
  text(ctx, "MATIÈRES PEINTES — extraits couleur 1k (3 à 5 tons, bords usés, salissures)", RX, ty, F(800, 18), AMBER);
  ty += 18;
  const TEX = [
    ["blue_painted_planks", "bois peint bleu"], ["wood_floor_deck", "pont en bois"], ["rough_linen", "toile brute"],
    ["rusty_metal_02", "métal rouillé"], ["cliff_side", "falaise"], ["low_tide_rocks", "rochers"],
    ["weathered_brown_planks", "planches patinées"], ["wood_table_001", "table en bois"], ["old_planks_02", "vieilles planches"],
  ];
  const tgap = 10, tw = Math.floor((RW - 2 * tgap) / 3), th = 104;
  for (let i = 0; i < TEX.length; i++) {
    const cx = RX + (i % 3) * (tw + tgap), cy = ty + Math.floor(i / 3) * (th + 36);
    const im = await img(A(`piratas/tex/${TEX[i][0]}_col_1k.jpg`));
    ctx.save(); rr(ctx, cx, cy, tw, th, 14); ctx.clip(); drawCover(ctx, im, cx, cy, tw, th, 0.5, 0.5); ctx.restore();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.14)"; rr(ctx, cx, cy, tw, th, 14); ctx.stroke();
    ctx.font = F(700, 17); const name = TEX[i][1];
    text(ctx, name, cx, cy + th + 23, F(700, 17), "rgba(247,237,224,0.9)");
  }
}
y += Math.max(STILL_H + 80, RECIPE_H) + 26;

// ---------- 03 LUMIERE & COULEURS ----------
y = section(y, "03", "LUMIÈRE & COULEURS", "Cibles mesurées sur les références (reference/STYLE_NUMBERS.md) — on mesure, on ne devine pas", AMBER);
y += 8;
const SW = [
  ["Lampe chaude", "#FFB347"], ["Bois ambré", "#D98A3D"], ["Crème lumière", "#F6ECDD"],
  ["Ombre violette", "#4B3A78"], ["Ciel turquoise", "#4FA7C9"], ["Encre", "#1B1524"],
];
{
  const gap = 14, w = Math.floor((W - 2 * M - 5 * gap) / 6), h = 84;
  for (let i = 0; i < SW.length; i++) {
    const x = M + i * (w + gap);
    rr(ctx, x, y, w, h, 18); ctx.fillStyle = SW[i][1]; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.stroke();
    text(ctx, SW[i][0], x + 2, y + h + 26, F(700, 19), CREAM);
    text(ctx, SW[i][1], x + 2, y + h + 49, F(500, 17), MUTED);
  }
  y += h + 70;
}
const STATS = [
  ["Luminosité", "L50 médian ≥ 52 · L5 entre 3 et 18", "L95 ≥ 88 (hautes lumières franches)"],
  ["Couleur", "chroma p90 ≥ 52 (meilleur : 68)", "2 à 5 % de pixels à L > 90 : le shine"],
  ["Chaleur", "b* ≈ +16 en intérieur chaud", "peau : b* ≈ +22 · ombres jamais grises"],
  ["Ombres", "violet-indigo, b* ≈ −2", "jamais < −10 : pas de bleu-noir terne"],
  ["Saturation", "≈ 0,65 en extérieur", "≈ 0,38 en intérieur (HSV, zones saturées)"],
  ["Profondeur", "premier plan sombre, figure éclairée", "arrière-plan plus clair et plus froid · brume par distance"],
];
{
  const gap = 16, w = Math.floor((W - 2 * M - 2 * gap) / 3), h = 98;
  for (let i = 0; i < STATS.length; i++) {
    const x = M + (i % 3) * (w + gap), cy = y + Math.floor(i / 3) * (h + gap);
    rr(ctx, x, cy, w, h, 18); ctx.fillStyle = "rgba(255,255,255,0.055)"; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.stroke();
    // liseré
    rr(ctx, x + 18, cy + 20, 5, h - 40, 3); ctx.fillStyle = AMBER; ctx.fill();
    text(ctx, STATS[i][0], x + 38, cy + 34, F(900, 21), AMBER);
    text(ctx, STATS[i][1], x + 38, cy + 60, F(600, 19), CREAM);
    text(ctx, STATS[i][2], x + 38, cy + 83, F(500, 17), MUTED);
  }
  y += 2 * h + gap + 26;
}

// ---------- 04 RYTHME & CAMERA ----------
y = section(y, "04", "RYTHME & CAMÉRA", "30 i/s — le timing mesuré des hooks de référence (STYLE_NUMBERS.md)", LAV);
y += 8;
const RYTHM = [
  ["HOOK", "1 action cyclique toutes ~17 images", "le héros regarde l’objectif · action lisible à l’image 0"],
  ["RÉACTIONS", "les autres réagissent +6 à 9 images après", "en chaîne : +3, +5–7 puis +26 images"],
  ["CAMÉRA", "1 « cloche » de 22 à 74 images, 1 seul pic", "jamais de shake · accent d’1 image sur un impact réel"],
  ["CADRAGE", "figure 25–50 % de la hauteur du cadre", "zone des sous-titres libre · rien ne flotte ni ne traverse"],
];
{
  const gap = 14, w = Math.floor((W - 2 * M - 3 * gap) / 4), h = 150;
  for (let i = 0; i < RYTHM.length; i++) {
    const x = M + i * (w + gap);
    rr(ctx, x, y, w, h, 18); ctx.fillStyle = "rgba(255,255,255,0.055)"; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.stroke();
    text(ctx, RYTHM[i][0], x + 20, y + 32, F(900, 19), LAV);
    const l2 = RYTHM[i][1].split(" "); let line = "", lines = [];
    for (const mot of l2) { ctx.font = F(700, 18); const t = line ? line + " " + mot : mot; if (ctx.measureText(t).width > w - 40) { lines.push(line); line = mot; } else line = t; }
    if (line) lines.push(line);
    lines.forEach((l, k) => text(ctx, l, x + 20, y + 60 + k * 24, F(700, 18), CREAM));
    const note = RYTHM[i][2]; const parts = note.split(" · ");
    const ny = y + 60 + lines.length * 24 + 4;
    text(ctx, parts[0], x + 20, ny, F(500, 15), MUTED);
    if (parts[1]) text(ctx, parts[1], x + 20, ny + 20, F(500, 15), MUTED);
  }
  y += h + 30;
}

// ---------- pied ----------
ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.fillRect(M, y, W - 2 * M, 1.5);
y += 34;
text(ctx, "Sources : starter/assets/cast · deck.glb · sky_pano.jpg · piratas/tex · final/Montserrat[wght].ttf · reference/STYLE_NUMBERS.md", M, y, F(500, 18), MUTED);
text(ctx, "Textures & ciel : Poly Haven (CC0) · Police : Montserrat (SIL OFL 1.1) · 100 % code : Remotion + three.js", M, y + 28, F(500, 18), MUTED);
text(ctx, "WinkLore/ricksclips-style-shorts (MIT) · fork Ouryone224 · planche générée par scripts/make-moodboard.cjs", M, y + 56, F(600, 18), AMBER);
y += 92;

// ---------- recadrage final + export ----------
const H = Math.min(HMAX, Math.ceil(y));
const out = createCanvas(W, H);
out.getContext("2d").drawImage(canvas, 0, 0, W, H, 0, 0, W, H);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
const buf = out.toBuffer("image/jpeg", 92);
fs.writeFileSync(outPath, buf);
console.log("planche:", outPath, `${W}x${H}`, (buf.length / 1024).toFixed(0) + " Ko");
}
main().catch((e) => { console.error(e); process.exit(1); });
