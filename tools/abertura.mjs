// Aberturas animadas da ACOW com o rosto novo e a Zulo (copiado de marketing abertura_acow.mjs, só a cabeça e as letras mudam).
// Uso: node tools/abertura.mjs <pasta> [nome do vídeo ...] [t1 t2 ...]   com tempos, salva só esses quadros em PNG.
import fs from 'node:fs'; import path from 'node:path'; import { spawn, execSync } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { DEFS as ARTE, cabeca as rosto } from './vaca.mjs';
import { DEFS_LETRAS, ESTILOS, letra as quadrada } from './letras.mjs';
const { chromium } = createRequire(import.meta.url)(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const S = path.dirname(fileURLToPath(import.meta.url)), FONTE = `${process.env.HOME}/Projetos/orbit-hop/scripts/intro`, [OUT, ...so] = process.argv.slice(2), FPS = 30;
const INK = '#101014', CREAM = '#f3ead7', TEAL = '#2bb5a8', RED = '#e8364f', YEL = '#f6c744', TEAL2 = '#1c8379';
const cl = (v) => Math.max(0, Math.min(1, v)), fase = (t, a, b) => cl((t - a) / (b - a)), sm = (x) => x * x * (3 - 2 * x);
const pulo = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2); // passa um pouco do ponto e volta
const mix = (a, b, k) => a + (b - a) * k;

// rosto novo + Zulo (vaca.mjs); a tinta muda só as letras de cada cena
const cabeca = ({ boca = 0, pisca = false, contorno = '#fff8ea', voa } = {}) => rosto({ boca, pisca, contorno, voa, comZulo: false });
const g = (x, y, s, a, o, sy = s) => `<g transform="translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${a.toFixed(2)}) scale(${s.toFixed(4)},${sy.toFixed(4)})">${o}</g>`;
const estrela = (x, y, r, c = CREAM) => (r > .5 ? `<path transform="translate(${x},${y})" d="M0,${-r} Q0,0 ${r},0 Q0,0 0,${r} Q0,0 ${-r},0 Q0,0 0,${-r}Z" fill="${c}"/>` : '');
const planeta = (i, x, y, r, c, s) => `<clipPath id="p${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><g clip-path="url(#p${i})"><circle cx="${x + r * .55}" cy="${y + r * .45}" r="${r * 1.05}" fill="${s}"/><circle cx="${x + r * .55}" cy="${y + r * .45}" r="${r * 1.05}" fill="url(#pt)"/></g>`;
const mugido = (t, a, b) => (t < a || t > b ? 0 : Math.min(1, (t - a) / .1, (b - t) / .12) * (.88 + .12 * Math.sin(t * 38)));

