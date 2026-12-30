/* Leave planner for patients living abroad */
Site.components.Leave = class Leave extends Site.Component {
  constructor(props) { super(props); this.state = { i: 1, date: '' }; }
  renderVals() {
    const T = ['Up to 2 weeks', '3 to 4 weeks', 'More than a month'], i = this.state.i;
    const before = { a: 'Before you come', b: 'Send photos of your teeth, any X-rays and your dates.' };
    const after = { a: 'Back at work', b: 'Change trays on schedule and send us photos for each review.' };
    const next = { a: 'Next leave', b: 'We check your teeth in person and adjust the plan if needed.' };
    const P = [
      { head: 'Use this leave to get ready', rows: [before, { a: 'This leave', b: 'Examination, scan or moulds, and any fillings or gum care first.' }, { a: 'Your trays', b: 'They are made after you approve the plan, so they may not be ready before you fly.' }, { a: 'Next leave', b: 'We fit the trays and you begin.' }] },
      { head: 'You may be able to start', rows: [before, { a: 'First days', b: 'Examination, scan or moulds, and your plan to approve.' }, { a: 'Before you fly back', b: 'If your trays arrive in time, we fit them and show you how to use them.' }, after, next] },
      { head: 'The easiest leave to start in', rows: [before, { a: 'First days', b: 'Examination, scan or moulds, and your plan to approve.' }, { a: 'Middle weeks', b: 'We fit the trays, then see you once more before you fly.' }, after, next] } ][i];
    const d = this.state.date ? new Date(this.state.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const msg = 'Hello, I live abroad and would like clear aligners during my leave. I land on: ' + d + (d ? '. ' : ' \n') + 'My leave: ' + T[i].toLowerCase() + '. I live in: ';
    return { opts: T.map((t, n) => ({ t, on: n === i, pick: () => this.setState({ i: n }) })), date: this.state.date, setDate: (e) => this.setState({ date: e.target.value }), head: P.head, rows: P.rows, wa: 'https://wa.me/917012761098?text=' + encodeURIComponent(msg) };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<div style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; color: #17231C; display: flex; flex-wrap: wrap; gap: 40px 72px; align-items: flex-start">
<div style="flex: 1 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 28px">
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; display: flex; flex-direction: column; gap: 10px"><legend style="padding: 0; margin-bottom: 14px; font-size: 20px; font-weight: 500">How long is your leave?</legend>
${v.opts.map((o) => html`<button type="button" class="lv" aria-pressed=${o.on} onClick=${o.pick} style="font: inherit; font-size: 18px; font-weight: 500; text-align: left; min-height: 60px; padding: 14px 20px; border: 1px solid #4C5A51; border-radius: 3px; cursor: pointer">${o.t}</button>`)}</fieldset>
<div style="display: flex; flex-direction: column; gap: 4px"><label for="lv-date" style="font-size: 15px; font-weight: 500; color: #4C5A51">When do you land? (optional)</label><input id="lv-date" type="date" value=${v.date} onInput=${v.setDate} style="font: inherit; font-size: 18px; height: 52px; box-sizing: border-box; width: 100%; padding: 0; border: 0; border-bottom: 1px solid #4C5A51; border-radius: 0; background: transparent; color: #17231C" /></div>
</div>
<div aria-live="polite" style="flex: 1.5 1 420px; min-width: 0; box-sizing: border-box; background: #1E3B2E; color: #ffffff; padding: clamp(28px, 4vw, 52px); border-top-left-radius: clamp(60px, 8vw, 100px); display: flex; flex-direction: column; gap: 26px">
<p style="margin: 0; font-size: clamp(26px, 2.6vw, 34px); line-height: 1.2; letter-spacing: -0.025em">${v.head}</p>
<ol style="margin: 0; padding: 0; list-style: none; border-bottom: 1px solid #4B6658">${v.rows.map((x) => html`<li style="border-top: 1px solid #4B6658; padding: 16px 0; display: flex; flex-wrap: wrap; gap: 2px 24px; font-size: 17px; line-height: 1.55"><span style="flex: 1 1 150px; font-weight: 500">${x.a}</span><span style="flex: 2 1 240px; color: #CFDACF">${x.b}</span></li>`)}</ol>
<a href=${v.wa} target="_blank" rel="noopener" style="align-self: flex-start; background: #ffffff; color: #1E3B2E; text-decoration: none; font-size: 17px; font-weight: 500; padding: 17px 28px; border-radius: 3px">Send my dates on WhatsApp</a>
<p style="margin: 0; font-size: 15px; line-height: 1.5; color: #CFDACF">This is a guide. We confirm what is possible after we see your photos, and again when we examine you.</p>
</div></div>`;
  }
};
