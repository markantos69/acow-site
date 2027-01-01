// As letras quadradas do logo da ACOW. O formato nunca muda; cada jogo só troca cor, material e contorno (ESTILOS).
// letra('A'|'C'|'W', estilo) já vem na medida do logo: base em y=0, no lugar de um texto de 370 px colocado em x = LUGAR[c], y = 110,
// com a vaca (vaca.mjs) em (107,-22), escala 1.62. O logo inteiro cabe em x -655..655, y -250..165.
const R = 'stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd"', E = 1.88;
export const LUGAR = { A: -447, C: -193, W: 447 };
export const PONTOS = { // desenho de origem: caixa de 660 x 265, vaca em (384,170)
  A: [[[36, 60], [128, 62], [126, 250], [64, 250], [62, 214], [48, 214], [38, 247], [-10, 247]], [[60, 122], [74, 121], [74, 180], [44, 181]]],
  C: [[[150, 68], [280, 70], [284, 118], [212, 116], [212, 208], [278, 210], [278, 252], [156, 250]]],
  W: [[[490, 70], [548, 70], [553, 178], [559, 112], [584, 112], [595, 188], [595, 60], [660, 62], [652, 250], [580, 250], [569, 172], [558, 256], [520, 256]]],
};
const FORMA = Object.fromEntries(Object.entries(PONTOS).map(([c, ps]) => [c, ps.map((p) => `M${p.map((q) => q.join(',')).join('L')}Z`).join('')]));
const onda = (y, c) => { let d = `M-20,300L-20,${y}`; for (let x = -20; x <= 680; x += 10) d += `L${x},${(y + Math.sin(x * .045 + y) * 7).toFixed(1)}`; return `<path d="${d}L680,300Z" fill="${c}"/>`; };
const faixa = (y, h, f, o = 1) => `<rect x="-20" y="${y}" width="700" height="${h}" fill="${f}" opacity="${o}"/>`;
const tijolo = Array.from({ length: 10 }, (_, r) => { const y = 50 + r * 23; return `<path d="M-20,${y}H680${Array.from({ length: 18 }, (_, k) => `M${k * 44 - 22 + (r % 2) * 22},${y}v23`).join('')}" stroke="#a83c34" stroke-width="3"/>`; }).join('');

// fora: contornos de baixo para cima [cor, espessura, dx, dy]; cor: recheio por letra; dentro: desenho recortado na letra; borda: contorno da vaca
export const ESTILOS = {
  oficial: { fora: [['#ffffff', 18]], cor: '#101014', borda: '#ffffff' }, // preto com borda branca
  fio: { fora: [['#101014', 27]], cor: '#101014', borda: '#101014' }, // vai por baixo do oficial: segura a borda branca em fundo claro
  mare: { fora: [['#fff8ea', 16]], cor: '#2f7fa6', borda: '#fff8ea', dentro: () => onda(112, '#4f9fc0') + onda(162, '#8fcbd0') + onda(208, '#fbe3c4') },
  orbit: { fora: [['#14110c', 24, 0, 9], ['#14110c', 24]], cor: '#fff3d6', borda: '#14110c', dentro: () => faixa(215, 60, '#ffc414') },
  neon: { fora: [['#24104f', 30, 0, 5], ['#2af0ff', 24, -3, 0], ['#ff4fa3', 24, 4, 4], ['#24104f', 12]], cor: '#ffffff', borda: '#24104f', dentro: () => faixa(40, 230, 'url(#letraPista)') },
  sky: { fora: [['#14203a', 26, 0, 7], ['#14203a', 26], ['#fff8ea', 15]], cor: '#ee6a5c', borda: '#fff8ea', dentro: () => tijolo },
  matchup: { fora: [['#1c3257', 30, 0, 8], ['#1c3257', 30], ['#fff8ea', 15]], cor: { A: '#d92f38', C: '#f3b63a', W: '#2f78c8' }, borda: '#fff8ea', dentro: () => faixa(40, 95, '#ffffff', .16) },
};
export const DEFS_LETRAS = '<linearGradient id="letraPista" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#fff"/><stop offset=".62" stop-color="#a9f6ff"/><stop offset="1" stop-color="#ff8fc6"/></linearGradient>';
export function letra(c, estilo = 'oficial') {
  const e = ESTILOS[estilo], d = FORMA[c], cor = e.cor[c] || e.cor, n = `letra-${estilo}-${c}`;
  return `<g transform="translate(${107 - LUGAR[c]},-132) scale(${E}) translate(-384,-170)">${e.fora.map(([f, w, x = 0, y = 0]) => `<path d="${d}" ${R} transform="translate(${x},${y})" fill="${f}" stroke="${f}" stroke-width="${w}"/>`).join('')}<path d="${d}" ${R} fill="${cor}"/>${e.dentro ? `<clipPath id="${n}"><path d="${d}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${n})">${e.dentro(c)}</g>` : ''}</g>`;
}
// as três letras paradas, no lugar do logo
export const letras = (estilo) => Object.entries(LUGAR).map(([c, x]) => `<g transform="translate(${x},110)">${letra(c, estilo)}</g>`).join('');
