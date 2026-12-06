// PQC Wonderland: the Weaknesses section. A sortable, filterable index of every published attack or weakness in the notes
// (weaknesses-data.js, generated from the attack index CSV), each with a plain-English account and a realism check that turns
// "2^182 steps" into time on a machine you pick, in years, in ages of the universe, or in words. Loaded the first time the
// section opens. A catalogue of the public record, not guidance to anyone.
import { DATA } from './weaknesses-data.js';

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L10 = Math.log10(2), YEAR_S = 31557600, AGE_Y = 13.8e9;
const L_YEAR = Math.log10(YEAR_S), L_AGE = Math.log10(AGE_Y * YEAR_S);   // log10 seconds in a year, in the age of the universe
const WORLD_BYTES = 23, EARTH_ATOMS = 50, UNIVERSE_ATOMS = 80;           // log10: all data stored on Earth (rough), atoms in Earth, in the observable universe

export const TIERS = {   // in the order a reader should worry about them
  small:      ['Works at small sizes', 'Practical today, but only at small sizes or on toy parameters.'],
  misuse:     ['Practical if misused', 'Works today against a careless use; the primitive itself is fine.'],
  quantum:    ['Needs a future quantum computer', 'Not possible today; falls to a large error-corrected quantum computer that does not yet exist.'],
  asymptotic: ['Only in the long run', 'A result about how cost grows for very large sizes; it does not reach the sizes actually used.'],
  galactic:   ['Galactic', 'A real algorithm, but its cost at real sizes is beyond anything that could ever be built.'],
  unverified: ['Unverified claim', 'Posted but not accepted by experts. Do not treat as a result.'],
  gap:        ['Proof gap, not a break', 'No attack: the security proof is weaker than hoped.'],
  infeasible: ['Out of reach', 'The best known attack, and far beyond any machine at the standard sizes.'],
  fixed:      ['Fixed', 'A real weakness that the standard has already repaired.'],
  withdrawn:  ['Withdrawn or refuted', 'The claim was retracted or shown to be wrong.'],
  na:         ['Does not apply', 'Looks like it might apply, but does not, for a stated reason.'],
};
const TIER_KEYS = Object.keys(TIERS), TIER_RANK = Object.fromEntries(TIER_KEYS.map((k, i) => [k, i]));
const INR = { yes: 'Yes', partial: 'Partly', no: 'No', na: 'n/a', fixed: 'Fixed', claimed: 'Claimed', considered: 'Considered' };
const AIL = { yes: 'Yes', partial: 'Partly', no: 'No', unknown: 'Not stated', '': '–' };
const CLASSICAL = [['10 gigaops/s: one laptop', 10], ['1 exaflop (10^18/s): a top supercomputer', 18], ['10^24/s: a million of those, at once', 24]];
const QUANTUM = [['1,000 logical steps/s', 3], ['1 million logical steps/s', 6], ['1 billion logical steps/s', 9]];
const PREFS_KEY = 'pqc-wk-prefs';

// ----- the arithmetic: everything in log10 so 2^1000 does not overflow -----
const l10s = (bits, speed) => bits * L10 - speed;   // log10 seconds for 2^bits steps at 10^speed steps per second
const pow10 = k => `10^${Math.round(k * 10) / 10}`.replace(/\.0$/, '');
function fmtNum(x){ return x >= 100 ? Math.round(x).toLocaleString('en-US') : x >= 10 ? x.toFixed(0) : x.toFixed(1).replace(/\.0$/, ''); }

