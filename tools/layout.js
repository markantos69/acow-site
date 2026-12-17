// mede a entrada e o topo do mapa; colar no console do site com o navegador em modo celular. [] = tudo certo
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), bad = [], old = localStorage.getItem('acow-lang')
  for (const lang of ['pt', 'en']) for (const [w, h] of [[360, 640], [375, 667], [390, 844], [412, 915], [844, 390], [667, 375], [896, 504], [1024, 768]]) {
    localStorage.setItem('acow-lang', lang)
    const f = document.createElement('iframe'); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;opacity:.01;border:0`
    f.src = location.pathname + '?t=' + Date.now(); document.body.append(f); await new Promise(r => f.onload = r); await wait(600)
    const d = f.contentDocument, $ = q => d.querySelector(q), err = m => bad.push(`${lang} ${w}x${h}: ${m}`)
    if (!d.documentElement.classList.contains('mob')) err('não está em modo celular')
    for (const q of ['#bPlay', '#bBore']) { const r = $(q).getBoundingClientRect(); if (!r.width || r.top < 34 || r.bottom > h - 34) err(`${q} vai de ${Math.round(r.top)} a ${Math.round(r.bottom)}`) }
    $('#bPlay').click(); await wait(500)
    for (const e of d.querySelectorAll('#hud button,#hud .chip,#acts>*')) {
      const r = e.getBoundingClientRect(), n = e.textContent.trim() || e.id; if (!r.width) continue
      if (r.left < -1 || r.top < -1 || r.right > w + 1 || r.bottom > h + 1) err(`${n} sai da tela`)
      if (e.matches('#hud button') && (r.width < 40 || r.height < 40)) err(`${n} pequeno: ${Math.round(r.width)}x${Math.round(r.height)}`)
    }
    f.remove()
  }
  old === null ? localStorage.removeItem('acow-lang') : localStorage.setItem('acow-lang', old)
  return bad
})()
