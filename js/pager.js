/* Pager: shows one module and one step at a time instead of one long page.
   The page is written as ordinary sections. At start-up each section is cut into
   steps (Learn, Try it, Explore, Check, Go deeper), only one is visible, and a
   rail, a Back/Next bar, the arrow keys and the sidebar move between them. */
(function (MP) {
  'use strict';
  const { el, $, $$ } = MP;

  const POS_KEY = 'mpp.v1.louis.pos'; // own key: every primer on this domain shares one browser origin
  const START_ID = 'start';
  const LAST_SESSION_ID = 'wrap';
  const OWN_ENTRY_ID = 'cases';

  const modules = new Map(); // section id -> { section, title, kicker, steps: [element], labels: [string], chips, foot, bar }
  let order = [];            // modules in session order
  let current = { id: '', step: 0 };
  let pending = null;        // step requested by Back/Next across modules
  let live = null;

  /* ---------- cutting a section into steps ---------- */
  const isLab = (node) => node.dataset && node.dataset.lab !== undefined;
  const isHeading = (node) => node.matches('.sec-head, h3.sub, .sub-lead');

  /** Group the body of a section: a lab gets its own step, text between labs gets its own,
   *  and a heading never ends a step (it travels with what follows it). */
  function groupBody(nodes) {
    const groups = [];
    let group = null;
    nodes.forEach((node) => {
      const lab = isLab(node);
      const startsNew = !group || (!group.nodes.every(isHeading) && (lab !== group.lab || node.matches('h3.sub')));
      if (startsNew) { group = { nodes: [], lab: false }; groups.push(group); }
      group.nodes.push(node);
      if (lab) group.lab = true;
    });
    return groups;
  }

  function labelFor(id, isStop, index, group) {
    if (id === LAST_SESSION_ID) return ['Recap', 'Finish'][index] || 'More';
    if (!isStop) return index === 0 ? 'Overview' : 'Part ' + (index + 1);
    if (index === 0) return 'Learn';
    return group.lab ? 'Try it' : 'Explore';
  }

  function stepWrapper(label, nodes) {
    const wrap = el('div', { class: 'pg-step', hidden: true, tabindex: '-1', data: { label } });
    wrap.append(...nodes);
    return wrap;
  }

  function cutSection(section) {
    const kids = Array.from(section.children);
    const authored = kids.filter((kid) => kid.classList.contains('pg-step'));
    if (authored.length) {
      authored.forEach((wrap) => { wrap.hidden = true; wrap.tabIndex = -1; });
      return authored.map((wrap) => ({ node: wrap, label: wrap.dataset.label || 'Step' }));
    }
    const isStop = /^s\d+$/.test(section.id);
    const knowAt = kids.findIndex((kid) => kid.classList.contains('know'));
    const body = knowAt < 0 ? kids : kids.slice(0, knowAt);
    const tail = knowAt < 0 ? [] : kids.slice(knowAt);
    const steps = groupBody(body).map((group, index) => ({ label: labelFor(section.id, isStop, index, group), nodes: group.nodes }));
    const check = tail.filter((kid) => !kid.matches('details.deeper'));
    const deeper = tail.filter((kid) => kid.matches('details.deeper'));
    if (check.length) steps.push({ label: 'Check', nodes: check });
    if (deeper.length) steps.push({ label: 'Go deeper', nodes: deeper });
    return steps.map((step) => ({ node: stepWrapper(step.label, step.nodes), label: step.label }));
  }

  /* ---------- building each module's rail and bar ---------- */
  function buildModule(section) {
    const stops = (MP.data.stops || []).find((stop) => stop.id === section.id);
    const defs = cutSection(section);
    const title = section.dataset.title || '';
    const kicker = /^s\d+$/.test(section.id) && stops ? 'Stop ' + parseInt(stops.n, 10) : section.id === START_ID ? 'Welcome' : section.id === LAST_SESSION_ID ? 'Finish' : '';
    const mod = { section, title, kicker, steps: defs.map((d) => d.node), labels: defs.map((d) => d.label), seen: new Set() };

    section.append(...mod.steps);
    if (mod.steps.length > 1) {
      mod.chips = mod.labels.map((label, index) => el('button', {
        type: 'button', class: 'pg-chip', onclick: () => show(section.id, index, { user: true })
      }, el('i', { text: String(index + 1) }), label));
      mod.bar = el('i');
      const rail = el('nav', { class: 'pg-rail', 'aria-label': 'Steps in ' + title },
        el('p', { class: 'pg-where' }, kicker ? el('span', { text: kicker }) : null, el('strong', { text: title })),
        el('div', { class: 'pg-chips' }, ...mod.chips),
        el('span', { class: 'pg-track', 'aria-hidden': 'true' }, mod.bar));
      mod.back = el('button', { type: 'button', class: 'btn btn--ghost', onclick: () => step(-1) });
      mod.next = el('button', { type: 'button', class: 'btn btn--primary', onclick: () => step(1) });
      mod.count = el('span', { class: 'pg-count' });
      const foot = el('div', { class: 'pg-foot' }, mod.back, mod.count, mod.next);
      section.prepend(rail);
      section.append(foot);
    }
    modules.set(section.id, mod);
  }

  /* ---------- showing one module and one step ---------- */
  function nextTitle(id) {
    const i = order.indexOf(id);
    return i >= 0 && i < order.length - 1 ? modules.get(order[i + 1]).title : '';
  }

  function paintBar(mod, index) {
    mod.chips.forEach((chip, i) => {
      chip.classList.toggle('is-seen', i !== index && mod.seen.has(i));
      if (i === index) chip.setAttribute('aria-current', 'step'); else chip.removeAttribute('aria-current');
    });
    mod.bar.style.width = ((index + 1) / mod.steps.length * 100) + '%';
    const first = current.id === order[0] && index === 0;
    const last = index === mod.steps.length - 1;
    mod.back.disabled = first;
    mod.back.textContent = '← Back';
    let nextText = 'Next: ' + mod.labels[index + 1] + ' →';
    if (last) nextText = nextTitle(mod.section.id) ? 'Next: ' + nextTitle(mod.section.id) + ' →' : 'Explore on your own →';
    mod.next.textContent = nextText;
    mod.count.textContent = (index + 1) + ' of ' + mod.steps.length + ' · ' + mod.labels[index];
  }

  function paintSession() {
    const bar = $('#scrollBar');
    if (!bar) return;
    const i = order.indexOf(current.id);
    const mod = modules.get(current.id);
    const pct = i < 0 || !mod ? 0 : ((i + (current.step + 1) / mod.steps.length) / order.length) * 100;
    bar.style.width = pct.toFixed(1) + '%';
  }

  function remember() {
    try { localStorage.setItem(POS_KEY, JSON.stringify({ id: current.id, step: current.step })); } catch (err) { /* no storage: nothing is remembered */ }
  }

  function show(id, stepIndex, options) {
    const opts = options || {};
    const mod = modules.get(id);
    if (!mod) return;
    const index = MP.clamp(Number.isFinite(stepIndex) ? stepIndex : 0, 0, mod.steps.length - 1);
    const moved = current.id !== id;
    modules.forEach((m, key) => { m.section.hidden = key !== id; });
    const band = $('#own'); // the "On your own" intro only belongs above the optional modules
    if (band) band.hidden = order.includes(id);
    mod.steps.forEach((wrap, i) => { wrap.hidden = i !== index; });
    mod.seen.add(index);
    current = { id, step: index };
    $$('.reveal', mod.steps[index]).forEach((node) => node.classList.add('in')); // never leave content waiting on a scroll event

    if (mod.chips) paintBar(mod, index);
    $$('.nav-item').forEach((item) => {
      const on = item.dataset.nav === id;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
    });
    const crumb = $('#crumb');
    if (crumb) crumb.textContent = mod.title;
    if (moved) MP.emit('section', id);
    paintSession();
    remember();
    if (MP.tutor) MP.tutor.render(mod.section, id, index, mod.labels[index]);

    if (opts.target) opts.target.scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (opts.user && !opts.target) mod.steps[index].focus({ preventScroll: true });
    if (live && (opts.user || moved)) live.textContent = mod.title + ', step ' + (index + 1) + ' of ' + mod.steps.length + ': ' + mod.labels[index];
  }

  /* ---------- moving ---------- */
  function navigate(id, stepIndex) {
    pending = { id, step: stepIndex || 0 };
    const hash = '#' + id;
    if (window.location.hash !== hash) window.location.hash = hash;
    else route(false);
  }

  function step(direction) {
    const mod = modules.get(current.id);
    if (!mod) return;
    const target = current.step + direction;
    if (target >= 0 && target < mod.steps.length) { show(current.id, target, { user: true }); return; }
    const i = order.indexOf(current.id);
    if (direction > 0) {
      if (i >= 0 && i < order.length - 1) navigate(order[i + 1], 0);
      else if (current.id === LAST_SESSION_ID) navigate(OWN_ENTRY_ID, 0);
    } else if (i > 0) {
      navigate(order[i - 1], modules.get(order[i - 1]).steps.length - 1);
    }
  }

  /** Open whatever the address points at: its module, the step that holds it, and any drawer around it. */
  function route(first) {
    let id = '';
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (err) { id = ''; }
    const target = id ? document.getElementById(id) : null;
    const section = target ? target.closest('section.section') : null;
    if (!target || !section || !modules.has(section.id)) {
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      else show(START_ID, 0);
      pending = null;
      return;
    }
    const mod = modules.get(section.id);
    let index = 0;
    if (target === section) index = pending && pending.id === section.id ? pending.step : 0;
    else index = Math.max(0, mod.steps.findIndex((wrap) => wrap.contains(target)));
    pending = null;
    for (let node = target.parentElement; node && node !== section; node = node.parentElement) {
      if (node.tagName === 'DETAILS') node.open = true;
    }
    show(section.id, index, { user: !first, target: target === section || target.classList.contains('pg-step') ? null : target });
  }

  function goTo(hash) {
    if (window.location.hash !== hash) window.location.hash = hash;
    else route(false);
  }

  /* ---------- resume offer on the welcome step ---------- */
  function offerResume() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); } catch (err) { saved = null; }
    const mod = saved && modules.get(saved.id);
    const actions = $('.hero-actions');
    if (!mod || saved.id === START_ID || !actions) return;
    const where = (mod.kicker ? mod.kicker + ' · ' : '') + mod.title;
    const button = el('button', { type: 'button', class: 'btn btn--primary', onclick: () => navigate(saved.id, saved.step) }, 'Continue · ' + where);
    $$('.btn--primary', actions).forEach((btn) => { btn.classList.remove('btn--primary'); btn.classList.add('btn--ghost'); });
    actions.prepend(button);
  }

  /* ---------- keyboard and links ---------- */
  function onKey(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = event.target;
    if (target && (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable || target.closest('dialog[open]'))) return;
    const mod = modules.get(current.id);
    if (!mod || mod.steps.length < 2) return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }

  function onClick(event) {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    let id = '';
    try { id = decodeURIComponent(hash.slice(1)); } catch (err) { return; }
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    goTo(hash);
  }

  MP.initPager = function () {
    const sections = $$('main .section');
    sections.forEach(buildModule);
    order = (MP.data.stops || []).map((stop) => stop.id).filter((id) => modules.has(id)); // the plan already lists start and wrap-up
    live = el('p', { class: 'pg-live', role: 'status', 'aria-live': 'polite' });
    document.body.append(live);

    MP.pager = { goTo, show, step };
    window.addEventListener('hashchange', () => route(false));
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    offerResume();
    if (window.location.hash.length > 1) route(true);
    else show(START_ID, 0);
  };
})(window.MP);