export function fmtTime(l, mode){   // l = log10 seconds
  const y = l - L_YEAR, a = l - L_AGE;
  if (mode === 'universe') return a >= 6 ? `${pow10(a)} universe ages` : a >= 0 ? `${fmtNum(Math.pow(10, a))} universe age${Math.pow(10, a) >= 1.5 ? 's' : ''}` : a > -30 ? `${pow10(a)} of a universe age` : `${pow10(a)} universe ages`;
  if (mode === 'years') return y >= 6 ? `${pow10(y)} years` : y >= 0 ? `${fmtNum(Math.pow(10, y))} years` : fmtTime(l, 'plain');
  const s = Math.pow(10, Math.min(l, 300));   // plain words
  if (l < -3) return 'a blink: far under a second';
  if (s < 1) return 'under a second';
  if (s < 60) return `${fmtNum(s)} seconds`;
  if (s < 3600) return `${fmtNum(s / 60)} minutes`;
  if (s < 86400) return `${fmtNum(s / 3600)} hours`;
  if (s < 86400 * 365) return `${fmtNum(s / 86400)} days`;
  if (y < 3) return `${fmtNum(Math.pow(10, y))} years`;
  if (y < 6) return `${fmtNum(Math.pow(10, y - 3))} thousand years`;
  if (y < 9) return `${fmtNum(Math.pow(10, y - 6))} million years`;
  if (a < 0) return `${fmtNum(Math.pow(10, y - 9))} billion years`;
  if (a < 3) return `${fmtNum(Math.pow(10, a))} times the age of the universe`;
  return `${pow10(a)} times the age of the universe`;
}
function fmtMemBits(bitsLog2){   // memory of 2^bits bits in terms nobody has to take on trust
  const lb = bitsLog2 * L10, lBytes = lb - Math.log10(8), r = lBytes - WORLD_BYTES;
  const ref = lb >= UNIVERSE_ATOMS ? 'more bits than there are atoms in the observable universe (about 10^80)'
    : lb >= EARTH_ATOMS ? 'more bits than there are atoms in the whole Earth (about 10^50)'
    : r >= 1 ? `about ${pow10(r)} times all the data stored on Earth today (very roughly 10^23 bytes)`
    : r >= 0 ? 'about as much as all the data stored on Earth today (very roughly 10^23 bytes)'
    : r >= -2 ? `about ${fmtNum(Math.pow(10, r) * 100)}% of all the data stored on Earth today (very roughly 10^23 bytes)`
    : 'a small slice of the data stored on Earth today (very roughly 10^23 bytes)';
  return { ref, bytes: `2^${bitsLog2} bits ≈ ${pow10(Math.round(lBytes * 10) / 10)} bytes` };
}

// ----- state: what the visitor chose -----
const S = { speed: 18, qspeed: 6, units: 'plain', group: '', tier: '', q: '', inrange: false, ai: false, key: 'id', dir: 1, open: new Set(), dkey: 'y1', ddir: -1 };
try { Object.assign(S, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}')); S.open = new Set(); } catch (e) {}
const save = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify({ speed: S.speed, qspeed: S.qspeed, units: S.units })); } catch (e) {} };

const A = DATA.attacks, D = DATA.devices;
const minOf = (a, f) => { const v = a.params.map(f).filter(x => x != null); return v.length ? Math.min(...v) : null; };
for (const a of A){ a.clMin = minOf(a, p => p.cl); a.quMin = minOf(a, p => p.qu); a.text = [a.id, a.group, a.scheme, a.family, a.attack, a.exploits, a.what, a.needs, a.real, a.status, a.source, a.note, a.params.map(p => p.p).join(' ')].join(' ').toLowerCase(); }
for (const d of D) d.text = [d.name, d.schemes, d.access, d.fix, d.what, d.source].join(' ').toLowerCase();

// ----- rendering -----
const yearText = a => a.y0 == null ? '–' : a.y0 === a.y1 ? String(a.y0) : `${a.y0}–${a.y1}`;
const cell = v => v == null ? '<span class="wk-dim">–</span>' : `2<sup>${fmtNum(v)}</sup>`;
const tierChip = t => `<span class="wk-chip wk-t-${t}" title="${esc(TIERS[t][1])}">${esc(TIERS[t][0])}</span>`;

