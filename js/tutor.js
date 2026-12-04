/* Tutor: a scripted teacher at the learner's shoulder. For every step it says what the step is for,
   lists what to do with the real controls, asks a think-first question with a model answer, and
   bridges to what comes next. The words live in js/data/tutor.js; this file only draws them.
   It is a script, not a live chat: nothing is sent anywhere. */
(function (MP) {
  'use strict';
  const { el, $ } = MP;

  const PREF_KEY = 'mpp.v1.louis.tutor'; // own key: every primer on this domain shares one browser origin
  const speech = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null;

  let enabled = true;
  try { enabled = localStorage.getItem(PREF_KEY) !== 'off'; } catch (err) { enabled = true; }
  const cards = new Map(); // section id -> { root, parts }
  let speakingFor = null;

  const firstName = () => MP.store.learner() || (MP.store.learners && MP.store.learners[0]) || '';
  const personalise = (text) => String(text).replace(/\{name\}/g, firstName());
  const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');

  function stopSpeaking() {
    if (speech) speech.cancel();
    speakingFor = null;
    cards.forEach((card) => { if (card.listen) { card.listen.textContent = 'Read aloud'; card.listen.setAttribute('aria-pressed', 'false'); } });
  }

  function glyph() {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9M9.5 6.5h5M9.5 17.5h5"/></svg>';
  }

  function build(section) {
    const parts = {};
    parts.av = el('span', { class: 'tutor-av', html: glyph() });
    parts.label = el('small');
    parts.listen = el('button', { type: 'button', class: 'tutor-tool', 'aria-pressed': 'false', text: 'Read aloud' });
    parts.hide = el('button', { type: 'button', class: 'tutor-tool', text: 'Hide' });
    parts.say = el('p', { class: 'tutor-say' });
    parts.doToggle = el('button', { type: 'button', class: 'tutor-act', 'aria-expanded': 'true' }, 'What to do');
    parts.askToggle = el('button', { type: 'button', class: 'tutor-act', 'aria-expanded': 'false' }, 'Think first');
    parts.acts = el('div', { class: 'tutor-acts' }, parts.doToggle, parts.askToggle);
    parts.doBox = el('ol', { class: 'tutor-do' });
    parts.q = el('p', { class: 'tutor-q' });
    parts.reveal = el('button', { type: 'button', class: 'btn btn--ghost btn--sm', text: 'Show the model answer' });
    parts.a = el('p', { class: 'tutor-a', hidden: true });
    parts.askBox = el('div', { class: 'tutor-ask', hidden: true }, parts.q, parts.reveal, parts.a);
    parts.next = el('p', { class: 'tutor-next' });
    parts.body = el('div', { class: 'tutor-body' }, parts.say, parts.acts, parts.doBox, parts.askBox, parts.next);
    const head = el('header', { class: 'tutor-head' }, parts.av,
      el('div', { class: 'tutor-who' }, el('strong', { text: 'Your tutor' }), parts.label),
      el('div', { class: 'tutor-tools' }, speech ? parts.listen : null, parts.hide));
    const root = el('aside', { class: 'tutor', 'aria-label': 'Your tutor' }, head, parts.body);
    const show = el('button', { type: 'button', class: 'tutor-show', hidden: true }, el('span', { html: glyph() }), 'Show tutor');
    const wrap = el('div', { class: 'tutor-wrap' }, root, show);

    const toggle = (button, box) => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      box.hidden = !open;
    };
    parts.doToggle.addEventListener('click', () => toggle(parts.doToggle, parts.doBox));
    parts.askToggle.addEventListener('click', () => toggle(parts.askToggle, parts.askBox));
    parts.reveal.addEventListener('click', () => { parts.a.hidden = false; parts.reveal.hidden = true; });
    parts.hide.addEventListener('click', () => setEnabled(false));
    show.addEventListener('click', () => setEnabled(true));
    parts.listen.addEventListener('click', () => {
      if (speakingFor) { stopSpeaking(); return; }
      const card = cards.get(section.id);
      if (!card || !card.spoken) return;
      const utterance = new SpeechSynthesisUtterance(card.spoken);
      utterance.lang = 'en-US';
      utterance.rate = 0.96;
      utterance.onend = utterance.onerror = () => { if (speakingFor === section.id) stopSpeaking(); };
      speakingFor = section.id;
      parts.listen.textContent = 'Stop';
      parts.listen.setAttribute('aria-pressed', 'true');
      speech.speak(utterance);
    });

    const rail = section.querySelector('.pg-rail');
    if (rail) rail.after(wrap); else section.prepend(wrap);
    const card = { wrap, root, show, parts, listen: parts.listen, spoken: '' };
    cards.set(section.id, card);
    return card;
  }

  function setEnabled(on) {
    enabled = on;
    try { localStorage.setItem(PREF_KEY, on ? 'on' : 'off'); } catch (err) { /* the choice lasts for this visit */ }
    if (!on) stopSpeaking();
    cards.forEach((card) => {
      const has = card.has;
      card.root.hidden = !on || !has;
      card.show.hidden = on || !has;
    });
  }

  /** Draw the tutor for one step. Called by the pager whenever a step is shown. */
  function render(section, id, index, label) {
    stopSpeaking();
    const entry = MP.data.tutor && MP.data.tutor[id + ':' + index];
    const card = cards.get(section.id) || build(section);
    card.has = Boolean(entry);
    if (!entry) { card.root.hidden = true; card.show.hidden = true; return; }
    const p = card.parts;
    p.label.textContent = label || '';
    p.say.innerHTML = personalise(entry.say);
    const actions = Array.isArray(entry.do) ? entry.do : [];
    p.doBox.replaceChildren(...actions.map((item) => el('li', { html: personalise(item) })));
    p.doToggle.hidden = !actions.length;
    p.doToggle.setAttribute('aria-expanded', 'true');
    p.doBox.hidden = !actions.length;
    const ask = entry.ask;
    p.askToggle.hidden = !ask;
    p.askToggle.setAttribute('aria-expanded', 'false');
    p.askBox.hidden = true;
    if (ask) {
      p.q.innerHTML = personalise(ask.q);
      p.a.innerHTML = personalise(ask.a);
      p.a.hidden = true;
      p.reveal.hidden = false;
    }
    p.acts.hidden = !actions.length && !ask;
    p.next.hidden = !entry.next;
    p.next.innerHTML = entry.next ? '<span>Next</span> ' + personalise(entry.next) : '';
    card.spoken = plain(personalise([entry.say].concat(actions.length ? ['Here is what to do.'].concat(actions) : []).join(' ')));
    card.root.hidden = !enabled;
    card.show.hidden = enabled;
  }

  window.addEventListener('pagehide', stopSpeaking);
  MP.tutor = { render, setEnabled, stopSpeaking, isOn: () => enabled };
})(window.MP);
