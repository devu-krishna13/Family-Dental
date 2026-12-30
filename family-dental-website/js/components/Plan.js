/* Treatment drawing: arch, implant or veneer (data-mode) */
Site.components.Plan = class Plan extends Site.Component {
  constructor(props) {
    super(props); this.state = { w: 0, on: false }; this.el = null; this.box = (n) => { this.el = n; };
    this.stop = () => { cancelAnimationFrame(this.raf); this.setState({ on: false }); };
    this.play = () => {
      cancelAnimationFrame(this.raf);
      const from = this.state.w >= 40 ? 0 : this.state.w, t0 = performance.now();
      this.setState({ on: true, w: from });
      const step = (t) => { const w = Math.min(40, from + (t - t0) / 225); this.setState({ w, on: w < 40 }); if (w < 40) this.raf = requestAnimationFrame(step); };
      this.raf = requestAnimationFrame(step);
    };
  }
  componentDidMount() {
    if ((this.props.mode ?? 'arch') !== 'arch' || !this.el || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { this.io.disconnect(); this.wait = setTimeout(() => { if (!this.touched) this.play(); }, 1200); } }, { threshold: 0.6 });
    this.io.observe(this.el);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); clearTimeout(this.wait); if (this.io) this.io.disconnect(); }
  renderVals() {
    const mode = this.props.mode ?? 'arch', w = this.state.w, wk = Math.round(w), k = 1 - w / 40;
    const months = Math.round(wk / 4.345);
    const time = wk === 0 ? 'Today' : wk === 1 ? '1 week' : wk < 9 && wk !== 4 ? wk + ' weeks' : months === 1 ? '1 month' : months + ' months';
    const note = wk === 0 ? 'Where your teeth sit now.' : wk < 4 ? 'The first trays. Movement has started, but it is hard to see yet.' : wk < 13 ? 'Turned and crowded teeth begin to ease into line.' : wk < 27 ? 'The change starts to show when you smile.' : wk < 40 ? 'Smaller, finishing movements.' : 'The planned position. A retainer now holds it.';
    const W = [60, 48, 52, 47, 47, 68, 64], D = [36, 33, 44, 58, 60, 72, 70];
    const off = { 0: [2, -6, 9], 1: [-7, 13, -20], 2: [2, -15, 9], 3: [-3, 7, 8], '-0': [-2, 4, -7], '-1': [8, -14, 17], '-2': [-3, 10, -12], '-3': [2, -5, -6] };
    const a = 208, b = 298, cx = 260, cy = 372;
    const pts = []; let len = 0, px = 0, py = -b;
    for (let i = 0; i <= 900; i++) { const f = i / 900 * 1.62, x = a * Math.sin(f), y = -b * Math.cos(f); len += Math.hypot(x - px, y - py); px = x; py = y; pts.push([len, x, y, Math.atan2(b * Math.sin(f), a * Math.cos(f))]); }
    const at = (s) => pts.find((q) => q[0] >= s) || pts[pts.length - 1];
    const shape = (w, d, n) => { let s = ''; for (let i = 0; i < 40; i++) { const f = i / 40 * Math.PI * 2, c = Math.cos(f), q = Math.sin(f); s += (i ? 'L' : 'M') + (Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * w / 2).toFixed(1) + ' ' + (Math.sign(q) * Math.pow(Math.abs(q), 2 / n) * d / 2).toFixed(1); } return s + 'Z'; };
    const now = [], plan = [];
    [1, -1].forEach((side) => { let s = 0; W.forEach((w, i) => {
      const q = at((s + w / 2) * 0.98); s += w;
      const x = q[1] * side, y = q[2], r = q[3] * 180 / Math.PI * side, d = shape(w * 0.95, D[i], i < 3 ? 2.6 : 3);
      const o = off[(side < 0 ? '-' : '') + i] || [0, 0, 0];
      const tf = (m) => 'translate(' + cx + ' ' + cy + ') translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (r + o[2] * m).toFixed(1) + ') translate(' + (o[0] * m).toFixed(1) + ' ' + (o[1] * m).toFixed(1) + ')';
      now.push({ d, tf: tf(k) }); plan.push({ d, tf: tf(0) });
    }); });
    return { isArch: mode === 'arch', isImplant: mode === 'implant', isVeneer: mode === 'veneer', now, plan, wk, time, note, box: this.box, playLabel: this.state.on ? 'Pause' : wk >= 40 ? 'Replay' : 'Play', toggle: () => { this.touched = true; this.state.on ? this.stop() : this.play(); }, move: (e) => { this.touched = true; cancelAnimationFrame(this.raf); this.setState({ w: Number(e.target.value), on: false }); } };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; background: #1E3B2E; color: #ffffff; width: 100%; max-width: 520px; margin: 0 auto">
