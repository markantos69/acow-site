// Gera os logos, ícones e capas com o rosto novo. A Zulo fica só nas vinhetas (abertura.mjs), nunca em imagem parada. Uso: node tools/logos.mjs <pasta> [nome ...]   (pede playwright global)
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process'; import { createRequire } from 'node:module';
import { DEFS, cabeca as rostoNovo, vaca as vacaNova } from './vaca.mjs';
import { DEFS_LETRAS, letras } from './letras.mjs';
const { chromium } = createRequire(import.meta.url)(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
const [pasta, ...so] = process.argv.slice(2); fs.mkdirSync(pasta, { recursive: true });
const cabeca = (o) => rostoNovo({ ...o, comZulo: false }), vaca = (o) => vacaNova({ ...o, comZulo: false });
const INK = '#101014', TINTA = '#2a2433', CREAM = '#f3ead7', PAPEL = '#fff8ea', TEAL = '#2bb5a8', TEAL2 = '#1c8379', RED = '#e8364f', YEL = '#f6c744';
const fonte = fs.readFileSync(`${process.env.HOME}/Projetos/orbit-hop/scripts/intro/Fredoka-Bold.ttf`).toString('base64');
// letras quadradas com borda clara (letras.mjs): lê bem em qualquer fundo
const marca = (x, y, k, games = '') => `<g transform="translate(${x},${y}) scale(${k})">${letras('fio')}<g transform="translate(107,-22) rotate(-4) scale(1.62)">${cabeca({ contorno: INK }).replace('stroke-width="44"', 'stroke-width="66"')}</g>${letras('oficial')}<g transform="translate(107,-22) rotate(-4) scale(1.62)">${cabeca({ contorno: '#ffffff' })}</g>${games ? `<text x="14" y="262" font-size="92" letter-spacing="28" text-anchor="middle" fill="${games}">GAMES</text>` : ''}</g>`;
const cor = (c) => `<rect width="100%" height="100%" fill="${c}"/>`, preto = cor(INK) + '<rect width="100%" height="100%" fill="url(#bg)"/>';
const rosto = (w, f, k = 1) => f + `<g transform="translate(${w / 2},${w / 2 + 22 * w / 300 * k}) scale(${w / 300 * k})">${cabeca({})}</g>`;
const planeta = (i, x, y, r, c, s) => `<clipPath id="p${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><g clip-path="url(#p${i})"><circle cx="${x + r * .55}" cy="${y + r * .45}" r="${r * 1.05}" fill="${s}"/><circle cx="${x + r * .55}" cy="${y + r * .45}" r="${r * 1.05}" fill="url(#pt)"/></g>`;
const splash = (w, h, k) => { const m = Math.min(w, h) / 1080; return preto + planeta(1, w - 40 * m, 60 * m, 270 * m, RED, '#b3203a') + planeta(2, 40 * m, h - 60 * m, 240 * m, TEAL, TEAL2) + marca(w / 2, h / 2 + 40 * k, k, TEAL); };
const P = {
  'acow-logo': [900, 291, marca(450, 176, .635)],
  'logo_transparente': [2800, 1700, marca(1400, 840, 2, TEAL2)],
  'logo_fundo_preto': [2800, 1700, preto + marca(1400, 840, 1.8, TEAL)],
  ...Object.fromEntries([['branco', '#ffffff', TEAL2], ['creme', CREAM, TEAL2], ['amarelo', YEL, INK], ['verde', TEAL, INK], ['vermelho', RED, CREAM]].map(([n, c, g]) => [`logo_fundo_${n}`, [2800, 1700, cor(c) + marca(1400, 840, 1.8, g)]])),
  'logo_quadrado_preto': [2048, 2048, preto + marca(1024, 1020, 1.36, TEAL)],
  'logo_quadrado_branco': [2048, 2048, cor('#ffffff') + marca(1024, 1020, 1.36, TEAL2)],
  'vaquinha_transparente': [1024, 1024, rosto(1024, '')],
  ...Object.fromEntries([['preto', INK], ['amarelo', YEL], ['verde', TEAL], ['vermelho', RED]].map(([n, c]) => [`icone_vaquinha_${n}`, [1024, 1024, rosto(1024, cor(c), .95)]])),
  'icon-180': [180, 180, rosto(180, cor(TEAL), .95)],
  'splash_vertical_1080x1920': [1080, 1920, splash(1080, 1920, .72)], 'splash_horizontal_1920x1080': [1920, 1080, splash(1920, 1080, 1)], 'splash_app_2732x2732': [2732, 2732, splash(2732, 2732, .92)],
};
const txt = (x, y, n, c, s) => `<text x="${x}" y="${y}" font-size="${n}" fill="${c}">${s}</text>`;
P['og'] = [1200, 630, preto + planeta(1, 1120, 60, 260, TEAL, TEAL2) + planeta(2, 60, 690, 170, RED, '#b3203a') + marca(375, 250, .48) + txt(78, 435, 46, CREAM, 'Um site que é um jogo.') + txt(78, 500, 46, YEL, 'Você é a vaca.') + `<g transform="translate(705,75) scale(.62)">${vaca({ acena: 115 })}</g>`];
// capa da bio: a capa antiga com a cabeça trocada
const capa = `${path.dirname(new URL(import.meta.url).pathname)}/../.claude/bio/img/acow-share-2.png`;
if (fs.existsSync(capa)) P['bio-share'] = [1200, 630, `<image href="data:image/png;base64,${fs.readFileSync(capa).toString('base64')}" width="1200" height="630"/><rect x="905" y="30" width="220" height="200" fill="${INK}"/><g transform="translate(1012,150) scale(.72)">${cabeca({})}</g>`];
// impressos do MatchUP! (mesmo tamanho dos desenhos que eles substituem), cartão de visita 90x50 mm (300 dpi) e redes sociais
P['caixa-logo'] = [2503, 999, marca(1251, 494, 1.79, TEAL2)];
P['logo-largo'] = [2450, 792, marca(1225, 479, 1.728)];
P['caixa-vaca'] = [1048, 1315, `<g transform="translate(75,125) scale(1.4)">${vaca({ acena: 115 })}</g>`];
P['caixa-rosto'] = [1003, 897, `<g transform="translate(501,510) scale(3.3)">${cabeca({})}</g>`];
P['youtube-capa-2560x1440'] = [2560, 1440, preto + planeta(1, 2380, 260, 420, TEAL, TEAL2) + planeta(2, 130, 1330, 330, RED, '#b3203a') + marca(1060, 690, .68, TEAL) + `<g transform="translate(1600,520) scale(.45)">${vaca({ acena: 115 })}</g>`];
const b = await chromium.launch(), p = await b.newPage();
for (const [n, [w, h, svg]] of Object.entries(P)) { if (so.length && !so.includes(n)) continue;
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<style>@font-face{font-family:F;src:url(data:font/ttf;base64,${fonte})}body{margin:0}svg{display:block;font-family:F}</style><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${DEFS}${DEFS_LETRAS}<pattern id="bg" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="2.4" fill="${CREAM}" opacity=".11"/></pattern><pattern id="pt" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="7" cy="7" r="3" fill="${INK}" opacity=".35"/></pattern></defs>${svg}</svg>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${pasta}/${n}.png`, omitBackground: true }); }
await b.close();
