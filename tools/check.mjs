// confere os dados dos jogos antes de publicar: node tools/check.mjs
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import vm from 'node:vm'
const root = new URL('../', import.meta.url), html = readFileSync(new URL('index.html', root), 'utf8')
const cut = (a, b) => { const i = html.indexOf(a); assert.ok(i >= 0, 'não achei: ' + a); return html.slice(i, html.indexOf(b, i) + b.length) }
const { GAMES, GAMES_EN, REAL } = vm.runInNewContext(
  [cut('const GAMES = [', '\n];'), cut('const GAMES_EN={', '}};'), cut('const REAL=[', '];')].join('\n') + '\n;({GAMES,GAMES_EN,REAL})')
const EXT = html.match(/'assets\/img\/'\+id\+'\.(\w+)\?v=/)[1]
for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1])
assert.equal(new Set(GAMES.map(g => g.id)).size, GAMES.length, 'id repetido')
for (const g of GAMES) {
  const en = GAMES_EN[g.id]
  assert.ok(en?.pitch && en?.how, g.id + ' sem inglês')
  if (g.st === 'Pronto') assert.equal(en.st, 'Ready', g.id)
  if (g.st === 'Pronto' && g.id !== 'lumi') assert.ok(g.store || g.play || g.demo, g.id + ' pronto sem link')
  if (g.st === 'Em desenvolvimento') assert.match(g.how, /^Em breve\./, g.id + ': só teaser')
}
for (const id of REAL) assert.ok(existsSync(new URL(`assets/img/${id}.${EXT}`, root)), id + ' sem imagem')
console.log(`ok: ${GAMES.length} jogos`)
