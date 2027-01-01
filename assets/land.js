document.querySelectorAll('.land').forEach(land => {
  const D = JSON.parse(document.getElementById('land-data').textContent)
  const hero = land.parentElement, cv = land.querySelector('canvas'), c = cv.getContext('2d')
  const range = hero.querySelector('input[type=range]'), when = hero.querySelector('output')
  const { locale, bought, notYet } = land.dataset, day = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', timeZone: 'UTC' })
  const cells = [...hero.querySelectorAll('[data-hold]')], rows = [...hero.querySelectorAll('[data-row]')]
  const R = D.hold.length, N = D.start.length, first = D.hold[0], last = D.hold[R - 1]
  let W = 0, H = 0, rise = 1
  const depth = h => { const t = Math.log(h / first) / Math.log(last / first), s = 1 / (1.7 - .7 * t); return { t, s, g: (s - 1 / 1.7) / (1 - 1 / 1.7) } }
  const ground = d => H * (.36 + .56 * d.g)
  const at = (i, r) => {
    const d = depth(D.hold[r]), v = D.v[r][i]
    if (v === null) return null
    const lift = Math.max(-.45, Math.min(.62, v / 1000)) * H * .42 * d.s / .588
    return { x: W / 2 + ((i + .5) / N - .5) * W * 1.74 * d.s, y: ground(d) - lift * rise, v, d }
  }
  const draw = () => {
    const k = Math.min(2, devicePixelRatio || 1), step = W < 720 ? 3 : 1
    cv.width = W * k; cv.height = H * k; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H)
    for (let r = 0; r < R; r++) for (let i = r % step; i < N; i += step) {
      const p = at(i, r)
      if (!p || p.x < -4 || p.x > W + 4) continue
      const lost = p.v < 0, size = (W < 720 ? 1.25 : 1.3) + p.d.t * .8
      c.globalAlpha = lost ? .95 : Math.min(.95, .30 + Math.max(0, p.v / 1000) * 2 * (1 - p.d.t * .4))
      c.fillStyle = lost ? '#F0F6FD' : '#8CC8FF'
      c.fillRect(p.x - size / 2, p.y - size / 2, size, size)
    }
    const i = +range.value; let line = []
    for (let r = 0; r < R; r++) { const p = at(i, r); if (p) line.push(p) }
    c.globalAlpha = 1; c.strokeStyle = '#8CC8FF'; c.lineWidth = 1.5; c.beginPath(); line.forEach((p, n) => n ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke()
    for (const p of line) if ([1, 10, 30].includes(D.hold[line.indexOf(p)])) { c.fillStyle = p.v < 0 ? '#F0F6FD' : '#8CC8FF'; c.beginPath(); c.arc(p.x, p.y, 5, 0, 7); c.fill() }
    rows.forEach(e => e.style.top = ground(depth(+e.dataset.row)) + 'px')
  }
  const tell = () => {
    const i = +range.value, date = day.format(new Date(D.start[i] + '-01T00:00Z')); when.textContent = bought.replace('{date}', date)
    range.setAttribute('aria-valuetext', date)
    cells.forEach(e => { const v = D.v[D.hold.indexOf(+e.dataset.hold)][i]; e.className = v === null ? 'none' : 'big'; e.textContent = v === null ? notYet : `${v < 0 ? '−' : '+'}${(Math.abs(v) / 10).toFixed(1)}%` })
  }
  let waiting = false
  const again = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; tell(); draw() }) } }
  range.max = N - 1; range.value = D.start.indexOf('1929-09'); range.addEventListener('input', again)
  let touched = null
  const scrolling = e => e.pointerType !== 'mouse' && Math.abs(e.clientX - touched.x) <= Math.abs(e.clientY - touched.y)
  land.addEventListener('pointerdown', e => { touched = { x: e.clientX, y: e.clientY } })
  land.addEventListener('pointermove', e => { if (scrolling(e)) return; const b = land.getBoundingClientRect(), d = depth(1); range.value = Math.round((((e.clientX - b.left) - W / 2) / (W * 1.74 * d.s) + .5) * N - .5); again() })
  let shown = false
  new ResizeObserver(() => {
    W = land.clientWidth; H = land.clientHeight; if (!W) return
    tell(); draw()
    if (!shown && !matchMedia('(prefers-reduced-motion:reduce)').matches) { shown = true; const t0 = performance.now(); const go = t => { const q = Math.min(1, (t - t0) / 1300); rise = 1 - Math.pow(1 - q, 4); draw(); if (q < 1) requestAnimationFrame(go) }; requestAnimationFrame(go) }
  }).observe(land)
})