function bar(bits, speed){   // where this cost sits on a 0..300 ruler, with the universe's age marked for this machine
  if (bits == null) return '';
  const mark = (L_AGE + speed) / L10;   // 2^mark steps = one universe age on this machine
  return `<span class="wk-bar" aria-hidden="true"><i style="width:${Math.min(100, bits / 3)}%"></i><b style="left:${Math.min(100, mark / 3)}%" title="one age of the universe on this machine"></b></span>`;
}
function timeLine(bits, speed, label){
  const l = l10s(bits, speed);
  return `<div class="wk-time"><b>${esc(fmtTime(l, S.units))}</b><small>${esc(label)}; ≈ ${pow10(Math.round(bits * L10 * 10) / 10)} steps</small></div>`;
}
function paramRow(a, p){
  const cl = p.cl, qu = p.qu;
  let c = '<span class="wk-dim">–</span>';
  if (cl != null){ c = `<div class="wk-cost">2<sup>${fmtNum(cl)}</sup>${p.cl0 != null ? ` <small>(was 2<sup>${fmtNum(p.cl0)}</sup>)</small>` : ''}</div>${bar(cl, S.speed)}${timeLine(cl, S.speed, 'classical, your machine')}`; }
  else if (p.ct && p.ct !== '-') c = `<span class="wk-note">${esc(p.ct)}</span>`;
  let q = '<span class="wk-dim">–</span>';
  if (qu != null) q = `<div class="wk-cost">2<sup>${fmtNum(qu)}</sup></div>${bar(qu, S.qspeed)}${timeLine(qu, S.qspeed, 'quantum, your machine')}`;
  else if (p.qb) q = `<div class="wk-cost">${p.qb.toLocaleString('en-US')} logical qubits</div><span class="wk-note">${esc(p.qt)}</span>`;
  else if (p.qt && p.qt !== '-') q = `<span class="wk-note">${esc(p.qt)}</span>`;
  let m = '<span class="wk-dim">–</span>';
  if (p.mem != null){ const f = fmtMemBits(p.mem); m = `<div class="wk-cost">2<sup>${fmtNum(p.mem)}</sup> bits</div><small>${esc(f.ref)}</small>`; }
  else if (p.mt && p.mt !== '-') m = `<span class="wk-note">${esc(p.mt)}</span>`;
  if (p.qmemx != null){ const f = fmtMemBits(p.qmemx); m += `<div class="wk-qram"><b>Quantum RAM:</b> about 2<sup>${fmtNum(p.qmemx)}</sup> cells (n/3, derived from the notes): ${esc(f.ref.replace('bits', 'cells'))}</div>`; }
  else if (p.qram && p.mem != null){ m += `<div class="wk-qram"><b>Quantum RAM:</b> the spec's assumption is about the same size, 2<sup>${fmtNum(p.mem)}</sup>, but <em>quantum-accessible</em>, which nobody knows how to build at any such scale. Without it the quantum cost is close to the classical one.</div>`; }
  else if (p.qmt && p.qmt !== '-' && p.qmt !== 'As A1') m += `<div class="wk-qram"><b>Quantum side:</b> ${esc(p.qmt)}</div>`;
  return `<tr><th scope="row">${esc(p.p)}${p.cat && p.cat !== 'all' && p.cat !== '-' ? `<small>NIST category ${esc(p.cat)}</small>` : ''}</th><td>${c}</td><td>${q}</td><td>${m}</td></tr>`;
}
function detail(a){
  const links = a.links.length ? `<p class="wk-row"><b>Read more:</b> ${a.links.map(l => `<a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join(' · ')}</p>` : '';
  return `<div class="wk-detail-in">
    <div class="wk-plain">
      <p><b>What it is.</b> ${esc(a.what)}</p>
      <p><b>What it takes.</b> ${esc(a.needs)}</p>
      <p class="wk-real"><b>Realism check.</b> ${esc(a.real)}</p>
    </div>
    <div class="wk-tablewrap"><table class="wk-ptable"><thead><tr><th>Parameter set</th><th>Classical cost</th><th>Quantum cost</th><th>Memory</th></tr></thead><tbody>${a.params.map(p => paramRow(a, p)).join('')}</tbody></table></div>
    <dl class="wk-facts">
      <div><dt>Year(s)</dt><dd>${esc(a.year)}</dd></div>
      <div><dt>Maths family</dt><dd>${esc(a.family)}</dd></div>
      <div><dt>What it exploits</dt><dd>${esc(a.exploits)}</dd></div>
      <div><dt>Status</dt><dd>${esc(a.status)}</dd></div>
      <div><dt>Covers the standard sizes?</dt><dd>${esc(a.inr_t)}</dd></div>
      <div><dt>AI-assisted?</dt><dd>${esc(a.ai_t || '–')}</dd></div>
      <div><dt>Verification</dt><dd>${esc(a.verif || '–')}</dd></div>
      <div><dt>Source</dt><dd>${esc(a.source || '–')}</dd></div>
    </dl>
    ${a.note ? `<p class="wk-row"><b>Notes:</b> ${esc(a.note)}</p>` : ''}${links}
    <p class="wk-row"><a class="wk-self" href="#wk-index/${a.id.toLowerCase()}">Link to ${esc(a.id)}</a></p>
  </div>`;
}

const SORTS = {
  id: (a, b) => a.id.localeCompare(b.id),
  group: (a, b) => a.group.localeCompare(b.group) || a.id.localeCompare(b.id),
  year: (a, b) => (a.y1 ?? -1) - (b.y1 ?? -1),
  cl: (a, b) => (a.clMin ?? 1e9) - (b.clMin ?? 1e9),
  qu: (a, b) => (a.quMin ?? 1e9) - (b.quMin ?? 1e9),
  tier: (a, b) => TIER_RANK[a.tier] - TIER_RANK[b.tier],
  inr: (a, b) => Object.keys(INR).indexOf(a.inr) - Object.keys(INR).indexOf(b.inr),
};
const COLS = [['id', 'ID'], ['group', 'Scheme'], [null, 'Attack'], ['year', 'Year'], ['cl', 'Classical cost'], ['qu', 'Quantum cost'], ['tier', 'Realism'], ['inr', 'Covers standard sizes?']];

function visible(){
  const q = S.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const v = A.filter(a => (!S.group || a.group === S.group) && (!S.tier || a.tier === S.tier) && (!S.inrange || a.inr === 'yes' || a.inr === 'partial') && (!S.ai || a.ai === 'yes' || a.ai === 'partial') && q.every(w => a.text.includes(w)));
  const f = SORTS[S.key] || SORTS.id; v.sort((a, b) => { const r = f(a, b) * S.dir; return r || a.id.localeCompare(b.id); });
  return v;
}
function renderTable(){
  const v = visible();
  $('wk-count').textContent = `${v.length} of ${A.length} attacks shown`;
  $('wk-head').innerHTML = '<tr>' + COLS.map(([k, t]) => k ? `<th scope="col" aria-sort="${S.key === k ? (S.dir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" class="wk-sort" data-k="${k}">${esc(t)}<span aria-hidden="true">${S.key === k ? (S.dir > 0 ? ' ▲' : ' ▼') : ''}</span></button></th>` : `<th scope="col">${esc(t)}</th>`).join('') + '</tr>';
  $('wk-body').innerHTML = v.map(a => {
    const open = S.open.has(a.id);
    return `<tr class="wk-row-main" id="wk-${a.id.toLowerCase()}" data-id="${a.id}"><td class="wk-id"><button type="button" class="wk-open" aria-expanded="${open}" aria-controls="wkd-${a.id}" data-id="${a.id}"><span class="wk-caret" aria-hidden="true">${open ? '▾' : '▸'}</span> ${esc(a.id)}</button></td>
      <td>${esc(a.group)}<small>${esc(a.scheme)}</small></td><td class="wk-att">${esc(a.attack)}</td><td class="wk-yr">${esc(yearText(a))}</td>
      <td class="wk-num">${a.clMin != null ? '2<sup>' + fmtNum(a.clMin) + '</sup>' : '<span class="wk-dim">–</span>'}</td><td class="wk-num">${a.quMin != null ? '2<sup>' + fmtNum(a.quMin) + '</sup>' : '<span class="wk-dim">–</span>'}</td>
      <td>${tierChip(a.tier)}</td><td>${esc(INR[a.inr])}${a.ai === 'yes' || a.ai === 'partial' ? ' <span class="wk-ai" title="The authors disclosed AI help">AI</span>' : ''}</td></tr>
      <tr class="wk-detail" id="wkd-${a.id}" ${open ? '' : 'hidden'}><td colspan="${COLS.length}">${open ? detail(a) : ''}</td></tr>`;
  }).join('') || `<tr><td colspan="${COLS.length}" class="wk-none">Nothing matches. Clear a filter or the search.</td></tr>`;
}
function toggle(id, force){
  const want = force == null ? !S.open.has(id) : force; want ? S.open.add(id) : S.open.delete(id);
  const row = $('wkd-' + id), btn = document.querySelector(`.wk-open[data-id="${id}"]`); if (!row || !btn) return;
  row.hidden = !want; btn.setAttribute('aria-expanded', String(want)); btn.querySelector('.wk-caret').textContent = want ? '▾' : '▸';
  row.firstElementChild.innerHTML = want ? detail(A.find(a => a.id === id)) : '';
}

// the machine and the units, and a ruler that follows them
function rulerHtml(){
  const rungs = [64, 80, 112, 128, 143, 165, 182, 256, 1000];
  const why = { 143: "NIST's category 1 floor (AES-128)", 112: 'RSA-2048 level', 128: 'AES-128 / P-256 level', 256: 'AES-256 level' };
  return `<table class="wk-ruler"><thead><tr><th>Steps</th><th>Time on the classical machine you chose</th><th></th></tr></thead><tbody>${rungs.map(b => `<tr><td>2<sup>${b}</sup> ≈ ${pow10(Math.round(b * L10 * 10) / 10)}</td><td>${esc(fmtTime(l10s(b, S.speed), S.units))}</td><td>${esc(why[b] || '')}</td></tr>`).join('')}</tbody></table>`;
}
function renderRuler(){ const el = $('wk-ruler'); if (el) el.innerHTML = rulerHtml(); }
function refreshAll(){ renderRuler(); renderTable(); renderDevices(); }

function controls(){
  const groups = [...new Set(A.map(a => a.group))];
  $('wk-controls').innerHTML = `
  <div class="wk-tools">
    <input type="search" id="wk-q" placeholder="Search attacks, schemes, authors, years" aria-label="Search the attack index" autocomplete="off">
    <p class="gl-count" id="wk-count" aria-live="polite"></p>
  </div>
  <div class="gl-cats" id="wk-groups" role="group" aria-label="Scheme"><button type="button" class="gl-chip" data-g="" aria-pressed="true">All</button>${groups.map(g => `<button type="button" class="gl-chip" data-g="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('')}</div>
  <div class="wk-opts">
    <label>Realism <select id="wk-tier"><option value="">Any</option>${TIER_KEYS.map(k => `<option value="${k}">${esc(TIERS[k][0])}</option>`).join('')}</select></label>
    <label><input type="checkbox" id="wk-inr"> Only attacks that cover the standard sizes</label>
    <label><input type="checkbox" id="wk-ai"> Only AI-assisted results</label>
  </div>
  <fieldset class="wk-real-ctl"><legend>Realism check: turn "2^182" into something you can feel</legend>
    <label>Classical machine <select id="wk-speed">${CLASSICAL.map(([t, v]) => `<option value="${v}" ${v === S.speed ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
    <label>Quantum machine <select id="wk-qspeed">${QUANTUM.map(([t, v]) => `<option value="${v}" ${v === S.qspeed ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
    <div class="wk-units" role="group" aria-label="Show time as">Show time as
      ${[['plain', 'Plain words'], ['years', 'Years (10^x)'], ['universe', 'Ages of the universe']].map(([k, t]) => `<button type="button" class="gl-chip" data-u="${k}" aria-pressed="${S.units === k}">${t}</button>`).join('')}</div>
    <p class="wk-fine">One age of the universe is 13.8 billion years. The quantum speed is an assumption (nobody has built these machines at scale), and the notes' own warning applies: a quantum step is far slower and costlier than a classical one, so a quantum 2^165 is not "easier" in practice than a classical 2^182. Open any row to see its numbers on your machine.</p>
  </fieldset>`;
  const q = $('wk-q'); q.addEventListener('input', () => { S.q = q.value; renderTable(); });
  $('wk-groups').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; S.group = b.dataset.g; document.querySelectorAll('#wk-groups [data-g]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); renderTable(); });
  $('wk-tier').addEventListener('change', e => { S.tier = e.target.value; renderTable(); });
  $('wk-inr').addEventListener('change', e => { S.inrange = e.target.checked; renderTable(); });
  $('wk-ai').addEventListener('change', e => { S.ai = e.target.checked; renderTable(); });
  $('wk-speed').addEventListener('change', e => { S.speed = +e.target.value; save(); refreshAll(); });
  $('wk-qspeed').addEventListener('change', e => { S.qspeed = +e.target.value; save(); refreshAll(); });
  document.querySelector('.wk-units').addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (!b) return; S.units = b.dataset.u; save(); document.querySelectorAll('.wk-units [data-u]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); refreshAll(); });
}

// device (implementation) attacks
const DSORT = { name: (a, b) => a.name.localeCompare(b.name), schemes: (a, b) => a.schemes.localeCompare(b.schemes), y1: (a, b) => (a.y1 ?? 0) - (b.y1 ?? 0), access: (a, b) => a.access.localeCompare(b.access) };
function renderDevices(){
  const q = ($('wd-q') ? $('wd-q').value : '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const v = D.filter(d => q.every(w => d.text.includes(w))).sort((a, b) => (DSORT[S.dkey](a, b) || a.name.localeCompare(b.name)) * S.ddir);
  const cols = [['name', 'Attack'], ['schemes', 'Schemes'], ['y1', 'Year'], ['access', 'What the attacker needs'], [null, 'The fix'], [null, 'AI?']];
  $('wd-count').textContent = `${v.length} of ${D.length} device attacks shown`;
  $('wd-head').innerHTML = '<tr>' + cols.map(([k, t]) => k ? `<th scope="col" aria-sort="${S.dkey === k ? (S.ddir > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" class="wk-sort" data-k="${k}">${esc(t)}<span aria-hidden="true">${S.dkey === k ? (S.ddir > 0 ? ' ▲' : ' ▼') : ''}</span></button></th>` : `<th scope="col">${esc(t)}</th>`).join('') + '</tr>';
  $('wd-body').innerHTML = v.map(d => `<tr><td class="wk-att"><b>${d.url ? `<a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.name)}</a>` : esc(d.name)}</b><p>${esc(d.what)}</p><small>${esc(d.source)}</small></td><td>${esc(d.schemes)}</td><td class="wk-yr">${esc(d.year)}</td><td>${esc(d.access)}</td><td>${esc(d.fix)}</td><td>${esc(/^yes/i.test(d.ai) ? 'Yes' : /^no$/i.test(d.ai) ? 'No' : 'Not stated')}</td></tr>`).join('') || '<tr><td colspan="6" class="wk-none">Nothing matches.</td></tr>';
}

export function mount(){
  if (mount.done) return mount.api;
  const idx = $('tab-wk-index'), dev = $('tab-wk-devices');
  idx.querySelector('#wk-controls').innerHTML = '';
  controls();
  $('wk-news').innerHTML = DATA.news.map(n => `<li><b>${esc(n.d)}</b> ${esc(n.t)}</li>`).join('');
  $('wk-asof').textContent = DATA.asOf;
  $('wk-table').addEventListener('click', e => {
    const s = e.target.closest('.wk-sort'); if (s){ const k = s.dataset.k; if (S.key === k) S.dir = -S.dir; else { S.key = k; S.dir = 1; } return renderTable(); }
    const o = e.target.closest('.wk-open'); if (o) toggle(o.dataset.id);
  });
  $('wd-table').addEventListener('click', e => { const s = e.target.closest('.wk-sort'); if (!s) return; const k = s.dataset.k; if (S.dkey === k) S.ddir = -S.ddir; else { S.dkey = k; S.ddir = k === 'y1' ? -1 : 1; } renderDevices(); });
  $('wd-q').addEventListener('input', renderDevices);
  refreshAll();
  mount.done = true;
  mount.api = { show(name, sub){
    if (name !== 'wk-index' || !sub) return;
    const a = A.find(x => x.id.toLowerCase() === sub); if (!a) return;
    S.group = ''; S.tier = ''; S.q = ''; S.inrange = false; S.ai = false; $('wk-q').value = ''; $('wk-tier').value = ''; $('wk-inr').checked = false; $('wk-ai').checked = false;
    document.querySelectorAll('#wk-groups [data-g]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.g === '')));
    S.open.add(a.id); renderTable();
    const row = $('wk-' + sub); if (row){ row.scrollIntoView({ block: 'start' }); row.classList.add('flash'); setTimeout(() => row.classList.remove('flash'), 1700); }
  } };
  return mount.api;
}