${v.isArch ? html`
<svg ref=${v.box} viewBox="0 34 520 336" role="img" aria-label="Line drawing of the upper teeth seen from below, with the planned position shown as a dotted outline" style="display: block; width: 100%">
<g opacity="0.16">${v.now.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#ffffff" stroke="#ffffff" stroke-width="17" stroke-linejoin="round"></path>`)}</g>
${v.plan.map((t) => html`<path d=${t.d} transform=${t.tf} fill="none" stroke="#C8B18F" stroke-width="1.2" stroke-dasharray="2 4"></path>`)}
${v.now.map((t) => html`<path d=${t.d} transform=${t.tf} fill="none" stroke="#ffffff" stroke-width="1.4"></path>`)}
</svg>
<div style="padding: 24px 8px 0">
<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px"><span style="font-size: 34px; letter-spacing: -0.02em; line-height: 1.1">${v.time}</span><button type="button" onClick=${v.toggle} style="font: inherit; font-size: 15px; font-weight: 500; color: #ffffff; background: none; border: 1px solid #7E9186; border-radius: 3px; min-width: 84px; height: 44px; cursor: pointer">${v.playLabel}</button></div>
<p style="margin: 8px 0 0; font-size: 17px; line-height: 1.45; min-height: 50px; color: #CFDACF">${v.note}</p>
<input type="range" min="0" max="40" step="1" value=${v.wk} onInput=${v.move} aria-label="Weeks of treatment, from today to the planned result" aria-valuetext=${v.time} style="display: block; width: 100%; margin: 0; height: 44px; color: #ffffff; cursor: pointer" />
<div style="position: relative; height: 22px; font-size: 15px"><span style="position: absolute; left: 0">Today</span><span style="position: absolute; left: 33%; transform: translateX(-50%)">3 months</span><span style="position: absolute; left: 65%; transform: translateX(-50%)">6 months</span><span style="position: absolute; right: 0">Planned</span></div>
<p style="margin: 18px 0 0; font-size: 15px; line-height: 1.45; color: #CFDACF">Example of a 9-month plan. Many mild to moderate cases take 6 to 14 months.</p>
</div>
` : null}
${v.isImplant ? html`
<svg viewBox="0 0 480 450" role="img" aria-label="Line drawing of an implant between two natural teeth, showing crown, abutment and implant" style="display: block; width: 100%" fill="none" stroke="#ffffff" stroke-width="1.4">
<path d="M40 200 C26 150 30 95 48 84 C68 74 78 92 88 92 C98 92 108 74 128 84 C146 95 150 150 136 200 C132 250 128 330 114 395 C108 415 96 410 94 390 C92 340 91 300 88 290 C85 300 84 340 82 390 C80 410 68 415 62 395 C48 330 44 250 40 200 Z" opacity="0.55"></path><path d="M344 200 C330 150 334 95 352 84 C372 74 382 92 392 92 C402 92 412 74 432 84 C450 95 454 150 440 200 C436 250 432 330 418 395 C412 415 400 410 398 390 C396 340 395 300 392 290 C389 300 388 340 386 390 C384 410 372 415 366 395 C352 330 348 250 344 200 Z" opacity="0.55"></path>
<path d="M192 200 C178 150 182 95 200 84 C220 74 230 92 240 92 C250 92 260 74 280 84 C298 95 302 150 288 200 C270 210 210 210 192 200 Z"></path>
<path d="M224 206 L228 236 H252 L256 206"></path>
<path d="M217 236 H263 L252 382 Q240 396 228 382 Z"></path><path d="M218 246 L262 252 M219 263 L261 269 M220 280 L260 286 M221 297 L259 303 M222 314 L258 320 M222 331 L258 337 M223 348 L257 354 M224 365 L256 371"></path>
<path d="M0 214 C14 206 28 206 38 212 M138 212 C156 198 176 198 194 212 M286 212 C304 198 324 198 342 212 M442 212 C452 206 466 206 480 214" stroke="#C8B18F"></path>
<path d="M0 258 C14 250 28 252 40 256 M136 256 C160 244 190 246 216 254 M264 254 C290 246 320 244 344 256 M440 256 C452 252 466 250 480 258" stroke="#C8B18F" stroke-dasharray="2 4"></path>
<g stroke="none" fill="#ffffff" style="font-family: 'Albert Sans', sans-serif; font-size: 15px"><text x="240" y="52" text-anchor="middle">Crown</text><text x="240" y="432" text-anchor="middle">Implant</text></g>
</svg>
` : null}
${v.isVeneer ? html`
<svg viewBox="0 90 480 330" role="img" aria-label="Line drawing of four front teeth with a thin veneer in front of one of them" style="display: block; width: 100%" fill="none" stroke="#ffffff" stroke-width="1.4">
<path d="M31 150 C23 188 17 240 21 282 C22 297 31 300 50 300 L77 300 C95 300 102 296 103 279 C107 237 101 188 93 150 C79 130 45 130 31 150 Z" opacity="0.55"></path><path d="M126 150 C116 194 108 257 112 307 C114 324 126 328 150 328 L186 328 C209 328 218 323 220 303 C224 253 216 194 206 150 C188 127 144 127 126 150 Z" opacity="0.55"></path><path d="M240 150 C230 194 222 257 226 307 C228 324 240 328 264 328 L300 328 C323 328 332 323 334 303 C338 253 330 194 320 150 C302 127 258 127 240 150 Z"></path><path d="M353 150 C345 188 339 240 343 282 C344 297 353 300 372 300 L399 300 C417 300 424 296 425 279 C429 237 423 188 415 150 C401 130 367 130 353 150 Z" opacity="0.55"></path>
<path d="M0 158 C10 160 18 160 28 150 C44 126 80 126 96 150 C106 164 114 164 124 150 C146 120 186 120 208 150 C218 164 228 164 238 150 C260 120 300 120 322 150 C332 164 340 164 350 150 C366 126 402 126 418 150 C436 164 460 164 480 156" stroke="#C8B18F"></path>
<path d="M290 186 C280 230 272 293 276 343 C278 360 290 364 314 364 L350 364 C373 364 382 359 384 339 C388 289 380 230 370 186 C352 163 308 163 290 186 Z" stroke="#C8B18F" fill="#C8B18F" fill-opacity="0.2"></path>
<path d="M240 146 L290 182 M224 306 L276 342" stroke="#C8B18F" stroke-dasharray="2 4"></path>
<g stroke="none" fill="#ffffff" style="font-family: 'Albert Sans', sans-serif; font-size: 15px"><text x="330" y="394" text-anchor="middle">Veneer</text><text x="166" y="358" text-anchor="middle">Natural teeth</text></g>
</svg>
` : null}
</div>`;
  }
};
