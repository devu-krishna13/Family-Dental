/* Enquiry form that opens WhatsApp with the message filled in (data-topic) */
Site.components.Enquire = class Enquire extends Site.Component {
  constructor(props) { super(props); this.state = { topic: null, name: '', town: '', note: '' }; }
  renderVals() {
    const s = this.state, topic = s.topic ?? this.props.topic ?? 'Clear aligners';
    const msg = 'Hello, I would like to book a visit. Treatment: ' + topic + '.' + (s.name ? ' Name: ' + s.name + '.' : '') + (s.town ? ' Coming from: ' + s.town + '.' : '') + (s.note ? ' ' + s.note : '') + (s.town ? '' : ' I am coming from: ');
    return { topics: ['Clear aligners', 'Implants', 'Veneers', 'Tooth pain', 'Visiting Kerala', 'Something else'], topic, name: s.name, town: s.town, note: s.note, setTown: (e) => this.setState({ town: e.target.value }),
      setTopic: (e) => this.setState({ topic: e.target.value }), setName: (e) => this.setState({ name: e.target.value }), setNote: (e) => this.setState({ note: e.target.value }),
      wa: 'https://wa.me/917012761098?text=' + encodeURIComponent(msg) };
  }

  render() {
    const html = Site.html, v = this.renderVals();
    return html`
<section style="font-family: 'Albert Sans', 'Anek Malayalam', sans-serif; background: #EEF2EC; color: #17231C; box-sizing: border-box; padding: clamp(48px, 8vw, 120px) clamp(22px, 5vw, 72px)">
<div style="max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 36px 96px">
<div style="flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 24px">
<h2 style="margin: 0; font-size: clamp(30px, 3.3vw, 44px); line-height: 1.14; font-weight: 400; letter-spacing: -0.025em; text-wrap: balance">Book a visit</h2>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: #4C5A51; max-width: 40ch">Tell us what you need and we will reply on WhatsApp with an appointment time, in English or Malayalam.</p>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: #4C5A51">Prefer to call? <a href="tel:+917012761098" style="color: #1E3B2E; font-weight: 500; text-underline-offset: 5px; text-decoration-thickness: 1px">70127 61098</a></p>
</div>
<form style="flex: 1.5 1 460px; min-width: 0; display: flex; flex-direction: column; gap: clamp(24px, 3vw, 32px)">
<div style="display: flex; flex-wrap: wrap; gap: 32px clamp(20px, 3vw, 40px)">
<div style="flex: 1 1 130px; min-width: 0; display: flex; flex-direction: column; gap: 2px"><label for="enq-name" style="font-size: 15px; font-weight: 500; color: #4C5A51">Name</label><input id="enq-name" type="text" autocomplete="name" value=${v.name} onInput=${v.setName} style="font: inherit; font-size: 18px; height: 52px; box-sizing: border-box; width: 100%; padding: 0; border: 0; border-bottom: 1px solid #4C5A51; border-radius: 0; background: transparent; color: #17231C" /></div>
<div style="flex: 1 1 130px; min-width: 0; display: flex; flex-direction: column; gap: 2px"><label for="enq-town" style="font-size: 15px; font-weight: 500; color: #4C5A51">Your town or country</label><input id="enq-town" type="text" autocomplete="address-level2" value=${v.town} onInput=${v.setTown} style="font: inherit; font-size: 18px; height: 52px; box-sizing: border-box; width: 100%; padding: 0; border: 0; border-bottom: 1px solid #4C5A51; border-radius: 0; background: transparent; color: #17231C" /></div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 24px 40px">
<div style="flex: 1 1 200px; min-width: 0; display: flex; flex-direction: column; gap: 2px"><label for="enq-topic" style="font-size: 15px; font-weight: 500; color: #4C5A51">Treatment</label><select id="enq-topic" value=${v.topic} onInput=${v.setTopic} style="font: inherit; font-size: 18px; height: 52px; box-sizing: border-box; width: 100%; padding: 0; border: 0; border-bottom: 1px solid #4C5A51; border-radius: 0; background: transparent; color: #17231C">${v.topics.map((t) => html`<option value=${t}>${t}</option>`)}</select></div>
<div style="flex: 1.4 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 2px"><label for="enq-note" style="font-size: 15px; font-weight: 500; color: #4C5A51">Message (optional)</label><input id="enq-note" type="text" value=${v.note} onInput=${v.setNote} style="font: inherit; font-size: 18px; height: 52px; box-sizing: border-box; width: 100%; padding: 0; border: 0; border-bottom: 1px solid #4C5A51; border-radius: 0; background: transparent; color: #17231C" /></div>
</div>
<a href=${v.wa} target="_blank" rel="noopener" style="align-self: flex-start; background: #1E3B2E; color: #ffffff; text-decoration: none; font-size: 17px; font-weight: 500; padding: 17px 28px; border-radius: 3px">Continue on WhatsApp</a>
</form>
</div>
</section>`;
  }
};
