/* Four-question teeth check */
Site.components.Check = class Check extends Site.Component {
  constructor(props) {
    super(props); this.state = { step: 1, type: null, lvl: null, age: null, now: null, k: 1 };
    this.run = () => {
      cancelAnimationFrame(this.raf);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setState({ k: 0 }); return; }
      this.setState({ k: 1 }); const t0 = performance.now() + 900;
      const go = (t) => { const p = Math.max(0, Math.min(1, (t - t0) / 3200)); this.setState({ k: 1 - p * p * (3 - 2 * p) }); if (p < 1) this.raf = requestAnimationFrame(go); };
      this.raf = requestAnimationFrame(go);
    };
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  teeth(type, a) {
    const n = (x) => x.toFixed(1), out = [];
    const crown = (w, h) => { const p = (x, y) => n(x * w) + ' ' + n(y * h); return 'M' + p(-0.36, 0) + ' C' + p(-0.45, 0.25) + ' ' + p(-0.52, 0.6) + ' ' + p(-0.48, 0.86) + ' C' + p(-0.46, 0.98) + ' ' + p(-0.36, 1) + ' ' + p(-0.14, 1) + ' L' + p(0.16, 1) + ' C' + p(0.38, 1) + ' ' + p(0.46, 0.97) + ' ' + p(0.48, 0.86) + ' C' + p(0.52, 0.58) + ' ' + p(0.45, 0.25) + ' ' + p(0.36, 0) + ' C' + p(0.2, -0.13) + ' ' + p(-0.2, -0.13) + ' ' + p(-0.36, 0) + ' Z'; };
    const blade = (w, h) => { const p = (x, y) => n(x * w) + ' ' + n(y * h); return 'M' + p(-0.46, 0) + ' C' + p(-0.6, 0.35) + ' ' + p(-0.46, 0.75) + ' ' + p(-0.2, 0.98) + ' Q' + p(-0.08, 1.04) + ' ' + p(0.02, 0.96) + ' C' + p(0.18, 0.7) + ' ' + p(0.5, 0.45) + ' ' + p(0.48, 0) + ' C' + p(0.25, -0.13) + ' ' + p(-0.25, -0.13) + ' ' + p(-0.46, 0) + ' Z'; };
    const put = (d, x, y, r, flip) => out.push({ d, tf: 'translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(r) + ')' + (flip ? ' scale(1 -1)' : '') });
    if (type === 'out' || type === 'under') {
      const W = [27, 34, 32, 34, 48], H = [64, 62, 54, 52, 48], h = [54, 56, 50, 48, 46];
      const rowU = () => { let x = 88; W.forEach((w, i) => { const f = type === 'out' ? [1, 0.45, 0, 0, 0][i] * a : 0; put(i === 0 ? blade(w, H[i]) : crown(w, H[i]), x + w / 2 - f * 20, 24 + (62 - H[i]) * 0.2, f * 27 + (i === 0 ? 7 : 0)); x += w + 1.5; }); };
      const rowL = () => { let x = 100; W.forEach((w, i) => { w = w - 3; const f = type === 'under' ? a : 0; put(i === 0 ? blade(w, h[i]) : crown(w, h[i]), x + w / 2 - f * 38, 138 + (i > 1 ? -2 : 0), i === 0 ? -7 - f * 4 : 0, true); x += w + 1.5; }); };
      if (type === 'under') { rowU(); rowL(); } else { rowL(); rowU(); }
      return out;
    }
    const W = [40, 37, 50, 50, 37, 40], H = [62, 57, 70, 70, 57, 62], w2 = [35, 32, 31, 31, 32, 35], h2 = [54, 50, 50, 50, 50, 54];
    const mid = [0.1, 0.7, 1, 1, 0.7, 0.1];
    const cu = [[0, -6, 7], [2, 7, -15], [1, -4, 7], [-2, 4, -9], [-1, -6, 15], [0, 6, -6]], cl = [[0, 0, -7], [1, 5, 12], [0, -4, -13], [1, 5, 9], [-1, -3, -12], [0, 3, 8]];
    const row = (ws, hs, y, off, flip) => {
      let x = 160 - ws.reduce((p, c) => p + c, 0) / 2 - 2.5;
      ws.forEach((w, i) => {
        let dx = 0, dy = 0, r = 0;
        if (type === 'crowd') { dx = (off[i][0] - (i - 2.5) * (flip ? 6 : 8.5)) * a; dy = off[i][1] * a; r = off[i][2] * a; }
        if (type === 'gaps') dx = ((i - 2.5) * 7.5 + (i < 3 ? -4 : 4)) * a * (flip ? 0.8 : 1);
        if (type === 'deep' && flip) dy = -35 * a;
        if (type === 'open') dy = (flip ? 17 : -17) * mid[i] * a;
        put(crown(w, hs[i]), x + w / 2 + dx, y + dy, r, flip); x += w + 1;
      });
    };
    row(w2, h2, 140, cl, true); row(W, H, 26, cu, false);
    return out;
  }
  renderVals() {
    const s = this.state, amt = [0.28, 0.66, 1.05];
    const T = {
      crowd: { name: 'Crowded', hint: 'Teeth overlap or twist.', of: 'Crowded teeth', t: ['6 to 9 months', '9 to 14 months', '18 to 24 months'], how: 'Each tray turns and lines up the teeth a little more. We may need to make a small amount of room between some teeth.', big: 'Heavy crowding needs room. That can mean braces, or removing a tooth, so we would plan it carefully with you.' },
      gaps: { name: 'Gaps', hint: 'Spaces between the teeth.', of: 'Gaps between the teeth', t: ['6 to 9 months', '9 to 12 months', '12 to 18 months'], how: 'The trays bring the teeth together slowly. A retainer matters afterwards, because gaps can open again.', big: 'The trays bring the teeth together. If a tooth is missing or very small, an implant or a veneer may be part of the plan.' },
      out: { name: 'Sticking out', hint: 'Side view. The top front teeth sit forward.', of: 'Front teeth that stick out', t: ['9 to 12 months', '12 to 18 months', '18 to 24 months'], how: 'The trays guide the front teeth back. Small elastics are sometimes worn to help the bite.', big: 'This can come from the teeth, the jaw or both. An X-ray shows which, and whether aligners or braces suit it better.' },
      deep: { name: 'Deep bite', hint: 'The top teeth hide most of the bottom ones.', of: 'A deep bite', t: ['9 to 12 months', '12 to 18 months', '18 to 24 months'], how: 'The trays level the front teeth, usually with small tooth-coloured attachments to grip them.', big: 'A very deep bite is harder to correct with trays alone, so braces may be the better choice.' },
      open: { name: 'Open bite', hint: 'The front teeth do not meet when you bite.', of: 'An open bite', t: ['9 to 12 months', '12 to 18 months', '18 to 24 months'], how: 'The trays close the space between the top and bottom teeth. We also look for causes, such as a tongue or thumb habit.', big: 'A large open bite can come from the jaw as well as the teeth. We would check that before choosing a treatment.' },
      under: { name: 'Bottom teeth in front', hint: 'Side view. The bottom teeth close ahead of the top.', of: 'Bottom teeth that close in front', t: ['12 to 18 months', '18 to 24 months', '24 months or more'], how: 'If the teeth are the cause, trays can often correct it. If the jaw is the cause, it needs a different plan.', big: 'This often involves the jaw, not only the teeth. An examination and X-ray come first.' }
    };
    const L = ['A little', 'Clearly', 'A lot'], ages = ['An adult', 'A teenager', 'A child under 12'], nows = ['Bleeding or swollen gums', 'A painful or loose tooth', 'None of these'];
    const c = T[s.type], step = s.step, result = step === 5, sure = !!c;
    let time = '', rows = [], summary = '', msg = '';
    if (result && !sure) {
      time = 'Let us take a look';
      summary = 'Many people find it hard to tell.';
      rows = [{ a: 'What to do', b: 'Send us a clear photo of your smile on WhatsApp, or come in. We will tell you what we see and what your options are.' }];
      msg = 'Hello, I tried the teeth check on your website but I am not sure which one is mine. Can you help? I am coming from: ';
    } else if (result) {
      const child = s.age === 2, bigCase = s.lvl === 2;
      summary = c.of + ', ' + ['a little', 'clearly visible', 'a lot'][s.lvl] + '. For ' + ages[s.age].toLowerCase() + '.';
      time = child ? 'An early check first' : c.t[s.lvl];
      if (s.now === 1) rows.push({ a: 'First, the painful or loose tooth', b: 'Please have it seen soon, before any straightening. You can call us on 70127 61098.' });
      if (s.now === 0) rows.push({ a: 'First, your gums', b: 'Bleeding or swollen gums need treating before teeth are moved, so allow some extra time.' });
      if (child) rows.push({ a: 'Why there is no time yet', b: 'Adult teeth are still coming through at this age. A check shows whether to wait or to start early.' });
      else {
        rows.push({ a: 'Likely treatment', b: s.type === 'under' && s.lvl > 0 ? 'An examination first, then aligners or braces' : bigCase ? 'Clear aligners or braces, after an examination' : 'Clear aligners' });
        rows.push({ a: 'How it is corrected', b: bigCase ? c.big : c.how });
        rows.push({ a: 'What keeps it on time', b: s.age === 1 ? 'All the adult teeth being in, and wearing the trays 20 to 22 hours a day.' : 'Wearing the trays 20 to 22 hours a day and coming in for reviews.' });
      }
      msg = 'Hello, I used the teeth check on your website. Mine: ' + c.of.toLowerCase() + ' (' + L[s.lvl].toLowerCase() + '). For ' + ages[s.age].toLowerCase() + '. Right now: ' + nows[s.now].toLowerCase() + '. ' + (child ? '' : 'It showed ' + time + '. ') + 'Can I book a visit at your clinic? I am coming from: ';
    }
    const opts = step === 3 ? ages : nows;
    return {
      asking: !result, done: result, s1: step === 1, s2: step === 2, s3: step === 3 || step === 4, canBack: step > 1 && !result, hasPic: sure,
      question: ['', 'Which looks most like yours?', 'How much?', 'Who is it for?', 'Any of these right now?'][step] || '', count: step + ' of 4',
      types: Object.keys(T).map((k) => ({ name: T[k].name, hint: T[k].hint, alt: 'Drawing: ' + T[k].hint, teeth: this.teeth(k, 0.9), pick: () => this.setState({ type: k, step: 2 }) })),
      levels: sure ? L.map((name, i) => ({ name, teeth: this.teeth(s.type, amt[i]), pick: () => this.setState({ lvl: i, step: 3 }) })) : [],
      options: opts.map((name, i) => ({ name, pick: () => { if (step === 3) this.setState({ age: i, step: 4 }); else { this.setState({ now: i, step: 5, k: 1 }); this.run(); } } })),
      unsure: () => this.setState({ type: null, step: 5 }), back: () => this.setState({ step: step - 1 }),
      restart: () => { cancelAnimationFrame(this.raf); this.setState({ step: 1, type: null, lvl: null, age: null, now: null }); },
      replay: this.run, morph: result && sure ? this.teeth(s.type, amt[s.lvl] * s.k) : [], stage: s.k > 0.6 ? 'Now' : s.k > 0.02 ? 'Moving' : 'Straightened',
      time, rows, summary, wa: 'https://wa.me/917012761098?text=' + encodeURIComponent(msg), cta: sure ? 'Send my result on WhatsApp' : 'Ask us on WhatsApp'
    };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; color: #17231C; width: 100%; display: flex; flex-direction: column; gap: clamp(24px, 2.6vw, 36px)">
${v.asking ? html`
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 6px 24px"><h3 aria-live="polite" style="margin: 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 400; letter-spacing: -0.02em; line-height: 1.2">${v.question}</h3><span style="font-size: 16px; color: #4C5A51">${v.count}</span></div>
` : null}
${v.s1 ? html`
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(max(140px, 30%), 1fr)); gap: clamp(10px, 1.4vw, 20px)">${v.types.map((c) => html`<button type="button" class="ck" onClick=${c.pick} style="font: inherit; color: inherit; text-align: left; cursor: pointer; background: #EEF2EC; border: 1px solid transparent; border-radius: 3px; padding: clamp(12px, 1.6vw, 22px); display: flex; flex-direction: column; gap: 10px; min-width: 0"><svg viewBox="0 0 320 172" role="img" aria-label=${c.alt} style="display: block; width: 100%; " fill="#ffffff" stroke="#1E3B2E" stroke-width="2" stroke-linejoin="round">${c.teeth.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}</svg><span style="font-size: clamp(17px, 1.5vw, 20px); font-weight: 500; line-height: 1.3">${c.name}</span><span class="ckh" style="font-size: 16px; line-height: 1.45; color: #4C5A51">${c.hint}</span></button>`)}</div>
<button type="button" onClick=${v.unsure} style="font: inherit; font-size: 17px; font-weight: 500; color: #1E3B2E; background: none; border: 0; padding: 12px 0; cursor: pointer; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; align-self: flex-start">I am not sure</button>
` : null}
${v.s2 ? html`
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(max(200px, 30%), 1fr)); gap: clamp(10px, 1.4vw, 20px)">${v.levels.map((c) => html`<button type="button" class="ck" onClick=${c.pick} style="font: inherit; color: inherit; text-align: left; cursor: pointer; background: #EEF2EC; border: 1px solid transparent; border-radius: 3px; padding: clamp(12px, 1.6vw, 22px); display: flex; flex-direction: column; gap: 10px; min-width: 0"><svg viewBox="0 0 320 172" role="img" aria-label=${c.name} style="display: block; width: 100%; " fill="#ffffff" stroke="#1E3B2E" stroke-width="2" stroke-linejoin="round">${c.teeth.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}</svg><span style="font-size: 20px; font-weight: 500; line-height: 1.3">${c.name}</span></button>`)}</div>
` : null}
${v.s3 ? html`
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(max(200px, 30%), 1fr)); gap: clamp(10px, 1.4vw, 20px)">${v.options.map((c) => html`<button type="button" class="ck" onClick=${c.pick} style="font: inherit; color: inherit; text-align: left; cursor: pointer; background: #EEF2EC; border: 1px solid transparent; border-radius: 3px; padding: 24px clamp(18px, 2vw, 28px); font-size: 20px; font-weight: 500; line-height: 1.35; min-height: 88px">${c.name}</button>`)}</div>
` : null}
${v.canBack ? html`<button type="button" onClick=${v.back} style="font: inherit; font-size: 17px; font-weight: 500; color: #1E3B2E; background: none; border: 0; padding: 12px 0; cursor: pointer; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; align-self: flex-start">Back</button>` : null}
${v.done ? html`
<div style="display: flex; flex-wrap: wrap; gap: 32px clamp(32px, 5vw, 72px); align-items: stretch">
${v.hasPic ? html`<div style="flex: 1 1 380px; min-width: 0; box-sizing: border-box; background: #1E3B2E; color: #ffffff; padding: clamp(24px, 3vw, 44px); display: flex; flex-direction: column; justify-content: center; gap: 24px; border-top-left-radius: clamp(60px, 9vw, 120px)"><svg viewBox="0 0 320 172" role="img" aria-label="Drawing of the teeth moving from how they are now to a straight position" style="display: block; width: 100%; " fill="#ffffff" stroke="#1E3B2E" stroke-width="2" stroke-linejoin="round">${v.morph.map((t) => html`<path d=${t.d} transform=${t.tf}></path>`)}</svg><div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 17px"><span>${v.stage}</span><button type="button" onClick=${v.replay} style="font: inherit; font-size: 15px; font-weight: 500; color: #ffffff; background: none; border: 1px solid #7E9186; border-radius: 3px; min-width: 84px; height: 44px; cursor: pointer">Replay</button></div></div>` : null}
<div aria-live="polite" style="flex: 1.15 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<p style="margin: 0; font-size: 17px; line-height: 1.5; color: #4C5A51">${v.summary}</p>
<h3 style="margin: 0; font-size: clamp(38px, 4.4vw, 60px); font-weight: 400; letter-spacing: -0.035em; line-height: 1.05">${v.time}</h3>
<dl style="margin: 8px 0 0; border-bottom: 1px solid #C9D2CA">${v.rows.map((r) => html`<div style="border-top: 1px solid #C9D2CA; padding: 16px 0"><dt style="font-size: 18px; font-weight: 500; line-height: 1.4">${r.a}</dt><dd style="margin: 4px 0 0; font-size: 17px; line-height: 1.6; color: #4C5A51">${r.b}</dd></div>`)}</dl>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px 28px"><a href=${v.wa} target="_blank" rel="noopener" style="background: #1E3B2E; color: #ffffff; text-decoration: none; font-size: 17px; font-weight: 500; padding: 17px 28px; border-radius: 3px">${v.cta}</a><button type="button" onClick=${v.restart} style="font: inherit; font-size: 17px; font-weight: 500; color: #1E3B2E; background: none; border: 0; padding: 12px 0; cursor: pointer; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px">Start again</button></div>
<p style="margin: 0; font-size: 15px; line-height: 1.5; color: #4C5A51">This is a general guide, not a diagnosis. We confirm the time and the treatment after an examination.</p>
</div></div>
` : null}
</div>`;
  }
};
