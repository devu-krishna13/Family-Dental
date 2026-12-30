/* Animated smile, clear aligners next to metal braces */
Site.components.Smile = class Smile extends Site.Component {
  constructor(props) {
    super(props);
    // mouth positions: o = jaw open, w = width, s = smile, u = upper lip lift, r = lips pushed forward
    this.P = {
      rest: [0.5, 1.03, 1, 1, 0], m: [0, 0.9, 0.25, 0, 0.1], ah: [0.95, 0.86, 0.25, 0.4, 0], ee: [0.4, 1.02, 0.75, 0.75, 0],
      eh: [0.62, 0.95, 0.5, 0.5, 0], oh: [0.66, 0.7, 0, 0.3, 0.8], oo: [0.3, 0.6, 0, 0.15, 1], f: [0.13, 0.92, 0.35, 0.45, 0], n: [0.28, 0.93, 0.35, 0.4, 0], shut: [0, 0.98, 0.7, 0, 0]
    };
    // three short phrases, each sound with its length in ms, then a smile
    this.S = [['shut', 260], ['oh', 170], ['n', 90], ['ee', 190], ['n', 80], ['ah', 210], ['ee', 130], ['m', 110], ['eh', 170], ['n', 90], ['oo', 200], ['n', 90], ['ee', 170], ['rest', 420],
      ['f', 120], ['ah', 230], ['n', 80], ['ee', 150], ['m', 100], ['oh', 210], ['n', 80], ['eh', 150], ['f', 100], ['ee', 220], ['rest', 520],
      ['m', 130], ['ah', 190], ['n', 90], ['eh', 160], ['oo', 180], ['n', 80], ['ah', 200], ['ee', 200], ['shut', 240], ['rest', 2300]];
    this.total = this.S.reduce((a, b) => a + b[1], 0);
    this.state = { v: this.P.rest.slice(), on: false, kind: 'clear' }; this.v = this.P.rest.slice(); this.t = this.total - 1200; this.el = null; this.box = (n) => { this.el = n; };
    this.stop = () => { cancelAnimationFrame(this.raf); this.setState({ on: false }); };
    this.play = () => {
      cancelAnimationFrame(this.raf); let last = performance.now(); this.setState({ on: true });
      const step = (n) => { const dt = Math.min(60, n - last); if (dt >= 15) { last = n; this.move(dt); } this.raf = requestAnimationFrame(step); };
      this.raf = requestAnimationFrame(step);
    };
  }
  move(dt) {
    this.t += dt; let c = this.t % this.total, i = 0;
    while (c >= this.S[i][1]) { c -= this.S[i][1]; i++; }
    const a = this.P[this.S[i][0]], b = this.P[this.S[(i + 1) % this.S.length][0]], d = this.S[i][1];
    // begin shaping the next sound before this one ends, and let the heavier jaw follow the lips
    const mix = Math.max(0, Math.min(1, (c - (d - 70)) / 140)), lag = [62, 58, 95, 55, 60];
    this.v = this.v.map((x, k) => x + (a[k] + (b[k] - a[k]) * mix - x) * (1 - Math.exp(-dt / lag[k])));
    this.setState({ v: this.v });
  }
  componentDidMount() {
    if (!this.el || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.io = new IntersectionObserver((e) => { const see = e[e.length - 1].isIntersecting; if (this.held) return; see ? this.play() : this.stop(); }, { threshold: 0.35 });
    this.io.observe(this.el);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); if (this.io) this.io.disconnect(); }
  // one tooth, drawn from the middle of the mouth outward; k: 0 front, 1 side front, 2 canine, 3 and 4 back
  tooth(s, a, b, top, h, k, up) {
    const w = b - a, X = (f) => (300 + s * (a + w * f)).toFixed(1), Y = (f) => (up ? top + h * f : top - h * f).toFixed(1), p = (x, y) => X(x) + ' ' + Y(y) + ' ';
    const E = [
      ['C' + p(1, 0.3) + p(1.02, 0.52) + p(1, 0.74), 'C' + p(0.99, 0.93) + p(0.93, 0.985) + p(0.76, 0.995), 'C' + p(0.55, 1.01) + p(0.3, 1.01) + p(0.15, 1), 'C' + p(0.03, 0.99) + p(0, 0.95) + p(0, 0.8)],
      ['C' + p(1, 0.3) + p(1.02, 0.5) + p(0.99, 0.68), 'C' + p(0.97, 0.9) + p(0.88, 0.97) + p(0.7, 0.985), 'C' + p(0.52, 1) + p(0.36, 1.01) + p(0.24, 0.995), 'C' + p(0.06, 0.97) + p(0.01, 0.9) + p(0, 0.74)],
      ['C' + p(1, 0.28) + p(1.03, 0.46) + p(1, 0.68), 'C' + p(0.98, 0.86) + p(0.8, 0.94) + p(0.62, 0.985), 'C' + p(0.52, 1.01) + p(0.42, 1.01) + p(0.33, 0.98), 'C' + p(0.14, 0.93) + p(0.01, 0.88) + p(0, 0.7)],
      ['C' + p(1, 0.3) + p(1.02, 0.5) + p(1, 0.72), 'C' + p(0.99, 0.9) + p(0.84, 0.96) + p(0.66, 0.99), 'C' + p(0.54, 1.01) + p(0.44, 1.01) + p(0.33, 0.985), 'C' + p(0.13, 0.95) + p(0.01, 0.9) + p(0, 0.74)]
    ][Math.min(3, k)];
    return 'M' + p(0.13, 0.12) + 'C' + p(0.24, -0.03) + p(0.74, -0.03) + p(0.87, 0.12) + E.join('') + 'C' + p(-0.02, 0.5) + p(0.02, 0.3) + p(0.13, 0.12) + 'Z';
  }
  renderVals() {
    const [o, wf, s, u, r] = this.state.v, clear = this.state.kind === 'clear', n = (x) => x.toFixed(1);
    const w = 104 * wf + 3 * s, cy = 235 - 12 * s + 5 * o, C = 300, mir = (f) => f(-1) + ' ' + f(1);
    // inner edges of the lips
    const ui = 231 - 11 * u - 2 * o + 2 * r, li = ui + 1 + 50 * o + (6 * u + 9 * s * u) * Math.min(1, o * 5), wi = w - 6 - 5 * r, x = (k) => n(C + k);
    const inner = 'M' + x(-wi) + ' ' + n(cy) + ' C' + x(-wi * 0.72) + ' ' + n(ui + (cy - ui) * 0.32 - 1) + ' ' + x(-wi * 0.34) + ' ' + n(ui - 2) + ' ' + x(-wi * 0.13) + ' ' + n(ui) + ' Q300 ' + n(ui + 3.5) + ' ' + x(wi * 0.13) + ' ' + n(ui) + ' C' + x(wi * 0.34) + ' ' + n(ui - 2) + ' ' + x(wi * 0.72) + ' ' + n(ui + (cy - ui) * 0.32 - 1) + ' ' + x(wi) + ' ' + n(cy)
      + ' C' + x(wi * 0.8) + ' ' + n(cy + (li - cy) * 0.72) + ' ' + x(wi * 0.42) + ' ' + n(li + 1) + ' 300 ' + n(li + 1) + ' C' + x(-wi * 0.42) + ' ' + n(li + 1) + ' ' + x(-wi * 0.8) + ' ' + n(cy + (li - cy) * 0.72) + ' ' + x(-wi) + ' ' + n(cy) + ' Z';
    // lips, thicker when pushed forward, thinner when smiling
    const tu = 21 - 4 * s + 4 * r, tl = 27 - 5 * s + 5 * r, top = ui - tu, bot = li + tl;
    const lipUp = 'M' + x(-w) + ' ' + n(cy) + ' C' + x(-w * 0.72) + ' ' + n(cy - 9 - 4 * r) + ' ' + x(-w * 0.42) + ' ' + n(top + 1) + ' ' + x(-w * 0.15) + ' ' + n(top) + ' C' + x(-w * 0.09) + ' ' + n(top) + ' ' + x(-w * 0.05) + ' ' + n(top + 6) + ' 300 ' + n(top + 6) + ' C' + x(w * 0.05) + ' ' + n(top + 6) + ' ' + x(w * 0.09) + ' ' + n(top) + ' ' + x(w * 0.15) + ' ' + n(top) + ' C' + x(w * 0.42) + ' ' + n(top + 1) + ' ' + x(w * 0.72) + ' ' + n(cy - 9 - 4 * r) + ' ' + x(w) + ' ' + n(cy)
      + ' L' + x(wi) + ' ' + n(cy) + ' C' + x(wi * 0.72) + ' ' + n(ui + (cy - ui) * 0.32 - 1) + ' ' + x(wi * 0.34) + ' ' + n(ui - 2) + ' ' + x(wi * 0.13) + ' ' + n(ui) + ' Q300 ' + n(ui + 3.5) + ' ' + x(-wi * 0.13) + ' ' + n(ui) + ' C' + x(-wi * 0.34) + ' ' + n(ui - 2) + ' ' + x(-wi * 0.72) + ' ' + n(ui + (cy - ui) * 0.32 - 1) + ' ' + x(-wi) + ' ' + n(cy) + ' Z';
    const lipLow = 'M' + x(-wi) + ' ' + n(cy) + ' C' + x(-wi * 0.8) + ' ' + n(cy + (li - cy) * 0.72) + ' ' + x(-wi * 0.42) + ' ' + n(li + 1) + ' 300 ' + n(li + 1) + ' C' + x(wi * 0.42) + ' ' + n(li + 1) + ' ' + x(wi * 0.8) + ' ' + n(cy + (li - cy) * 0.72) + ' ' + x(wi) + ' ' + n(cy) + ' L' + x(w) + ' ' + n(cy)
      + ' C' + x(w * 0.84) + ' ' + n(cy + (bot - cy) * 0.62) + ' ' + x(w * 0.5) + ' ' + n(bot) + ' 300 ' + n(bot) + ' C' + x(-w * 0.5) + ' ' + n(bot) + ' ' + x(-w * 0.84) + ' ' + n(cy + (bot - cy) * 0.62) + ' ' + x(-w) + ' ' + n(cy) + ' Z';
    // upper teeth stay still, as they do in a real face; they get narrower toward the back
    const A = [0, 23, 41, 58, 71.5, 82.5, 91], Hh = [44, 39.5, 43, 37, 34, 31], teeth = [], lower = [], brackets = [], mids = []; let tray = '', shine = '', gum;
    const bite = (v) => 257 - 0.0013 * v * v, fill = ['#FFFFFF', '#FFFFFF', '#FCFDFB', '#F3F6F2', '#E6ECE5', '#D5DED6'];
    [-1, 1].forEach((d) => { for (let i = 0; i < 6; i++) {
      const a = A[i] + 0.4, b = A[i + 1] - 0.4, m = (a + b) / 2, h = Hh[i], e = bite(m) - (i === 1 ? 2.5 : 0), t = e - h, X = (v) => n(C + d * v);
      teeth.push({ d: this.tooth(d, a, b, t, h, i, true), f: fill[i] });
      const q = b - a;
      tray += 'M' + X(a - 0.4) + ' ' + n(e - h * 0.18) + ' C' + X(a) + ' ' + n(e + 1.5) + ' ' + X(a + q * 0.1) + ' ' + n(e + 2.4) + ' ' + X(m - q * 0.1) + ' ' + n(e + 2.6) + ' S' + X(b) + ' ' + n(e + 1.5) + ' ' + X(b + 0.4) + ' ' + n(e - h * 0.2) + ' ';
      if (i < 3) shine += 'M' + X(a + q * 0.27) + ' ' + n(e - h * 0.6) + ' Q' + X(a + q * 0.21) + ' ' + n(e - h * 0.42) + ' ' + X(a + q * 0.25) + ' ' + n(e - h * 0.27) + ' ';
      if (i < 5) { const k = Math.min(4.6, q * 0.24), z = e - h * 0.47; mids.push([d * m, z]);
        brackets.push({ tf: 'translate(' + X(m) + ' ' + n(z) + ')', d: 'M' + n(-k) + ' -5.200 H' + n(-k * 0.25) + ' V-3.600 H' + n(k * 0.25) + ' V-5.200 H' + n(k) + ' V5.200 H' + n(k * 0.25) + ' V3.600 H' + n(-k * 0.25) + ' V5.200 H' + n(-k) + ' Z' }); }
    } });
    gum = 'M196 170 H404 V212 ';
    const pts = []; [1, -1].forEach((d) => { const g = []; for (let i = 0; i < 6; i++) g.push([d * A[i + 1], d * (A[i] + A[i + 1]) / 2, bite((A[i] + A[i + 1]) / 2) - Hh[i]]); if (d === 1) g.reverse(); pts.push(...g.map((q) => ({ d, q, i: 0 }))); });
    pts.forEach(({ d, q }) => { const inX = d === 1 ? 2 * q[1] - q[0] : q[0]; gum += 'Q' + x(q[1]) + ' ' + n(q[2] - 5) + ' ' + x(inX) + ' ' + n(q[2] + 14) + ' '; });
    gum += 'V170 Z';
    mids.sort((p, q) => p[0] - q[0]);
    const wire = mids.map((p, i) => i ? 'Q' + x((mids[i - 1][0] + p[0]) / 2) + ' ' + n((mids[i - 1][1] + p[1]) / 2 + 0.6) + ' ' + x(p[0]) + ' ' + n(p[1]) : 'M' + x(p[0]) + ' ' + n(p[1])).join(' ');
    // lower teeth ride on the jaw
    const lb = li + 15 - 7 * o, LA = [0, 14, 29, 45, 60];
    [-1, 1].forEach((d) => { for (let i = 0; i < 4; i++) { const m = (LA[i] + LA[i + 1]) / 2; lower.push({ d: this.tooth(d, LA[i] + 0.4, LA[i + 1] - 0.4, lb - 0.0016 * m * m + 6, 26, i === 2 ? 2 : i === 3 ? 3 : 1, false) }); } });
    const gumLow = 'M' + x(-70) + ' ' + n(lb + 34) + ' V' + n(lb - 5) + ' Q300 ' + n(lb + 7) + ' ' + x(70) + ' ' + n(lb - 5) + ' V' + n(lb + 34) + ' Z';
    const ty = li - 13 * o - 3, tw = 58 * wf, tongue = 'M' + x(-tw) + ' ' + n(li + 20) + ' C' + x(-tw) + ' ' + n(ty - 2) + ' ' + x(-tw * 0.45) + ' ' + n(ty - 7) + ' 300 ' + n(ty - 4) + ' C' + x(tw * 0.45) + ' ' + n(ty - 7) + ' ' + x(tw) + ' ' + n(ty - 2) + ' ' + x(tw) + ' ' + n(li + 20) + ' Z';
    const j = 26 * o, cx = 12 * s - 7 * r;
    const crease = [-0.36, -0.22, -0.09, 0.09, 0.22, 0.36].map((k) => 'M' + x(w * k) + ' ' + n(li + 6 - Math.abs(k) * 8 * o) + ' q' + n(k * 5) + ' ' + n(tl * 0.22) + ' ' + n(k * 3) + ' ' + n(tl * 0.4)).join(' ');
    return {
      inner, lipUp, lipLow, teeth, lower, brackets, shine, tray, wire, gum, gumLow, tongue, box: this.box, phil: n(top - 6 > 176 ? 176 : top - 6),
      groove: 'M300 ' + n(ty - 1) + ' V' + n(li + 20), shade: 'M' + x(-wi) + ' ' + n(cy) + ' C' + x(-wi * 0.72) + ' ' + n(ui) + ' ' + x(-wi * 0.34) + ' ' + n(ui - 1) + ' 300 ' + n(ui + 1) + ' C' + x(wi * 0.34) + ' ' + n(ui - 1) + ' ' + x(wi * 0.72) + ' ' + n(ui) + ' ' + x(wi) + ' ' + n(cy),
      gloss: 'M' + x(-w * 0.3) + ' ' + n(li + tl * 0.42 - 2 * o) + ' Q' + x(-w * 0.18) + ' ' + n(li + tl * 0.52) + ' ' + x(-w * 0.05) + ' ' + n(li + tl * 0.53), creases: crease,
      under: 'M' + x(-w * 0.3) + ' ' + n(bot + 9) + ' Q300 ' + n(bot + 15) + ' ' + x(w * 0.3) + ' ' + n(bot + 9),
      jaw: 'M118 60 C120 190 ' + n(158 - cx * 0.5) + ' ' + n(276 + j) + ' 222 ' + n(332 + j) + ' C262 ' + n(366 + j) + ' 338 ' + n(366 + j) + ' 378 ' + n(332 + j) + ' C' + n(442 + cx * 0.5) + ' ' + n(276 + j) + ' 480 190 482 60',
      folds: 'M222 138 C' + n(200 - cx) + ' 156 ' + x(-w - 22 - cx) + ' ' + n(cy - 46) + ' ' + x(-w - 17 - cx * 0.6) + ' ' + n(cy - 14 + 5 * o) + ' M378 138 C' + n(400 + cx) + ' 156 ' + x(w + 22 + cx) + ' ' + n(cy - 46) + ' ' + x(w + 17 + cx * 0.6) + ' ' + n(cy - 14 + 5 * o), foldO: n(0.2 + 0.3 * s),
      clear: clear ? 1 : 0, metal: clear ? 0 : 1, isClear: clear, isMetal: !clear,
      pickClear: () => this.setState({ kind: 'clear' }), pickMetal: () => this.setState({ kind: 'metal' }),
      playLabel: this.state.on ? 'Pause' : 'Play', toggle: () => { this.held = true; this.state.on ? this.stop() : this.play(); }
    };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; color: #17231C; width: 100%">
<svg ref=${v.box} viewBox="140 86 320 244.700" role="img" aria-label="Line drawing of a person talking. Switch between a clear aligner and metal braces to compare how each one looks" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<defs><clipPath id="mouth-clip"><path d=${v.inner}></path></clipPath></defs>
<path d=${v.jaw}></path>
<path d="M262 96 C250 100 246 115 257 121 C267 126 275 117 285 123 Q300 131 315 123 C325 117 333 126 343 121 C354 115 350 100 338 96"></path>
<path d="M293 143 Q291 156 287 ${v.phil} M307 143 Q309 156 313 ${v.phil}" opacity="0.3"></path>
<path d=${v.folds} opacity=${v.foldO}></path>
<path d=${v.inner} fill="#1E3B2E" stroke="none"></path>
<g clip-path="url(#mouth-clip)">
<path d=${v.tongue} fill="#6F8576" stroke="none"></path><path d=${v.groove} stroke="#5B7163" stroke-width="1.5"></path>
<path d=${v.gumLow} fill="#A9BAAC" stroke="none"></path>
${v.lower.map((t) => html`<path d=${t.d} fill="#EDF1EC" stroke="#93A497" stroke-width="0.9"></path>`)}
<path d=${v.gum} fill="#A9BAAC" stroke="none"></path>
${v.teeth.map((t) => html`<path d=${t.d} fill=${t.f} stroke="#93A497" stroke-width="1"></path>`)}
<g class="fade" opacity=${v.clear}><path d=${v.tray} stroke="#7F9486" stroke-width="1.1"></path><path d=${v.shine} stroke="#D3DDD4" stroke-width="2.200"></path></g>
<g class="fade" opacity=${v.metal}><path d=${v.wire} stroke="#17231C" stroke-width="1.800"></path>${v.brackets.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#9AA79D" stroke="#17231C" stroke-width="1.200"></path>`)}</g>
<path d=${v.shade} stroke="#1E3B2E" stroke-width="9" opacity="0.16"></path>
</g>
<path d=${v.lipUp} fill="#CBD7CD"></path>
<path d=${v.lipLow} fill="#D6E0D7"></path>
<path d=${v.gloss} stroke="#F1F5F0" stroke-width="3.500"></path>
<path d=${v.creases} opacity="0.22" stroke-width="1.100"></path>
<path d=${v.under} opacity="0.35"></path>
</svg>
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-top: 24px">
<div role="group" aria-label="Compare" style="display: flex; flex-wrap: wrap; gap: 8px"><button type="button" class="pick" aria-pressed=${v.isClear} onClick=${v.pickClear}>Clear aligner</button><button type="button" class="pick" aria-pressed=${v.isMetal} onClick=${v.pickMetal}>Metal braces</button></div>
<button type="button" class="pick" onClick=${v.toggle}>${v.playLabel}</button>
</div>
</div>`;
  }
};