// posições iguais às de logo_acow.py (folga 22)
const LETRAS = [['A', -447], ['C', -193], ['W', 447]];
const PADRAO = { estilo: 'oficial', games: TEAL, fundo: (w, h) => `<rect width="${w}" height="${h}" fill="${INK}"/><rect width="${w}" height="${h}" fill="url(#bg)"/>` };
const MATCHUP = { estilo: 'matchup', games: '#fff8ea', fundo: (w, h) => `<rect width="${w}" height="${h}" fill="#3cc0a8"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 240 - 1900},${h}L${i * 240 - 700},0h96L${i * 240 - 1804},${h}Z" fill="#34b09a"/>`).join('')}` };
function padrao(t, w, h, k, { estilo, games, fundo } = PADRAO, zulo = true) {
  const cx = w / 2, cy = h / 2, m = Math.min(w, h) / 1080, e = sm(fase(t, 0, .5)), enc = sm(fase(t, 1.28, 1.66));
  const cai = fase(t, .06, .36), bate = t > .36 ? Math.exp(-(t - .36) * 11) * Math.cos((t - .36) * 30) : 0, boca = mugido(t, .62, 1.78);
  const z = h > w ? .85 : .71, gde = 3.1 * m * z, // em pé: cabe em celular 9:21, que corta as laterais; deitado: a Zulo voando cabe em cima
     s = mix(gde, 1.62 * k, enc), x = mix(cx, cx + 107 * k, enc), y = mix(mix(-500 * m, cy, cai * cai), cy - 22 * k, enc) - Math.sin(enc * Math.PI) * 60 * m;
  const treme = boca ? 5 * Math.sin(t * 34) * (1 - enc) : 0, pisca = (t > .46 && t < .54) || (t > 2.2 && t < 2.32);
  let o = fundo(w, h);
  o += `<g transform="translate(${(1 - e) * 420 * m},${-(1 - e) * 420 * m})">${planeta(1, w - 40 * m, 60 * m, 270 * m, RED, '#b3203a')}</g><g transform="translate(${-(1 - e) * 400 * m},${(1 - e) * 400 * m})">${planeta(2, 40 * m, h - 60 * m, 240 * m, TEAL, TEAL2)}</g>`;
  [[.16, .30, 30, YEL, 1.75], [.86, .64, 22, CREAM, 1.85], [.74, .80, 28, YEL, 1.95], [.34, .19, 18, CREAM, 2.05]].forEach(([a, b, r, c, t0]) => { o += estrela(w * a, h * b, r * m * pulo(fase(t, t0, t0 + .25)) * (1 + .12 * Math.sin(t * 7 + a * 9)), c); });
  for (const t0 of [.64, .88, 1.12]) { const q = fase(t, t0, t0 + .5); if (q > 0 && q < 1) o += `<circle cx="${cx}" cy="${cy}" r="${(425 + 260 * q) * m * z}" fill="none" stroke="${TEAL}" stroke-width="${14 * m * (1 - q)}" opacity="${1 - q}"/>`; }
  LETRAS.forEach(([c, dx], i) => { const q = pulo(fase(t, 1.42 + i * .09, 1.72 + i * .09)); if (q > 0) o += g(cx + dx * k, cy + 110 * k, k * q, (1 - q) * -20, quadrada(c, estilo)); });
  const gm = pulo(fase(t, 1.8, 2.05)); if (gm > 0) o += g(cx + 14 * k, cy + 262 * k, k * gm, 0, `<text font-size="92" letter-spacing="28" text-anchor="middle" fill="${games}">GAMES</text>`);
  return o + g(x, y, s * (1 + .13 * bate), treme - 4 * enc, cabeca({ boca, pisca, voa: zulo ? t : undefined, contorno: ESTILOS[estilo].borda }), s * (1 - .16 * bate));
}

// Maré: papel recortado; o logo sai do mar, balança, pisca e faz "muu!" como na abertura que já está no jogo (960x540)
const NOITE = '#2a2433', PAPEL = '#fff8ea', onda = (y, amp, f, vel, t, w = 960, h = 560) => { let d = `M-20,${h}`; for (let x = -20; x <= w + 20; x += 12) d += ` L${x},${(y + Math.sin(x * f + t * vel) * amp + Math.sin(x * f * .47 - t * vel * .7) * amp * .6).toFixed(1)}`; return d + ` L${w + 20},${h}Z`; };
const nuvem = (x, y, s) => { const f = '<path d="M-70,20 a20,20 0 0 1 4,-40 a34,34 0 0 1 60,-14 a28,28 0 0 1 48,14 a20,20 0 0 1 8,40Z"'; return g(x, y, s, 0, `${f} transform="translate(3,5)" fill="#2a2433" opacity=".15"/>${f} fill="${PAPEL}"/>`); };
function mare(t) {
  const k = .43, p = fase(t, .2, 1.15), y = 594 - 372 * pulo(p) + Math.sin(t * 2.1) * 4 * p, a = (1 - p) * -7 + Math.sin(t * 1.6 + .6) * 2.2 * p, boca = mugido(t, 1.85, 2.65), pisca = (t > 1.5 && t < 1.62) || (t > 2.9 && t < 3.02);
  const letra = (c, dx) => `<g transform="translate(${dx},110)">${quadrada(c, 'mare')}</g>`;
  const marca = LETRAS.map(([c, dx]) => letra(c, dx)).join('') + g(107, -22, 1.62, -4 + (boca ? 2 * Math.sin(t * 30) : 0), cabeca({ boca, pisca, voa: t }));
  const sombra = `<g opacity=".22"><g filter="url(#sil)">${LETRAS.map(([c, dx]) => letra(c, dx)).join('')}${g(107, -22, 1.62, -4, cabeca({ voa: t }))}</g></g>`;
  let o = `<rect width="960" height="540" fill="url(#ceu)"/><circle cx="760" cy="112" r="62" fill="#fbe48a" opacity=".25"/><circle cx="760" cy="112" r="42" fill="#fbe9a0"/>`;
  o += nuvem(60 + t * 5, 176, .95) + nuvem(690 + t * 4, 190, 1.05) + nuvem(915 + t * 3, 150, 1.2);
  o += `<path d="M-10,420 V290 Q60,240 180,252 Q250,300 330,262 Q440,240 500,272 Q560,350 730,352 Q790,300 970,276 V420Z" fill="#a6d3c6"/><path d="M-10,420 V318 Q110,296 190,328 Q250,390 400,400 Q520,350 680,372 Q780,290 970,284 V420Z" fill="#84bfb0"/>`;
  o += `<path d="${onda(398, 4, .021, 1.1, t)}" fill="#8fcbd0"/><path d="${onda(406, 3.2, .03, 1.5, t)}" fill="#4f9fc0"/>`;
  o += g(486, y + 9, k, a, sombra) + g(480, y, k, a, marca);
  const q = fase(t, .96, 1.36);
  o += `<path d="${onda(408, 3, .03, 1.6, t + .8)}" fill="#3f93b8" opacity=".82"/><path d="${onda(408, 3, .03, 1.6, t + .8).replace(/ L980,560Z$/, '').replace('M-20,560 L', 'M')}" fill="none" stroke="${PAPEL}" stroke-width="3" opacity=".85"/><path d="${onda(470, 4, .018, -1.2, t)}" fill="#2f7fa6" opacity=".55"/>`;
  if (t > .36) for (let i = 0; i < 26; i++) { const r = (n) => { const v = Math.sin(i * 91.7 + n * 47.3) * 43758.5; return v - Math.floor(v); }, d = t - .36, x = 480 + (r(1) - .5) * 420 + (r(2) - .5) * 190 * d, yy = 406 - (130 + r(3) * 190) * d + 280 * d * d; if (d < 1.1 && yy < 420) o += `<circle cx="${x}" cy="${yy}" r="${2.5 + r(4) * 4}" fill="${i % 3 ? PAPEL : '#8fcbd0'}" opacity="${cl(1.6 - d * 1.5)}"/>`; }
  if (q > 0) o += `<g opacity="${q}" transform="translate(480,${y + 124 + (1 - q) * 8})"><rect x="-71" y="-13" width="148" height="36" rx="9" fill="#000" opacity=".2"/><rect x="-74" y="-18" width="148" height="36" rx="9" fill="${NOITE}"/><text x="4" y="8" font-size="22" letter-spacing="8" text-anchor="middle" fill="${PAPEL}">GAMES</text></g>`;
  const b = fase(t, 1.85, 2.1), f = 1 - fase(t, 2.8, 2.98), n = pulo(b) * f;
  if (n > .02) o += g(700, y - 112, n, 0, `<g transform="translate(4,6)" opacity=".2"><rect x="-70" y="-32" width="140" height="64" rx="20"/><path d="M-52,10 L-14,26 L-88,62Z"/></g><path d="M-52,10 L-14,26 L-88,62Z" fill="${PAPEL}"/><rect x="-70" y="-32" width="140" height="64" rx="20" fill="${PAPEL}"/><text y="13" font-size="40" text-anchor="middle" fill="#d9574a">muu!</text>`);
  return o;
}

const DEFS = `<defs>${ARTE}${DEFS_LETRAS}<pattern id="bg" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="2.4" fill="${CREAM}" opacity=".11"/></pattern><pattern id="pt" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="7" cy="7" r="3" fill="${INK}" opacity=".35"/></pattern>
<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3c4"/><stop offset=".55" stop-color="#d8eadf"/><stop offset="1" stop-color="#b9dcd6"/></linearGradient><filter id="sil"><feColorMatrix values="0 0 0 0 .16 0 0 0 0 .14 0 0 0 0 .2 0 0 0 1 0"/></filter></defs>`;
const VIDEOS = { // nome: [largura, altura, caixa do desenho, segundos, atraso do mugido, função]
  abertura_vertical_1080x1920: [1080, 1920, '0 0 1080 1920', 2.8, .47, (t) => padrao(t, 1080, 1920, .66)],
  abertura_horizontal_1920x1080: [1920, 1080, '0 0 1920 1080', 2.8, .47, (t) => padrao(t, 1920, 1080, 1.05)],
  abertura_matchup_1080x1920: [1080, 1920, '0 0 1080 1920', 2.8, .47, (t) => padrao(t, 1080, 1920, .66, MATCHUP)],
  poster_matchup_1080x1920: [1080, 1920, '0 0 1080 1920', 2.8, .47, (t) => padrao(t, 1080, 1920, .66, MATCHUP, false)], // quadro parado, sem a Zulo
  abertura_mare_1920x1080: [1920, 1080, '0 0 960 540', 3.4, 1.7, mare],
};
const tempos = so.filter((x) => !isNaN(x)), nomes = so.filter(isNaN), pasta = tempos.length ? OUT : '', fonte = fs.readFileSync(`${FONTE}/Fredoka-Bold.ttf`).toString('base64');
const b = await chromium.launch(); fs.mkdirSync(pasta || OUT, { recursive: true });
try {
  for (const [nome, [w, h, vb, dur, atraso, cena]] of Object.entries(VIDEOS)) { if (nomes.length && !nomes.includes(nome)) continue;
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(`<style>@font-face{font-family:F;src:url(data:font/ttf;base64,${fonte})}body{margin:0}svg{display:block;font-family:F}</style><svg width="${w}" height="${h}" viewBox="${vb}">${DEFS}<g id="q"><text>A</text></g></svg>`);
    await p.evaluate(() => document.fonts.load('20px F'));
    const foto = async (t, o) => { await p.evaluate((s) => { document.getElementById('q').innerHTML = s; }, cena(t)); return p.screenshot(o); };
    if (pasta) { for (const t of tempos) fs.writeFileSync(`${pasta}/${nome}_${(+t).toFixed(2)}.png`, await foto(+t, { type: 'png' })); continue; }
    const f = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', `${FPS}`, '-c:v', 'mjpeg', '-i', '-', '-i', `${FONTE}/acow_muu.wav`, '-filter_complex', `[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v];[1:a]adelay=${Math.round(atraso * 1000)}:all=1,apad,atrim=0:${dur},afade=t=out:st=${(dur - 0.12).toFixed(2)}:d=0.12[a]`,
      '-map', '[v]', '-map', '[a]', '-t', `${dur}`, '-c:v', 'libx264', '-profile:v', 'high', '-crf', '21', '-preset', 'slow', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', `${OUT}/${nome}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    const fim = new Promise((ok, erro) => f.on('close', (c) => (c === 0 ? ok() : erro(Error(`ffmpeg ${c}`)))));
    for (let i = 0; i < Math.round(dur * FPS); i++) if (!f.stdin.write(await foto(i / FPS, { type: 'jpeg', quality: 96 }))) await new Promise((r) => f.stdin.once('drain', r));
    f.stdin.end(); await fim; console.log(nome);
  }
} finally { await b.close(); }
