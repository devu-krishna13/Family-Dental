/* Aligner step drawings (data-mode: scan, series, wear, hold, press, day) */
Site.components.Story = class Story extends Site.Component {
  constructor(props) { super(props); this.state = { v: 0 }; }
  archTeeth(k) {
    const W = [60, 48, 52, 47, 47, 68, 64], D = [36, 33, 44, 58, 60, 72, 70];
    const off = { 0: [2, -6, 9], 1: [-7, 13, -20], 2: [2, -15, 9], 3: [-3, 7, 8], '-0': [-2, 4, -7], '-1': [8, -14, 17], '-2': [-3, 10, -12], '-3': [2, -5, -6] };
    const a = 208, b = 298, pts = []; let len = 0, px = 0, py = -b;
    for (let i = 0; i <= 900; i++) { const f = i / 900 * 1.62, x = a * Math.sin(f), y = -b * Math.cos(f); len += Math.hypot(x - px, y - py); px = x; py = y; pts.push([len, x, y, Math.atan2(b * Math.sin(f), a * Math.cos(f))]); }
    const at = (s) => pts.find((q) => q[0] >= s) || pts[pts.length - 1];
    const shape = (w, d, n) => { let s = ''; for (let i = 0; i < 40; i++) { const f = i / 40 * Math.PI * 2, c = Math.cos(f), q = Math.sin(f); s += (i ? 'L' : 'M') + (Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * w / 2).toFixed(1) + ' ' + (Math.sign(q) * Math.pow(Math.abs(q), 2 / n) * d / 2).toFixed(1); } return s + 'Z'; };
    const out = [];
    [1, -1].forEach((side) => { let s = 0; W.forEach((w, i) => {
      const q = at((s + w / 2) * 0.98); s += w;
      const o = off[(side < 0 ? '-' : '') + i] || [0, 0, 0];
      out.push({ d: shape(w * 0.95, D[i], i < 3 ? 2.6 : 3), tf: 'translate(' + (260 + q[1] * side).toFixed(1) + ' ' + (372 + q[2]).toFixed(1) + ') rotate(' + (q[3] * 180 / Math.PI * side + o[2] * k).toFixed(1) + ') translate(' + (o[0] * k).toFixed(1) + ' ' + (o[1] * k).toFixed(1) + ')' });
    }); });
    return out;
  }
  front(k) {
    const W = [62, 74, 66, 94, 94, 66, 74, 62], H = [112, 130, 116, 142, 142, 116, 130, 112];
    const off = [[0, 0, 0], [3, -9, 5], [5, 7, -10], [2, -3, 6], [-3, 6, -7], [-3, -7, 9], [0, 6, -5], [0, 0, 0]];
    let x = 300 - W.reduce((p, c) => p + c, 0) / 2 - 3.5;
    return W.map((w, i) => {
      const cx = x + w / 2, h = H[i], o = off[i]; x += w + 1;
      const p = (a, b) => (a * w).toFixed(1) + ' ' + (b * h).toFixed(1);
      const d = 'M' + p(-0.36, 0) + ' C' + p(-0.45, 0.25) + ' ' + p(-0.52, 0.6) + ' ' + p(-0.48, 0.88) + ' C' + p(-0.46, 0.98) + ' ' + p(-0.36, 1) + ' ' + p(-0.14, 1) + ' L' + p(0.18, 1) + ' C' + p(0.38, 1) + ' ' + p(0.46, 0.97) + ' ' + p(0.48, 0.86) + ' C' + p(0.52, 0.58) + ' ' + p(0.45, 0.25) + ' ' + p(0.36, 0) + ' C' + p(0.2, -0.13) + ' ' + p(-0.2, -0.13) + ' ' + p(-0.36, 0) + ' Z';
      return { d, tf: 'translate(' + (cx + o[0] * k).toFixed(1) + ' ' + (110 + o[1] * k).toFixed(1) + ') rotate(' + (o[2] * k).toFixed(1) + ')', a: cx - w * 0.36, b: cx + w * 0.36, h };
    });
  }
  renderVals() {
    const m = this.props.mode ?? 'scan', v = this.state.v;
    const isFront = m === 'press' || m === 'wear';
    const straight = isFront ? this.front(0) : [];
    let gum = 'M0 104';
    straight.forEach((t, i) => { gum += (i ? ' Q' : ' L') + (i ? ((straight[i - 1].b + t.a) / 2).toFixed(1) + ' 128 ' : '') + t.a.toFixed(1) + ' 106 Q' + ((t.a + t.b) / 2).toFixed(1) + ' ' + (106 - t.h * 0.17).toFixed(1) + ' ' + t.b.toFixed(1) + ' 106'; });
    gum += ' L600 104';
    const k = v < 35 ? 1 : 1 - Math.min(1, (v - 35) / 60);
    return {
      isScan: m === 'scan', isSeries: m === 'series', isWear: m === 'wear', isHold: m === 'hold', isDay: m === 'day', isPress: m === 'press',
      now: m === 'scan' ? this.archTeeth(1) : [], plan: m === 'hold' ? this.archTeeth(0) : [],
      fitTeeth: m === 'wear' ? this.front(0.35) : [], fitTray: m === 'wear' ? straight : [],
      teeth: m === 'press' ? this.front(k) : [], tray: m === 'press' ? straight : [], gum,
      lift: 'translate(0 ' + (150 * (1 - Math.min(1, v / 35))).toFixed(1) + ')',
      line: v < 35 ? 'Each tray is made slightly straighter than your teeth are now.' : v < 95 ? 'Once it is in, it presses lightly, and the teeth begin to follow.' : 'The teeth now match the tray. The next one takes over.',
      v, move: (e) => this.setState({ v: Number(e.target.value) })
    };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; color: #17231C; width: 100%">
${v.isScan ? html`
<svg viewBox="0 0 480 300" role="img" aria-label="Line drawing of crooked upper teeth being scanned" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.4"><g transform="translate(66 -10) scale(0.67)">${v.now.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}</g><rect x="70" y="118" width="340" height="44" fill="#C8B18F" fill-opacity="0.3" stroke="none"></rect><path d="M50 162 H430" stroke="#A9895C" stroke-width="1.6"></path></svg>
` : null}
${v.isSeries ? html`
<svg viewBox="0 0 480 300" role="img" aria-label="Line drawing of a series of clear trays, one after another" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.4"><g transform="translate(132 146)"><path d="M-95 90 C-95 -40 -60 -95 0 -95 C60 -95 95 -40 95 90 Q95 98 87 98 L70 98 Q62 98 62 90 C62 -20 40 -58 0 -58 C-40 -58 -62 -20 -62 90 Q-62 98 -70 98 L-87 98 Q-95 98 -95 90 Z" fill="#EEF2EC" stroke="#1E3B2E" stroke-width="1.4" opacity="0.45"></path></g><g transform="translate(204 146)"><path d="M-95 90 C-95 -40 -60 -95 0 -95 C60 -95 95 -40 95 90 Q95 98 87 98 L70 98 Q62 98 62 90 C62 -20 40 -58 0 -58 C-40 -58 -62 -20 -62 90 Q-62 98 -70 98 L-87 98 Q-95 98 -95 90 Z" fill="#EEF2EC" stroke="#1E3B2E" stroke-width="1.4" opacity="0.6"></path></g><g transform="translate(276 146)"><path d="M-95 90 C-95 -40 -60 -95 0 -95 C60 -95 95 -40 95 90 Q95 98 87 98 L70 98 Q62 98 62 90 C62 -20 40 -58 0 -58 C-40 -58 -62 -20 -62 90 Q-62 98 -70 98 L-87 98 Q-95 98 -95 90 Z" fill="#EEF2EC" stroke="#1E3B2E" stroke-width="1.4" opacity="0.8"></path></g><g transform="translate(348 146)"><path d="M-95 90 C-95 -40 -60 -95 0 -95 C60 -95 95 -40 95 90 Q95 98 87 98 L70 98 Q62 98 62 90 C62 -20 40 -58 0 -58 C-40 -58 -62 -20 -62 90 Q-62 98 -70 98 L-87 98 Q-95 98 -95 90 Z" fill="#EEF2EC"></path><path d="M-95 90 C-95 -40 -60 -95 0 -95 C60 -95 95 -40 95 90 Q95 98 87 98 L70 98 Q62 98 62 90 C62 -20 40 -58 0 -58 C-40 -58 -62 -20 -62 90 Q-62 98 -70 98 L-87 98 Q-95 98 -95 90 Z" fill="#C8B18F" fill-opacity="0.28" stroke="#1E3B2E" stroke-width="1.6"></path></g></svg>
` : null}
${v.isWear ? html`
<svg viewBox="-20 -20 640 400" role="img" aria-label="Line drawing of front teeth with a clear tray fitted over them" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.4"><g opacity="0.35">${v.fitTray.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#C8B18F" stroke="#C8B18F" stroke-width="24" stroke-linejoin="round"></path>`)}</g>${v.fitTeeth.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#ffffff"></path>`)}<path d=${v.gum} stroke="#A9895C"></path></svg>
` : null}
${v.isHold ? html`
<svg viewBox="0 0 480 300" role="img" aria-label="Line drawing of straight upper teeth held by a retainer" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.4"><g transform="translate(66 -10) scale(0.67)"><g opacity="0.4">${v.plan.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#C8B18F" stroke="#C8B18F" stroke-width="30" stroke-linejoin="round"></path>`)}</g>${v.plan.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}</g></svg>
` : null}
${v.isDay ? html`
<svg viewBox="-20 30 480 380" role="img" aria-label="A 24 hour dial. The tray is in for 22 hours and out for breakfast, lunch and dinner" style="display: block; width: 100%" fill="none" stroke="#1E3B2E" stroke-width="1.4"><path d="M321.8 310.0 A150 150 0 0 1 175.7 356.0" stroke="#1E3B2E" stroke-width="12"></path><path d="M148.3 346.7 A150 150 0 0 1 88.2 122.5" stroke="#1E3B2E" stroke-width="12"></path><path d="M117.2 92.1 A150 150 0 0 1 342.2 280.9" stroke="#1E3B2E" stroke-width="12"></path><path d="M339.9 285.0 A150 150 0 0 1 324.9 306.4" stroke="#A9895C" stroke-width="12"></path><path d="M171.2 354.9 A150 150 0 0 1 152.6 348.6" stroke="#A9895C" stroke-width="12"></path><path d="M91.0 118.7 A150 150 0 0 1 113.6 95.1" stroke="#A9895C" stroke-width="12"></path><path d="M210.0 82.0 L210.0 90.0 M243.1 86.4 L245.2 78.6 M274.0 99.1 L278.0 92.2 M300.5 119.5 L306.2 113.8 M320.9 146.0 L327.8 142.0 M333.6 176.9 L341.4 174.8 M338.0 210.0 L330.0 210.0 M333.6 243.1 L341.4 245.2 M320.9 274.0 L327.8 278.0 M300.5 300.5 L306.2 306.2 M274.0 320.9 L278.0 327.8 M243.1 333.6 L245.2 341.4 M210.0 338.0 L210.0 330.0 M176.9 333.6 L174.8 341.4 M146.0 320.9 L142.0 327.8 M119.5 300.5 L113.8 306.2 M99.1 274.0 L92.2 278.0 M86.4 243.1 L78.6 245.2 M82.0 210.0 L90.0 210.0 M86.4 176.9 L78.6 174.8 M99.1 146.0 L92.2 142.0 M119.5 119.5 L113.8 113.8 M146.0 99.1 L142.0 92.2 M176.9 86.4 L174.8 78.6" stroke="#1E3B2E" stroke-width="1" opacity="0.5"></path><g stroke="none" fill="#17231C" style="font-family: 'Albert Sans', sans-serif"><text x="210" y="206" text-anchor="middle" style="font-size: 40px; letter-spacing: -0.03em">22 hours</text><text x="210" y="234" text-anchor="middle" style="font-size: 16px" fill="#4C5A51">in, day and night</text><g style="font-size: 16px"><text x="350" y="322">Breakfast</text><text x="152" y="394" text-anchor="middle">Lunch</text><text x="82" y="82" text-anchor="end">Dinner</text></g></g></svg>
` : null}
${v.isPress ? html`
<div style="color: #ffffff">
<svg viewBox="-16 40 632 390" role="img" aria-label="Line drawing of front teeth and a clear tray that slides up over them and straightens them" style="display: block; width: 100%" fill="none" stroke="#ffffff" stroke-width="1.4"><g transform=${v.lift}><g opacity="0.2">${v.tray.map((t) => html`<path d=${t.d} transform=${t.tf} fill="#ffffff" stroke="#ffffff" stroke-width="24" stroke-linejoin="round"></path>`)}</g>${v.tray.map((t) => html`<path d=${t.d} transform=${t.tf} stroke="#C8B18F" stroke-width="1.3" stroke-dasharray="2 4"></path>`)}</g>${v.teeth.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}<path d=${v.gum} stroke="#C8B18F"></path></svg>
<p aria-live="polite" style="margin: 20px 0 0; font-size: 20px; line-height: 1.4; min-height: 56px">${v.line}</p>
<input type="range" min="0" max="100" value=${v.v} onInput=${v.move} aria-label="Fit the tray and watch the teeth move" style="width: 100%; margin: 0; height: 44px; color: #ffffff; cursor: pointer" />
<div style="display: flex; justify-content: space-between; font-size: 15px"><span>New tray</span><span>Ready for the next</span></div>
</div>
` : null}
</div>`;
  }
};
