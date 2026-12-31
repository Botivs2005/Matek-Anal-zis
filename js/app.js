// ============================================================
// MAIN SPA CONTROLLER — MATEMATIKAI ANALÍZIS (SZE GYŐR, GKNB_MSTM062)
// ============================================================

const STORAGE_KEY = 'matanal_sze_state_v2';
const LETTERS = ['(a)', '(b)', '(c)', '(d)'];
const CHEV_SVG = '<svg class="acc-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8L6 12.5"/></svg>';

let CURRENT_EX_MAP = {};
let CURRENT_MCQ_MAP = {};
let ORIG_EX_MAP = {};
let ACTIVE_VARIANTS = {};
let CURRENT_VISIBLE_ORIG_IDS = [];
let EXTRA_MOD26_PROBLEMS = {};

let STATE = {
  route: { kind: 'home', id: 'home' },
  accOpen: { p2026: true, m2026: true, theory: false, practice: false, zh: false, exam: false },
  p2026Ch: { gyak_2026: 'ch1', int_2026: 'ich1' },
  randomExam: null,
  drillTopic: 'grad_2d',
  drillProblems: [],
  solved: {},
  inputs: {},
  mcqChoices: {},
  mcqChecked: {},
  stepState: {},
  timerSec: 90 * 60,
  timerRunning: false,
  timerHandle: null,
  lab: {
    mode: '2d_surf', // '2d_surf' (z=f(x,y) 3D!) or '1d_func' (y=f(x) 2D/3D)
    expr2d: '(x^2 + y^2)*exp(-y)',
    x0: 0, y0: 2,
    expr1d: 'x*exp(-x^2)',
    tx0: 0.5, intA: 0, intB: 2
  }
};

// -------------------- PERSISTENT STORAGE --------------------
let _saveTimer = null;
function showSaveIndicator(msg) {
  const el = document.getElementById('save-status');
  if (el) { el.textContent = msg; el.style.opacity = '1'; }
}

function serializeState() {
  // Strip non-serializable viz functions from randomExam before storing
  return JSON.stringify({
    v: 1,
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    route: STATE.route,
    accOpen: STATE.accOpen,
    p2026Ch: STATE.p2026Ch,
    drillTopic: STATE.drillTopic,
    solved: STATE.solved,
    inputs: STATE.inputs,
    mcqChoices: STATE.mcqChoices,
    mcqChecked: STATE.mcqChecked,
    stepState: STATE.stepState,
    timerSec: STATE.timerSec,
    lab: STATE.lab
  });
}

function saveProgress(immediate = false) {
  const doWrite = () => {
    try {
      localStorage.setItem(STORAGE_KEY, serializeState());
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      showSaveIndicator(`Automatikusan mentve (${hh}:${mm})`);
    } catch (e) {}
    updateSidebarProgress();
  };
  if (immediate) { clearTimeout(_saveTimer); doWrite(); }
  else { clearTimeout(_saveTimer); _saveTimer = setTimeout(doWrite, 220); }
}

function loadProgress() {
  let raw = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.setAttribute('data-theme', 'light');
    if (p.route && p.route.kind && p.route.id) STATE.route = p.route;
    if (p.accOpen) STATE.accOpen = Object.assign(STATE.accOpen, p.accOpen);
    if (p.p2026Ch) STATE.p2026Ch = Object.assign(STATE.p2026Ch, p.p2026Ch);
    if (p.drillTopic) STATE.drillTopic = p.drillTopic;
    if (p.solved) STATE.solved = p.solved;
    if (p.inputs) STATE.inputs = p.inputs;
    if (p.mcqChoices) STATE.mcqChoices = p.mcqChoices;
    if (p.mcqChecked) STATE.mcqChecked = p.mcqChecked;
    if (p.stepState) STATE.stepState = p.stepState;
    if (typeof p.timerSec === 'number' && p.timerSec >= 0) STATE.timerSec = p.timerSec;
    if (p.lab) STATE.lab = Object.assign(STATE.lab, p.lab);
  } catch (e) {}
}

function getPack2026AllExercises(packObj) {
  if (!packObj) return [];
  if (packObj.exercises) return packObj.exercises;
  if (packObj.chapters) return packObj.chapters.flatMap(ch => ch.exercises);
  return [];
}

function getModules2026() {
  const mods = [];
  const p26 = APP_DATA.PACK_2026 || {};
  if (p26.gyak_2026 && p26.gyak_2026.chapters) {
    p26.gyak_2026.chapters.forEach((ch, idx) => {
      mods.push({
        id: `g${idx + 1}`,
        badge: `G${idx + 1}`,
        group: 'gyak',
        source: '2026 Nagy Gyakorló Feladatsor',
        title: ch.title,
        short: ch.short.replace(/\s*\(\d+\)$/, '').replace(/^\d+\.\s*/, ''),
        exercises: ch.exercises
      });
    });
  }
  if (p26.int_2026 && p26.int_2026.chapters) {
    p26.int_2026.chapters.forEach((ch, idx) => {
      mods.push({
        id: `i${idx + 1}`,
        badge: `I${idx + 1}`,
        group: 'int',
        source: '2026 Integrálszámítás Gyakorló',
        title: ch.title,
        short: ch.short.replace(/\s*\(\d+\)$/, '').replace(/^\d+\.\s*/, ''),
        exercises: ch.exercises
      });
    });
  }
  return mods;
}

function countTotalStaticExercises() {
  let total = 0;
  if (APP_DATA.PACK_2026) {
    for (const k of Object.keys(APP_DATA.PACK_2026)) total += getPack2026AllExercises(APP_DATA.PACK_2026[k]).length;
  }
  for (const p of APP_DATA.PRACTICES) total += p.exercises.length;
  for (const z of APP_DATA.ZH_SETS) total += z.exercises.length;
  for (const e of APP_DATA.PAST_EXAMS) total += e.problems.length;
  return total;
}
function countSolvedInList(list) { return list.filter(x => STATE.solved[x.id]).length; }

function updateSidebarProgress() {
  const total = countTotalStaticExercises();
  const done = Object.keys(STATE.solved).filter(k => !k.startsWith('rnd_') && !k.startsWith('drill_') && !k.startsWith('var_')).length;
  const pct = total ? Math.min(100, Math.round((done / total) * 100)) : 0;
  const num = document.getElementById('prog-num');
  const fill = document.getElementById('prog-fill');
  if (num) num.textContent = `${done} / ${total} (${pct}%)`;
  if (fill) fill.style.width = pct + '%';
}

// -------------------- SIDEBAR NAVIGATION --------------------
function renderSidebarNav() {
  const r = STATE.route;
  const isAct = (kind, id) => (r.kind === kind && r.id === id) ? 'active' : '';

  const p26 = APP_DATA.PACK_2026 || {};
  const p26Row = (packId, badge, label) => {
    const obj = p26[packId];
    if (!obj) return '';
    const allEx = getPack2026AllExercises(obj);
    const done = countSolvedInList(allEx);
    const meta = done ? `${done}/${allEx.length}` : `${allEx.length}`;
    return `
      <button class="nav-item ${isAct('p2026', packId)}" onclick="navigate('p2026', '${packId}')">
        <span class="nav-idx">${badge}</span>
        <span class="nav-item-label">${label}</span>
        <span class="nav-item-meta">${meta}</span>
      </button>
    `;
  };
  const newestExams26 = APP_DATA.PAST_EXAMS.filter(e => e.id.startsWith('vizsga_2025') || e.id.startsWith('vizsga_2026'));
  const p2026Items = `
    ${p26Row('zh_2026_a', 'ZH-A', '2026 ZH A (11.10.)')}
    ${p26Row('zh_2026_b', 'ZH-B', '2026 ZH B (11.10.)')}
    ${p26Row('gyak_2026', 'GYAK', '2026 Gyakorló (1–8. fej.)')}
    ${p26Row('int_2026', 'INT', '2026 Integrálás (1–7. fej.)')}
    ${newestExams26.map((e, i) => {
      const done = countSolvedInList(e.problems);
      return `
        <button class="nav-item ${isAct('exam', e.id)}" onclick="navigate('exam', '${e.id}')">
          <span class="nav-idx">V${i + 1}</span>
          <span class="nav-item-label">${e.date.replace('SZE Győr · ', '')} vizsga</span>
          ${done ? `<span class="nav-item-meta">${done}/${e.problems.length}</span>` : ''}
        </button>
      `;
    }).join('')}
  `;

  const mods26 = getModules2026();
  const renderMod26Item = (m) => {
    const done = countSolvedInList(m.exercises);
    const meta = done ? `${done}/${m.exercises.length}` : `${m.exercises.length}`;
    return `
      <button class="nav-item ${isAct('m2026', m.id)}" onclick="navigate('m2026', '${m.id}')">
        <span class="nav-idx">${m.badge}</span>
        <span class="nav-item-label">${m.short}</span>
        <span class="nav-item-meta">${meta}</span>
      </button>
    `;
  };
  const m2026Items = `
    <div class="nav-subhead">Gyakorló feladatsor (1–8.)</div>
    ${mods26.filter(m => m.group === 'gyak').map(renderMod26Item).join('')}
    <div class="nav-subhead">Integrálás gyakorló (1–7.)</div>
    ${mods26.filter(m => m.group === 'int').map(renderMod26Item).join('')}
  `;

  const theoryItems = APP_DATA.THEORY.map(t => `
    <button class="nav-item ${isAct('theory', t.id)}" onclick="navigate('theory', '${t.id}')">
      <span class="nav-idx">${t.num.padStart(2, '0')}</span>
      <span class="nav-item-label">${t.title}</span>
    </button>
  `).join('');

  const pracItems = APP_DATA.PRACTICES.map(p => {
    const done = countSolvedInList(p.exercises);
    const meta = done ? `${done}/${p.exercises.length}` : '';
    return `
      <button class="nav-item ${isAct('practice', p.id)}" onclick="navigate('practice', '${p.id}')">
        <span class="nav-idx">M${p.id.replace('gyak', '')}</span>
        <span class="nav-item-label">${p.title}</span>
        ${meta ? `<span class="nav-item-meta">${meta}</span>` : ''}
      </button>
    `;
  }).join('');

  const zhItems = APP_DATA.ZH_SETS.map(z => {
    const done = countSolvedInList(z.exercises);
    const meta = done ? `${done}/${z.exercises.length}` : '';
    return `
      <button class="nav-item ${isAct('zh', z.id)}" onclick="navigate('zh', '${z.id}')">
        <span class="nav-idx">${z.badge}</span>
        <span class="nav-item-label">${z.title}</span>
        ${meta ? `<span class="nav-item-meta">${meta}</span>` : ''}
      </button>
    `;
  }).join('');

  const examItems = `
    ${APP_DATA.PAST_EXAMS.map((e, idx) => {
      const done = countSolvedInList(e.problems);
      const tot = e.problems.length;
      return `
        <button class="nav-item ${isAct('exam', e.id)}" onclick="navigate('exam', '${e.id}')">
          <span class="nav-idx">V${idx + 1}</span>
          <span class="nav-item-label">${e.date.replace('SZE Győr · ', '')} vizsga</span>
          ${done ? `<span class="nav-item-meta">${done}/${tot}</span>` : ''}
        </button>
      `;
    }).join('')}
    <button class="nav-item ${isAct('exam', 'random')}" onclick="navigate('exam', 'random')">
      <span class="nav-idx">RND</span>
      <span class="nav-item-label">Random teljes vizsga (10 fel.)</span>
    </button>
    <button class="nav-item ${isAct('drill', 'drill')}" onclick="navigate('drill', 'drill')">
      <span class="nav-idx">∞</span>
      <span class="nav-item-label">Végtelen témakör-generátor</span>
    </button>
  `;

  const makeAcc = (key, title, count, bodyHtml, extraCls = '') => `
    <div class="nav-acc ${extraCls} ${STATE.accOpen[key] ? 'open' : ''}" id="acc_${key}">
      <button class="acc-trigger" onclick="toggleAcc('${key}')">
        <span class="acc-trigger-left">${CHEV_SVG}<span>${title}</span></span>
        <span class="acc-count">${count}</span>
      </button>
      <div class="acc-collapse"><div class="acc-collapse-inner"><div class="acc-body">${bodyHtml}</div></div></div>
    </div>
  `;

  document.getElementById('nav-scroll').innerHTML = `
    <button class="nav-top-link ${isAct('home', 'home')}" onclick="navigate('home', 'home')">
      <span>Áttekintés és vizsgaszabályok</span>
    </button>
    <button class="nav-top-link ${isAct('lab', 'lab')}" onclick="navigate('lab', 'lab')">
      <span>3D Függvény-labor</span>
      <span class="nav-pill">3D</span>
    </button>
    ${makeAcc('p2026', '★ 2026 Kiemelt (ZH·Gyak)', 4 + newestExams26.length, p2026Items, 'acc-priority')}
    ${makeAcc('m2026', '★ 2026 Tematikus Modulok', mods26.length, m2026Items, 'acc-priority')}
    ${makeAcc('theory', 'Elmélet (1–14. hét)', APP_DATA.THEORY.length, theoryItems)}
    ${makeAcc('practice', 'Korábbi tematikus modulok', APP_DATA.PRACTICES.length, pracItems)}
    ${makeAcc('zh', 'Korábbi ZH sorok', APP_DATA.ZH_SETS.length, zhItems)}
    ${makeAcc('exam', 'Összes Vizsga & RND', APP_DATA.PAST_EXAMS.length + 2, examItems)}
  `;
}

function toggleAcc(key) {
  STATE.accOpen[key] = !STATE.accOpen[key];
  const el = document.getElementById('acc_' + key);
  if (el) el.classList.toggle('open', STATE.accOpen[key]);
  else renderSidebarNav();
  saveProgress(true);
}

function navigate(kind, id) {
  STATE.route = { kind, id };
  if (kind === 'p2026') STATE.accOpen.p2026 = true;
  else if (kind === 'm2026') STATE.accOpen.m2026 = true;
  else if (kind === 'theory') STATE.accOpen.theory = true;
  else if (kind === 'practice') STATE.accOpen.practice = true;
  else if (kind === 'zh') STATE.accOpen.zh = true;
  else if (kind === 'exam' || kind === 'drill') STATE.accOpen.exam = true;

  if (kind === 'exam' && id === 'random' && !STATE.randomExam) {
    STATE.randomExam = generateRandomExam();
  }
  if (kind === 'drill' && STATE.drillProblems.length === 0) {
    STATE.drillProblems = [generateSingleRandomProblem(STATE.drillTopic, 1)];
  }
  closeDrawer();
  saveProgress(true);
  renderApp();
}

// -------------------- TIMER --------------------
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
function toggleTimer() {
  if (STATE.timerRunning) {
    clearInterval(STATE.timerHandle);
    STATE.timerRunning = false;
    saveProgress(true);
  } else {
    STATE.timerRunning = true;
    STATE.timerHandle = setInterval(() => {
      if (STATE.timerSec > 0) STATE.timerSec--;
      else { clearInterval(STATE.timerHandle); STATE.timerRunning = false; }
      if (STATE.timerSec % 10 === 0) saveProgress(false);
      const d = document.getElementById('timer-disp');
      if (d) {
        d.textContent = fmtTime(STATE.timerSec);
        d.classList.toggle('urgent', STATE.timerSec < 600);
      }
    }, 1000);
  }
  const btn = document.getElementById('timer-toggle-btn');
  if (btn) btn.textContent = STATE.timerRunning ? 'Szünet' : 'Indítás';
}
function resetTimer() {
  clearInterval(STATE.timerHandle);
  STATE.timerRunning = false;
  STATE.timerSec = 90 * 60;
  const d = document.getElementById('timer-disp');
  if (d) { d.textContent = fmtTime(STATE.timerSec); d.classList.remove('urgent'); }
  const btn = document.getElementById('timer-toggle-btn');
  if (btn) btn.textContent = 'Indítás';
  saveProgress(true);
}

// -------------------- AI-TUTOR STEP-BY-STEP PANEL --------------------
function renderStepItem(st, idx) {
  if (typeof st === 'string') {
    return `<div class="step-item"><span class="step-num">${idx + 1}</span><div class="step-body">${st}</div></div>`;
  }
  return `
    <div class="step-item">
      <span class="step-num">${idx + 1}</span>
      <div class="step-body">
        ${st.title ? `<div class="step-heading">${st.title}</div>` : ''}
        <div>${st.body}</div>
        ${st.why ? `<div class="step-why"><strong>Miért / Vizsgatipp:</strong> ${st.why}</div>` : ''}
      </div>
    </div>
  `;
}

function renderStepsPanel(id, steps) {
  const st = STATE.stepState[id] || { open: false, shown: 1 };
  const total = steps.length;
  const shown = Math.min(Math.max(1, st.shown), total);
  const itemsHtml = steps.slice(0, shown).map((s, i) => renderStepItem(s, i)).join('');

  return `
    <div class="steps-panel ${st.open ? 'open' : ''}" id="steps_${id}">
      <div class="steps-head">
        <span class="steps-head-title">Részletes, lépésről lépésre levezetés (${shown} / ${total})</span>
        <div style="display:flex;gap:6px;">
          ${shown < total ? `<button class="btn btn-sm" onclick="showAllSteps('${id}', ${total})">Összes lépés</button>` : ''}
          <button class="btn btn-sm" onclick="toggleSteps('${id}', ${total})">Bezárás</button>
        </div>
      </div>
      <div class="steps-list">${itemsHtml}</div>
      <div class="steps-footer">
        <span class="steps-status">${shown < total ? 'Olvasd át a magyarázatot, majd lépj a következő lépésre!' : 'A teljes AI-szintű levezetés látható.'}</span>
        <div style="display:flex;gap:6px;">
          ${shown > 1 ? `<button class="btn btn-sm" onclick="prevStep('${id}', ${total})">Előző</button>` : ''}
          ${shown < total ? `<button class="btn btn-primary btn-sm" onclick="nextStep('${id}', ${total})">Következő lépés (${shown + 1}/${total})</button>` : `<button class="btn btn-sm" onclick="resetSteps('${id}', ${total})">Újrakezdés</button>`}
        </div>
      </div>
    </div>
  `;
}

function refreshStepsDom(id) {
  const obj = CURRENT_EX_MAP[id] || CURRENT_MCQ_MAP[id];
  if (!obj) return;
  const oldEl = document.getElementById('steps_' + id);
  if (!oldEl) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = renderStepsPanel(id, obj.steps);
  const newEl = tmp.firstElementChild;
  oldEl.parentNode.replaceChild(newEl, oldEl);
  renderMathIn(newEl);
  saveProgress(false);
}
function toggleSteps(id, total) {
  const cur = STATE.stepState[id] || { open: false, shown: 1 };
  cur.open = !cur.open;
  STATE.stepState[id] = cur;
  refreshStepsDom(id);
}
function nextStep(id, total) {
  const cur = STATE.stepState[id] || { open: true, shown: 1 };
  cur.open = true;
  cur.shown = Math.min(total, cur.shown + 1);
  STATE.stepState[id] = cur;
  refreshStepsDom(id);
}
function prevStep(id, total) {
  const cur = STATE.stepState[id] || { open: true, shown: 1 };
  cur.shown = Math.max(1, cur.shown - 1);
  STATE.stepState[id] = cur;
  refreshStepsDom(id);
}
function showAllSteps(id, total) {
  STATE.stepState[id] = { open: true, shown: total };
  refreshStepsDom(id);
}
function resetSteps(id, total) {
  STATE.stepState[id] = { open: true, shown: 1 };
  refreshStepsDom(id);
}

// -------------------- MCQ CARD RENDERER --------------------
function renderMcqCard(q, contextKey) {
  CURRENT_MCQ_MAP[q.id] = q;
  const chosen = STATE.mcqChoices[q.id];
  const checked = !!STATE.mcqChecked[q.id];
  const isOk = checked && chosen === q.correct;

  const optsHtml = q.options.map((opt, idx) => {
    let cls = 'mcq-opt';
    if (checked) {
      if (idx === q.correct) cls += ' correct';
      else if (idx === chosen) cls += ' wrong';
    } else if (idx === chosen) cls += ' selected';
    return `
      <div class="${cls}" onclick="selectMcq('${q.id}', ${idx}, '${contextKey}')">
        <span class="mcq-letter">${LETTERS[idx]}</span>
        <span>${opt}</span>
      </div>
    `;
  }).join('');

  let fbHtml = '';
  if (checked) {
    if (chosen === undefined) fbHtml = `<div class="feedback show neutral">Nem jelöltél be választ. Helyes válasz: <strong>${LETTERS[q.correct]}</strong>.</div>`;
    else if (isOk) fbHtml = `<div class="feedback show ok">Helyes válasz!</div>`;
    else fbHtml = `<div class="feedback show err">Hibás válasz. A helyes válasz: <strong>${LETTERS[q.correct]}</strong> — nézd meg a magyarázatot!</div>`;
  }

  return `
    <div class="card ${isOk ? 'solved' : ''}" id="card_${q.id}">
      <div class="card-head">
        <div class="card-title">
          <span class="idx-tag">${q.num}.</span>
          <span>${q.title || 'Elméleti tesztkérdés'}</span>
          ${q.pts ? `<span class="pts-tag">${q.pts} pont</span>` : ''}
        </div>
        ${isOk ? '<span class="solved-tag">Megoldva</span>' : ''}
      </div>
      <div class="prompt-box">${q.prompt}</div>
      <div class="mcq-options">${optsHtml}</div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" onclick="checkSingleMcq('${q.id}', '${contextKey}')">Ellenőrzés</button>
        <button class="btn btn-secondary btn-sm" onclick="toggleSteps('${q.id}', ${q.steps.length})">Lépésről lépésre</button>
        ${chosen !== undefined ? `<button class="btn btn-sm" onclick="clearMcq('${q.id}', '${contextKey}')">Törlés</button>` : ''}
      </div>
      ${fbHtml}
      ${renderStepsPanel(q.id, q.steps)}
    </div>
  `;
}

function rerenderMcqCard(id, contextKey) {
  const q = CURRENT_MCQ_MAP[id];
  const old = document.getElementById('card_' + id);
  if (!q || !old) return;
  const tmp = document.createElement('div');
  tmp.innerHTML = renderMcqCard(q, contextKey);
  const el = tmp.firstElementChild;
  old.parentNode.replaceChild(el, old);
  renderMathIn(el);
  updateExamScoreBadge(contextKey);
}
function selectMcq(id, idx, contextKey) {
  STATE.mcqChoices[id] = idx;
  delete STATE.mcqChecked[id];
  saveProgress(true);
  rerenderMcqCard(id, contextKey);
}
function clearMcq(id, contextKey) {
  delete STATE.mcqChoices[id];
  delete STATE.mcqChecked[id];
  saveProgress(true);
  rerenderMcqCard(id, contextKey);
}
function checkSingleMcq(id, contextKey) {
  STATE.mcqChecked[id] = true;
  const q = CURRENT_MCQ_MAP[id];
  if (q && STATE.mcqChoices[id] === q.correct) {
    STATE.solved[id] = true;
    renderSidebarNav();
  }
  saveProgress(true);
  rerenderMcqCard(id, contextKey);
}

// -------------------- INTERACTIVE CALCULATION EXERCISE CARD --------------------
function renderExerciseInputs(ex) {
  const id = ex.id;
  if (ex.type === 'numbers') {
    return `
      <div class="input-row">
        ${ex.fields.map((f, i) => `
          <span class="field-group">
            <span class="field-label">${f.label} =</span>
            <input type="text" class="math-in wide" id="in_${id}_${i}" placeholder="${f.placeholder || 'pl. 2/3, sqrt(5), inf'}" />
          </span>
        `).join('')}
      </div>
    `;
  }
  if (ex.type === 'expr' || ex.type === 'antideriv') {
    return `
      <div class="input-row">
        <span class="field-label">${ex.type === 'antideriv' ? 'Primitív függvény $F(x) =$' : 'Képlet $f(x) =$'}</span>
        <input type="text" class="math-in expr-in" id="in_${id}_expr" placeholder="${ex.placeholder || 'pl. 2*x*e^(-x) vagy ln(x^2+1)'}" />
        ${ex.type === 'antideriv' ? '<span class="field-label">$+\\;C$</span>' : ''}
      </div>
    `;
  }
  if (ex.type === 'multipart') {
    return ex.parts.map((p, i) => {
      if (p.kind === 'num') {
        return `
          <div class="subpart-row" id="sub_${id}_${i}">
            <span class="field-label">${p.label}:</span>
            <input type="text" class="math-in wide" id="in_${id}_p${i}" placeholder="${p.placeholder || 'pl. 3/4, sqrt(2)'}" />
          </div>
        `;
      }
      if (p.kind === 'select') {
        return `
          <div class="subpart-row" id="sub_${id}_${i}">
            <span class="field-label">${p.label}</span>
            <select class="math-sel" id="in_${id}_p${i}">
              <option value="">— Válassz —</option>
              ${p.options.map(o => `<option value="${o.v}">${o.t}</option>`).join('')}
            </select>
          </div>
        `;
      }
      if (p.kind === 'expr' || p.kind === 'antideriv') {
        return `
          <div class="subpart-row" id="sub_${id}_${i}">
            <span class="field-label">${p.label}</span>
            <input type="text" class="math-in expr-in" id="in_${id}_p${i}" placeholder="${p.placeholder || 'pl. 2x + 1'}" />
            ${p.kind === 'antideriv' ? '<span class="field-label">$+\\;C$</span>' : ''}
          </div>
        `;
      }
      if (p.kind === 'vec2' || p.kind === 'dir2') {
        return `
          <div class="subpart-row" id="sub_${id}_${i}">
            <span class="field-label">${p.label} (</span>
            <input type="text" class="math-in" id="in_${id}_p${i}_0" placeholder="x" />
            <span>,</span>
            <input type="text" class="math-in" id="in_${id}_p${i}_1" placeholder="y" />
            <span class="field-label">)</span>
          </div>
        `;
      }
      return '';
    }).join('');
  }
  return '';
}

function readExerciseUserVal(ex) {
  const id = ex.id;
  if (ex.type === 'numbers') return ex.fields.map((_, i) => parseNum(document.getElementById(`in_${id}_${i}`).value));
  if (ex.type === 'expr' || ex.type === 'antideriv') return document.getElementById(`in_${id}_expr`).value;
  if (ex.type === 'multipart') {
    return ex.parts.map((p, i) => {
      if (p.kind === 'vec2' || p.kind === 'dir2') {
        return [
          document.getElementById(`in_${id}_p${i}_0`).value,
          document.getElementById(`in_${id}_p${i}_1`).value
        ];
      }
      return document.getElementById(`in_${id}_p${i}`).value;
    });
  }
  return null;
}

function checkExercise(id, ctx) {
  const ex = CURRENT_EX_MAP[id];
  if (!ex) return;
  const fb = document.getElementById('fb_' + id);
  const card = document.getElementById('card_' + id);
  card.querySelectorAll('input.math-in, select.math-sel').forEach(inp => inp.classList.remove('cell-ok', 'cell-bad'));

  const userVal = readExerciseUserVal(ex);
  const res = verifyAnswer(ex, userVal);
  fb.className = 'feedback show ' + (res.ok ? 'ok' : 'err');
  fb.textContent = res.msg;

  if (res.ok) {
    card.querySelectorAll('input.math-in, select.math-sel').forEach(inp => inp.classList.add('cell-ok'));
    STATE.solved[id] = true;
    if (ex._origId) STATE.solved[ex._origId] = true;
    renderSidebarNav();
    card.classList.add('solved');
    const b = document.getElementById('sbadge_' + id);
    if (b) b.style.display = 'inline-block';
    const jb = document.getElementById('jbtn_' + (ex._origId || id));
    if (jb) jb.classList.add('done');
  } else {
    if (res.badIndices) {
      res.badIndices.forEach(idx => {
        const el = document.getElementById(`in_${id}_${idx}`);
        if (el) el.classList.add('cell-bad');
      });
    }
    if (res.badParts) {
      res.badParts.forEach(idx => {
        const row = document.getElementById(`sub_${id}_${idx}`);
        if (row) row.querySelectorAll('input.math-in, select.math-sel').forEach(el => el.classList.add('cell-bad'));
      });
    }
    if (ex.type === 'expr' || ex.type === 'antideriv') {
      const el = document.getElementById(`in_${id}_expr`);
      if (el) el.classList.add('cell-bad');
    }
  }
  saveProgress(true);
  updateExamScoreBadge(ctx || '');
}

function clearExerciseInputs(id) {
  const card = document.getElementById('card_' + id);
  if (!card) return;
  card.querySelectorAll('input.math-in, select.math-sel').forEach(inp => {
    inp.value = '';
    delete STATE.inputs[inp.id];
    inp.classList.remove('cell-ok', 'cell-bad');
  });
  const fb = document.getElementById('fb_' + id);
  if (fb) fb.className = 'feedback';
  saveProgress(true);
}

function toggleExerciseViz(id) {
  const box = document.getElementById('viz_wrap_' + id);
  if (!box) return;
  const isOpen = box.classList.toggle('open');
  if (isOpen) {
    const ex = CURRENT_EX_MAP[id];
    if (ex && ex.viz) {
      setTimeout(() => mountVizCanvas('viz_cvs_' + id, ex.viz), 35);
    }
  }
}

function buildExerciseCardInner(ex, origId, ctx, isVariant, pulse = false) {
  if (ex.type === 'mcq') return renderMcqCard(ex, ctx);
  ex._ctx = ctx || '';
  ex._origId = origId;
  CURRENT_EX_MAP[ex.id] = ex;
  const isSolved = !!STATE.solved[ex.id];
  const vizSpec = ex.viz || null;
  const is3DDefault = vizSpec && (vizSpec.kind === 'surface_3d' || vizSpec.kind === 'double_int_3d' || vizSpec.kind === 'vector_field_3d');
  const canToggle3D = vizSpec && (vizSpec.kind === 'surface_3d' || vizSpec.kind === 'double_int_3d' || vizSpec.kind === 'func_1d');
  const vizLabel = !vizSpec ? '' : (is3DDefault ? '3D Interaktív felület' : (vizSpec.kind === 'func_1d' ? '2D / 3D Függvényábra' : 'Sorozat ábra'));

  return `
    <div class="card ${isSolved ? 'solved' : ''} ${pulse ? 'card-rerolled' : ''}" id="card_${ex.id}">
      <div class="card-head">
        <div class="card-title">
          <span class="idx-tag">${ex.num}.</span>
          <span>${ex.title}</span>
          ${ex.pts ? `<span class="pts-tag">${ex.pts} pont</span>` : ''}
          ${isVariant ? '<span class="variant-tag">Új számokkal</span>' : ''}
        </div>
        <span class="solved-tag" id="sbadge_${ex.id}" style="display:${isSolved ? 'inline-block' : 'none'}">Megoldva</span>
      </div>
      <div class="prompt-box">${ex.prompt}</div>
      ${ex.hint ? `<div class="hint-bar"><strong>Megjegyzés:</strong> ${ex.hint}</div>` : ''}
      <div class="input-zone">${renderExerciseInputs(ex)}</div>
      <div class="card-actions">
        <button class="btn btn-primary" onclick="checkExercise('${ex.id}', '${ctx || ''}')">Ellenőrzés</button>
        <button class="btn btn-secondary" onclick="toggleSteps('${ex.id}', ${ex.steps.length})">Lépésről lépésre</button>
        ${vizSpec ? `<button class="btn" onclick="toggleExerciseViz('${ex.id}')">${vizLabel}</button>` : ''}
        <button class="btn btn-reroll btn-sm" onclick="rerollCard('${origId}', '${ctx || ''}')" title="Ugyanennek a feladattípusnak a generálása új számokkal">↻ Új számokkal</button>
        ${isVariant ? `<button class="btn btn-sm" onclick="restoreOriginalCard('${origId}', '${ctx || ''}')">Eredeti vissza</button>` : ''}
        <button class="btn btn-sm" onclick="clearExerciseInputs('${ex.id}')">Törlés</button>
      </div>
      <div class="feedback" id="fb_${ex.id}"></div>
      ${vizSpec ? `
        <div class="viz-panel" id="viz_wrap_${ex.id}">
          <div class="viz-head">
            <span class="viz-title">${vizLabel} — Interaktív megjelenítő</span>
            <div class="viz-controls">
              ${canToggle3D ? `<button class="btn btn-sm" id="viz_mode_${ex.id}" onclick="switchVizMode('viz_cvs_${ex.id}', 'viz_mode_${ex.id}')">${is3DDefault ? '2D nézet' : '3D nézet'}</button>` : ''}
              ${(is3DDefault || vizSpec.kind === 'func_1d') ? `<button class="btn btn-sm" onclick="resetVizCam('viz_cvs_${ex.id}')">Kamera alap</button>` : ''}
              <button class="btn btn-sm" onclick="toggleExerciseViz('${ex.id}')">Bezárás</button>
            </div>
          </div>
          <canvas class="viz-canvas" id="viz_cvs_${ex.id}"></canvas>
        </div>
      ` : ''}
      ${renderStepsPanel(ex.id, ex.steps)}
    </div>
  `;
}

function renderExerciseCard(ex, ctx) {
  if (ex.type === 'mcq') return renderMcqCard(ex, ctx);
  const origId = ex.id;
  ORIG_EX_MAP[origId] = ex;
  CURRENT_VISIBLE_ORIG_IDS.push(origId);
  const active = ACTIVE_VARIANTS[origId] || ex;
  const isVariant = !!ACTIVE_VARIANTS[origId];
  return `<div class="card-slot" id="slot_${origId}">${buildExerciseCardInner(active, origId, ctx, isVariant, false)}</div>`;
}

function rerollCard(origId, ctx) {
  const origEx = ORIG_EX_MAP[origId];
  if (!origEx || typeof generateVariantForExercise !== 'function') return;
  const variant = generateVariantForExercise(origEx);
  if (!variant) return;
  ACTIVE_VARIANTS[origId] = variant;
  const slot = document.getElementById('slot_' + origId);
  if (!slot) return;
  slot.innerHTML = buildExerciseCardInner(variant, origId, ctx, true, true);
  bindAndRestoreInputs(slot);
  renderMathIn(slot);
}

function restoreOriginalCard(origId, ctx) {
  const origEx = ORIG_EX_MAP[origId];
  if (!origEx) return;
  delete ACTIVE_VARIANTS[origId];
  const slot = document.getElementById('slot_' + origId);
  if (!slot) return;
  slot.innerHTML = buildExerciseCardInner(origEx, origId, ctx, false, true);
  bindAndRestoreInputs(slot);
  renderMathIn(slot);
}

function rerollVisibleSet(ctx) {
  CURRENT_VISIBLE_ORIG_IDS.forEach(origId => rerollCard(origId, ctx));
}

function restoreVisibleSet(ctx) {
  CURRENT_VISIBLE_ORIG_IDS.forEach(origId => {
    if (ACTIVE_VARIANTS[origId]) restoreOriginalCard(origId, ctx);
  });
}

// -------------------- VIEWS --------------------
function renderHome() {
  const total = countTotalStaticExercises();
  const done = Object.keys(STATE.solved).filter(k => !k.startsWith('rnd_') && !k.startsWith('drill_') && !k.startsWith('var_')).length;
  return `
    <div class="doc-header">
      <div class="doc-kicker">Széchenyi István Egyetem · Győr · GKNB_MSTM062</div>
      <h1 class="doc-title">Matematikai Analízis — Vizsgafelkészítő</h1>
      <p class="doc-lead">Teljes 1–14. heti elmélet, a legfrissebb <strong>2026-os ZH-k, gyakorlósorok és vizsgák</strong> külön kiemelve (minden feladatnál „↻ Új számokkal” gomb!), végtelen random generátor, AI-szintű levezetés és 3D/2D függvénymegjelenítő.</p>
    </div>

    <div class="priority-2026-banner">
      <div class="priority-2026-head">
        <h2 class="priority-2026-title">★ 2026-os Kiemelt ZH, Gyakorló &amp; Vizsga Anyag (Legfontosabb!)</h2>
        <span class="priority-badge">2026 Legfrissebb · 151+ feladat</span>
      </div>
      <p style="margin:0 0 14px;font-size:0.89rem;color:var(--ink-2);">A legfrissebb 2026-os ZH-k és gyakorló feladatsorok minden egyes feladata pontos sorrendben. <strong>Minden feladatnál</strong> kattinthatsz az <code>↻ Új számokkal</code> gombra, hogy ugyanabból a típusból új számokkal gyakorolhass!</p>
      <div class="dir-grid">
        <button class="dir-card" onclick="navigate('p2026', 'zh_2026_a')">
          <span class="dir-card-kicker">2026.11.10. · 6 feladat sorban</span>
          <h3>2026 ZH A-csoport (+ Új számokkal)</h3>
          <p>Exponenciális sorozat, ε–N, szinusz ábráról, $e^{4-x^2}$ konvexitás, 3D gradiens és $x^2-6xy+y^3$ szélsőérték.</p>
        </button>
        <button class="dir-card" onclick="navigate('p2026', 'zh_2026_b')">
          <span class="dir-card-kicker">2026.11.10. · 6 feladat sorban</span>
          <h3>2026 ZH B-csoport (+ Új számokkal)</h3>
          <p>Hatvány-sorozat, ε–N, $\\cos(2x)/x+4$ burkolók, $e^x/(x+1)$ monotonitás, 3D gradiens és szélsőérték.</p>
        </button>
        <button class="dir-card" onclick="navigate('p2026', 'gyak_2026')">
          <span class="dir-card-kicker">2026 Gyakorló · 1–8. fejezet · 57 feladat</span>
          <h3>2026 Nagy Gyakorló Feladatsor</h3>
          <p>Sorozatok (a–l), ε–N (a–e), grafikonok, Taylor (a–f), 8 teljes függvényvizsgálat, 3D gradiens, 3D Hesse és 5 optimalizálás.</p>
        </button>
        <button class="dir-card" onclick="navigate('p2026', 'int_2026')">
          <span class="dir-card-kicker">2026 Integrálás · 1–7. fejezet · 82 feladat</span>
          <h3>2026 Integrálszámítás Gyakorló</h3>
          <p>Alapintegrálok, lineáris &amp; $u$-helyettesítés, határozott, 16 parciális, 12 improprius és 6 db 3D kettős integrál!</p>
        </button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button class="btn btn-sm" onclick="navigate('exam', 'vizsga_2025_12_19')">2025.12.19. Vizsga 1</button>
        <button class="btn btn-sm" onclick="navigate('exam', 'vizsga_2026_01_08')">2026.01.08. Vizsga 2</button>
        <button class="btn btn-sm" onclick="navigate('exam', 'vizsga_2026_01_16')">2026.01.16. Vizsga 3</button>
        <button class="btn btn-sm btn-primary" onclick="navigate('exam', 'vizsga_2026_01_21')">2026.01.21. Vizsga 4 (ÚJ!)</button>
      </div>
    </div>

    <div class="metric-strip">
      <div class="metric-cell">
        <div class="metric-label">Vizsgasorok</div>
        <div class="metric-val">${APP_DATA.PAST_EXAMS.length} valós + ∞ random</div>
        <div class="metric-desc">2023–2026 győri vizsgák + 15 témakörös végtelen generátor</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Tematika lefedettség</div>
        <div class="metric-val">1–14. hét (100%)</div>
        <div class="metric-desc">Axiómák, sorozatok, Banach, Taylor, integrál, 3D gradiens, Hesse, vektorszámítás</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Rögzített haladás</div>
        <div class="metric-val">${done} / ${total}</div>
        <div class="metric-desc">Minden kitöltött válasz, levezetés és téma automatikusan mentve</div>
      </div>
    </div>

    <div class="spec-panel">
      <h2 class="spec-title">A GKNB_MSTM062 vizsga hivatalos felépítése és értékelése</h2>
      <div class="spec-grid">
        <div class="spec-item">
          <div class="spec-item-k">Érdemjegy és minimumfeltétel</div>
          <div class="spec-item-v">Kollokvium max. <strong>70 pont</strong> (35 pont alatt elégtelen!). Összesített jegy (100 p): 50–61 elégséges, 62–74 közepes, 75–87 jó, 88–100 jeles.</div>
        </div>
        <div class="spec-item">
          <div class="spec-item-k">Kötelező a részletes levezetés!</div>
          <div class="spec-item-v">„Az eredmény puszta közléséért nem jár pont!” A vizsgalap hátoldalán hivatalos <strong>Segédlet</strong> szerepel — itt bármikor megnyithatod a bal alsó gombbal!</div>
        </div>
        <div class="spec-item">
          <div class="spec-item-k">Tipikus vizsga-felépítés (8–10 feladat)</div>
          <div class="spec-item-v">1–2. Sorozatok &amp; ε–N, 3–4. Érintő / grafikon, 5. Taylor + garantált hiba, 6. Teljes függvényvizsgálat (16 p), 7. Integrálok (14 p), 8–9. 2-változós gradiens &amp; Hesse, 10. Optimalizálás (14 p).</div>
        </div>
      </div>
    </div>

    <h2 class="dir-section-title">Gyors indítás — Vizsgák, Végtelen Generátor és 3D Labor</h2>
    <div class="dir-grid">
      <button class="dir-card" onclick="navigate('exam', 'random')">
        <span class="dir-card-kicker">Dinamikus generátor · ∞ vizsga</span>
        <h3>Random Matematikai Analízis Vizsga</h3>
        <p>Minden indításkor vadonatúj, 10 feladatból álló SZE vizsgasor pontos szimbolikus ellenőrzéssel, 3D/2D ábrákkal és részletes magyarázattal.</p>
      </button>
      <button class="dir-card" onclick="navigate('drill', 'drill')">
        <span class="dir-card-kicker">15 témakör · Végtelen gyakorlás</span>
        <h3>Témakör-specifikus Random Gyakorló</h3>
        <p>Válassz egyetlen témát (pl. Taylor-hiba, parciális integrál, 3D gradiens vagy Hesse-mátrix) és generálj belőle korlátlan új feladatot!</p>
      </button>
      <button class="dir-card" onclick="navigate('lab', 'lab')">
        <span class="dir-card-kicker">Interaktív 3D / 2D motor</span>
        <h3>3D Függvény-labor</h3>
        <p>Írj be bármilyen $f(x,y)$ kétváltozós vagy $f(x)$ egyváltozós függvényt, forgasd 3D-ben, vizsgáld a gradienst, érintősíkot, Hesse-determinánst és integrált!</p>
      </button>
      <button class="dir-card" onclick="navigate('exam', 'vizsga_2025_12_19')">
        <span class="dir-card-kicker">Valódi SZE vizsgák · 2023–2026</span>
        <h3>2025.12.19. Vizsgafeladatsor (és társai)</h3>
        <p>Gyakorolj a valódi győri vizsgafeladatlapokon 90 perces stopperrel és beépített hivatalos Segédlettel.</p>
      </button>
    </div>

    <h2 class="dir-section-title">Tananyag (1–14. hét) és Gyakorló modulok</h2>
    <div class="dir-grid cols-3">
      <button class="dir-card" onclick="navigate('theory', 'th1')">
        <span class="dir-card-kicker">Elmélet · 10 fejezet (1–14. hét)</span>
        <h3>Teljes tematika + élő 3D/2D ábrák</h3>
        <p>Kvantorok, IEEE-754, sorozatok, Banach-kontrakció, deriválás, Taylor, Fourier, integrálás, 3D gradiens, Hesse-mátrix, divergencia és rotáció.</p>
      </button>
      <button class="dir-card" onclick="navigate('practice', 'gyak1')">
        <span class="dir-card-kicker">Gyakorló modulok · 8 témakör</span>
        <h3>Mintafeladatsorok a ZIP-ből</h3>
        <p>Az összes győri gyakorlósor és integrálási feladatsor interaktív szimbolikus ellenőrzéssel és lépésről lépésre magyarázattal.</p>
      </button>
      <button class="dir-card" onclick="navigate('zh', 'zh1_2023')">
        <span class="dir-card-kicker">Valódi zárthelyik</span>
        <h3>1. és 2. ZH feladatsorok</h3>
        <p>A félévközi beszámolók valódi feladatai részletes levezetésekkel — ideális alapozás a vizsga előtt.</p>
      </button>
    </div>
  `;
}

function renderTheoryPage(id) {
  const idx = APP_DATA.THEORY.findIndex(t => t.id === id);
  const mod = APP_DATA.THEORY[idx >= 0 ? idx : 0];
  const prev = idx > 0 ? APP_DATA.THEORY[idx - 1] : null;
  const next = idx < APP_DATA.THEORY.length - 1 ? APP_DATA.THEORY[idx + 1] : null;
  const demo = mod.demo;
  const is3D = demo && (demo.spec.kind === 'surface_3d' || demo.spec.kind === 'double_int_3d');
  const canToggle = demo && (demo.spec.kind === 'surface_3d' || demo.spec.kind === 'double_int_3d' || demo.spec.kind === 'func_1d');

  return `
    <div class="doc-header">
      <div class="doc-kicker">Elméleti összefoglaló · ${mod.weeks} · ${mod.num} / ${APP_DATA.THEORY.length} · ${mod.source}</div>
      <h1 class="doc-title">${mod.num}. ${mod.title}</h1>
      <p class="doc-lead">${mod.summary}</p>
    </div>

    ${demo ? `
      <div class="viz-panel open" style="margin:0 0 18px 0;">
        <div class="viz-head">
          <span class="viz-title">${demo.title}</span>
          <div class="viz-controls">
            ${canToggle ? `<button class="btn btn-sm" id="th_mode_btn" onclick="switchVizMode('theory_demo_cvs', 'th_mode_btn')">${is3D ? '2D nézet' : '3D nézet'}</button>` : ''}
            ${(is3D || demo.spec.kind === 'func_1d') ? `<button class="btn btn-sm" onclick="resetVizCam('theory_demo_cvs')">Kamera alap</button>` : ''}
          </div>
        </div>
        <canvas class="viz-canvas" id="theory_demo_cvs"></canvas>
      </div>
    ` : ''}

    <div class="theory-section-grid">
      ${mod.cards.map(c => `
        <section class="theory-block">
          <h3>${c.heading}</h3>
          <ul>${c.items.map(it => `<li>${it}</li>`).join('')}</ul>
        </section>
      `).join('')}
    </div>

    <div class="trap-callout">
      <span class="trap-callout-label">Vizsgán tipikus hibaforrás</span>
      ${mod.trap}
    </div>

    <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);gap:10px;flex-wrap:wrap;">
      ${prev ? `<button class="btn" onclick="navigate('theory', '${prev.id}')">Előző: ${prev.num}. ${prev.weeks}</button>` : '<span></span>'}
      ${next ? `<button class="btn btn-primary" onclick="navigate('theory', '${next.id}')">Következő: ${next.num}. ${next.weeks}</button>` : `<button class="btn btn-primary" onclick="navigate('practice', 'gyak1')">Tovább a gyakorló modulokra</button>`}
    </div>
  `;
}

function renderPracticePage(id) {
  const idx = APP_DATA.PRACTICES.findIndex(p => p.id === id);
  const pc = APP_DATA.PRACTICES[idx >= 0 ? idx : 0];
  const prev = idx > 0 ? APP_DATA.PRACTICES[idx - 1] : null;
  const next = idx < APP_DATA.PRACTICES.length - 1 ? APP_DATA.PRACTICES[idx + 1] : null;

  const jumpStrip = `
    <div class="jump-strip">
      <span class="jump-label">Ugrás feladathoz (${pc.exercises.length} db):</span>
      ${pc.exercises.map(ex => `<button class="jump-btn ${STATE.solved[ex.id] ? 'done' : ''}" id="jbtn_${ex.id}" onclick="document.getElementById('slot_${ex.id}').scrollIntoView({behavior:'smooth'})">${ex.num}</button>`).join('')}
    </div>
  `;

  return `
    <div class="doc-header">
      <div class="doc-kicker">Gyakorló modul · ${pc.num} · ${pc.exercises.length} feladat</div>
      <h1 class="doc-title">${pc.title}</h1>
      <p class="doc-lead"><strong>Témakörök:</strong> ${pc.topics}</p>
    </div>
    <div class="exam-toolbar" style="position:static;">
      <div>
        <div class="exam-meta-title">${pc.title}</div>
        <div class="exam-meta-sub">Bármelyik feladatnál vagy az egész modulnál generálhatsz új számokat!</div>
      </div>
      <div class="toolbar-right">
        <button class="btn btn-reroll btn-sm" onclick="rerollVisibleSet('${pc.id}')">↻ Teljes modul új számokkal</button>
        <button class="btn btn-sm" onclick="restoreVisibleSet('${pc.id}')">Eredetiek vissza</button>
      </div>
    </div>
    ${jumpStrip}
    ${pc.exercises.map(ex => renderExerciseCard(ex, pc.id)).join('')}
    <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);gap:10px;flex-wrap:wrap;">
      ${prev ? `<button class="btn" onclick="navigate('practice', '${prev.id}')">Előző: ${prev.num}</button>` : '<span></span>'}
      ${next ? `<button class="btn btn-primary" onclick="navigate('practice', '${next.id}')">Következő: ${next.num}</button>` : `<button class="btn btn-primary" onclick="navigate('exam', 'random')">Tovább a Random Vizsgára</button>`}
    </div>
  `;
}

function selectPack2026Chapter(packId, chId) {
  STATE.p2026Ch[packId] = chId;
  saveProgress(true);
  renderApp();
}

function renderPack2026Page(id) {
  const pack = (APP_DATA.PACK_2026 && APP_DATA.PACK_2026[id]) || APP_DATA.PACK_2026.zh_2026_a;

  // Flat pack (2026 ZH A / 2026 ZH B)
  if (pack.exercises) {
    const done = countSolvedInList(pack.exercises);
    return `
      <div class="doc-header">
        <div class="doc-kicker">★ 2026 Kiemelt Anyag · ${pack.date} · ${pack.exercises.length} feladat</div>
        <h1 class="doc-title">${pack.title}</h1>
        <p class="doc-lead">${pack.subtitle}</p>
      </div>
      <div class="exam-toolbar">
        <div>
          <div class="exam-meta-title">${pack.title}</div>
          <div class="exam-meta-sub">Kész: ${done}/${pack.exercises.length} · Minden kártyán külön vagy egyben is generálhatsz új számokat!</div>
        </div>
        <div class="toolbar-right">
          <button class="btn btn-reroll btn-sm" onclick="rerollVisibleSet('${pack.id}')">↻ Teljes ZH új számokkal</button>
          <button class="btn btn-sm" onclick="restoreVisibleSet('${pack.id}')">Eredeti ZH vissza</button>
          <button class="btn btn-secondary btn-sm" onclick="toggleFormulaModal(true)">Segédlet</button>
        </div>
      </div>
      <div class="jump-strip">
        <span class="jump-label">Feladatok sorrendben:</span>
        ${pack.exercises.map(ex => `<button class="jump-btn ${STATE.solved[ex.id] ? 'done' : ''}" id="jbtn_${ex.id}" onclick="document.getElementById('slot_${ex.id}').scrollIntoView({behavior:'smooth'})">${ex.num}.</button>`).join('')}
      </div>
      ${pack.exercises.map(ex => renderExerciseCard(ex, pack.id)).join('')}
      <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);gap:10px;flex-wrap:wrap;">
        ${id === 'zh_2026_b' ? `<button class="btn" onclick="navigate('p2026', 'zh_2026_a')">← 2026 ZH A-csoport</button>` : '<span></span>'}
        ${id === 'zh_2026_a' ? `<button class="btn btn-primary" onclick="navigate('p2026', 'zh_2026_b')">Tovább: 2026 ZH B-csoport →</button>` : `<button class="btn btn-primary" onclick="navigate('p2026', 'gyak_2026')">Tovább: 2026 Nagy Gyakorló →</button>`}
      </div>
    `;
  }

  // Chaptered pack (2026 Gyakorló 1-8, 2026 Integrálás 1-7)
  const curChId = STATE.p2026Ch[id] || pack.chapters[0].id;
  const allTotal = pack.chapters.reduce((s, c) => s + c.exercises.length, 0);
  const allDone = pack.chapters.reduce((s, c) => s + countSolvedInList(c.exercises), 0);
  const showAll = curChId === 'all';
  const activeChapters = showAll ? pack.chapters : [pack.chapters.find(c => c.id === curChId) || pack.chapters[0]];
  const curIdx = showAll ? -1 : pack.chapters.findIndex(c => c.id === activeChapters[0].id);
  const prevCh = curIdx > 0 ? pack.chapters[curIdx - 1] : null;
  const nextCh = (curIdx >= 0 && curIdx < pack.chapters.length - 1) ? pack.chapters[curIdx + 1] : null;
  const visibleEx = activeChapters.flatMap(c => c.exercises);

  return `
    <div class="doc-header">
      <div class="doc-kicker">★ 2026 Kiemelt Anyag · ${pack.date} · ${allTotal} feladat</div>
      <h1 class="doc-title">${pack.title}</h1>
      <p class="doc-lead">${pack.subtitle}</p>
    </div>

    <div class="jump-strip" style="gap:6px;">
      <span class="jump-label" style="width:100%;margin-bottom:4px;">Fejezetek pontos sorrendben (Kész: ${allDone}/${allTotal}):</span>
      ${pack.chapters.map(ch => `
        <button class="jump-btn ${curChId === ch.id ? 'active-chip' : ''}" style="height:auto;padding:5px 9px;font-family:var(--font-sans);font-size:0.78rem;" onclick="selectPack2026Chapter('${id}', '${ch.id}')">${ch.short}</button>
      `).join('')}
      <button class="jump-btn ${showAll ? 'active-chip' : ''}" style="height:auto;padding:5px 9px;font-family:var(--font-sans);font-size:0.78rem;" onclick="selectPack2026Chapter('${id}', 'all')">Összes sorban (${allTotal})</button>
    </div>

    <div class="exam-toolbar">
      <div>
        <div class="exam-meta-title">${showAll ? `Összes fejezet sorban (${allTotal} feladat)` : activeChapters[0].title}</div>
        <div class="exam-meta-sub">Minden egyes feladatnál generálhatsz új számokat (<code>↻ Új számokkal</code>), vagy itt egy kattintással az egész látható sorra!</div>
      </div>
      <div class="toolbar-right">
        <button class="btn btn-reroll btn-sm" onclick="rerollVisibleSet('${id}')">↻ Látható sor új számokkal</button>
        <button class="btn btn-sm" onclick="restoreVisibleSet('${id}')">Eredeti feladatok vissza</button>
        <button class="btn btn-secondary btn-sm" onclick="toggleFormulaModal(true)">Segédlet</button>
      </div>
    </div>

    <div class="jump-strip">
      <span class="jump-label">Ugrás (${visibleEx.length} db):</span>
      ${visibleEx.map(ex => `<button class="jump-btn ${STATE.solved[ex.id] ? 'done' : ''}" id="jbtn_${ex.id}" onclick="document.getElementById('slot_${ex.id}').scrollIntoView({behavior:'smooth'})">${ex.num}</button>`).join('')}
    </div>

    ${activeChapters.map(ch => `
      ${showAll ? `<div class="chapter-header-bar"><h2>${ch.title}</h2><span class="acc-count">${ch.exercises.length} feladat</span></div>` : ''}
      ${ch.exercises.map(ex => renderExerciseCard(ex, id)).join('')}
    `).join('')}

    ${!showAll ? `
      <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);gap:10px;flex-wrap:wrap;">
        ${prevCh ? `<button class="btn" onclick="selectPack2026Chapter('${id}', '${prevCh.id}')">← Előző: ${prevCh.short}</button>` : '<span></span>'}
        ${nextCh ? `<button class="btn btn-primary" onclick="selectPack2026Chapter('${id}', '${nextCh.id}')">Következő: ${nextCh.short} →</button>` : `<button class="btn btn-primary" onclick="navigate('p2026', '${id === 'gyak_2026' ? 'int_2026' : 'zh_2026_a'}')">${id === 'gyak_2026' ? 'Tovább: 2026 Integrálás Gyakorló →' : 'Vissza: 2026 ZH A →'}</button>`}
      </div>
    ` : ''}
  `;
}

function addExtraRandomToModule2026(modId) {
  const mods = getModules2026();
  const m = mods.find(x => x.id === modId);
  if (!m || !m.exercises.length) return;
  const tpl = m.exercises[Math.floor(Math.random() * m.exercises.length)];
  const extraList = EXTRA_MOD26_PROBLEMS[modId] || [];
  const generated = generateVariantForExercise(tpl);
  if (!generated) return;
  generated.num = `RND #${extraList.length + 1}`;
  generated._origId = generated.id;
  extraList.unshift(generated);
  EXTRA_MOD26_PROBLEMS[modId] = extraList;
  const zone = document.getElementById('extra_mod26_' + modId);
  if (!zone) { renderApp(); return; }
  const tmp = document.createElement('div');
  tmp.innerHTML = `<div class="card-slot" id="slot_${generated.id}">${buildExerciseCardInner(generated, generated.id, 'm2026_' + modId, true, true)}</div>`;
  ORIG_EX_MAP[generated.id] = tpl;
  const el = tmp.firstElementChild;
  zone.insertBefore(el, zone.firstChild);
  bindAndRestoreInputs(el);
  renderMathIn(el);
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderModule2026Page(modId) {
  const mods = getModules2026();
  const idx = mods.findIndex(m => m.id === modId);
  const m = mods[idx >= 0 ? idx : 0];
  const prev = idx > 0 ? mods[idx - 1] : null;
  const next = idx < mods.length - 1 ? mods[idx + 1] : null;
  const done = countSolvedInList(m.exercises);
  const extras = EXTRA_MOD26_PROBLEMS[m.id] || [];

  const jumpStrip = `
    <div class="jump-strip">
      <span class="jump-label">Ugrás feladathoz (${m.exercises.length} db):</span>
      ${m.exercises.map(ex => `<button class="jump-btn ${STATE.solved[ex.id] ? 'done' : ''}" id="jbtn_${ex.id}" onclick="document.getElementById('slot_${ex.id}').scrollIntoView({behavior:'smooth'})">${ex.num}</button>`).join('')}
    </div>
  `;

  return `
    <div class="doc-header">
      <div class="doc-kicker">★ 2026 Friss Tematikus Modul · ${m.badge} / ${mods.length} · ${m.source}</div>
      <h1 class="doc-title">${m.title}</h1>
      <p class="doc-lead">A legfrissebb 2026-os feladatsor <strong>${m.short}</strong> témaköre (${m.exercises.length} feladat pontos sorrendben). Minden egyes kártyán generálhatsz új számokat (<code>↻ Új számokkal</code>), átkeverheted a teljes modult, vagy kérhetsz végtelen extra véletlen feladatot ebből a témából!</p>
    </div>

    <div class="exam-toolbar">
      <div>
        <div class="exam-meta-title">${m.badge} · ${m.short} (${done}/${m.exercises.length} kész)</div>
        <div class="exam-meta-sub">Önálló 2026-os témakör-gyakorló végtelen újragenerálással</div>
      </div>
      <div class="toolbar-right">
        <button class="btn btn-primary btn-sm" onclick="addExtraRandomToModule2026('${m.id}')">+ Új random feladat ebből</button>
        <button class="btn btn-reroll btn-sm" onclick="rerollVisibleSet('m2026_${m.id}')">↻ Teljes modul új számokkal</button>
        <button class="btn btn-sm" onclick="restoreVisibleSet('m2026_${m.id}')">Eredetiek vissza</button>
        <button class="btn btn-secondary btn-sm" onclick="toggleFormulaModal(true)">Segédlet</button>
      </div>
    </div>

    ${jumpStrip}

    <div class="extra-rnd-zone" id="extra_mod26_${m.id}">${extras.map(ex => {
      ORIG_EX_MAP[ex.id] = ex;
      return `<div class="card-slot" id="slot_${ex.id}">${buildExerciseCardInner(ex, ex.id, 'm2026_' + m.id, true, false)}</div>`;
    }).join('')}</div>

    ${m.exercises.map(ex => renderExerciseCard(ex, 'm2026_' + m.id)).join('')}

    <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);gap:10px;flex-wrap:wrap;">
      ${prev ? `<button class="btn" onclick="navigate('m2026', '${prev.id}')">← Előző: ${prev.badge} · ${prev.short}</button>` : '<span></span>'}
      ${next ? `<button class="btn btn-primary" onclick="navigate('m2026', '${next.id}')">Következő: ${next.badge} · ${next.short} →</button>` : `<button class="btn btn-primary" onclick="navigate('p2026', 'zh_2026_a')">Tovább: 2026 ZH A-csoport →</button>`}
    </div>
  `;
}

function renderZhPage(id) {
  const ds = APP_DATA.ZH_SETS.find(z => z.id === id) || APP_DATA.ZH_SETS[0];
  return `
    <div class="doc-header">
      <div class="doc-kicker">Valódi SZE Győr Zárthelyi · ${ds.exercises.length} feladat</div>
      <h1 class="doc-title">${ds.title}</h1>
      <p class="doc-lead">${ds.subtitle}</p>
    </div>
    ${ds.exercises.map(ex => renderExerciseCard(ex, ds.id)).join('')}
  `;
}

function getExamById(id) {
  if (id === 'random') {
    if (!STATE.randomExam) STATE.randomExam = generateRandomExam();
    return STATE.randomExam;
  }
  return APP_DATA.PAST_EXAMS.find(e => e.id === id) || APP_DATA.PAST_EXAMS[0];
}

function updateExamScoreBadge(contextKey) {
  const badge = document.getElementById('score_badge_' + contextKey);
  if (!badge) return;
  const exm = getExamById(contextKey);
  if (!exm) return;
  const pDone = exm.problems.filter(p => STATE.solved[p.id]).length;
  const ptsDone = exm.problems.reduce((s, p) => s + (STATE.solved[p.id] ? (p.pts || 10) : 0), 0);
  const ptsMax = exm.problems.reduce((s, p) => s + (p.pts || 10), 0);
  badge.textContent = `Megoldva: ${pDone}/${exm.problems.length} · ${ptsDone}/${ptsMax} p`;
}

function renderExamPage(id) {
  const exm = getExamById(id);
  const pDone = exm.problems.filter(p => STATE.solved[p.id]).length;
  const ptsDone = exm.problems.reduce((s, p) => s + (STATE.solved[p.id] ? (p.pts || 10) : 0), 0);
  const ptsMax = exm.problems.reduce((s, p) => s + (p.pts || 10), 0);

  return `
    <div class="doc-header">
      <div class="doc-kicker">Vizsgafeladatsor · ${exm.date}</div>
      <h1 class="doc-title">${exm.title}</h1>
      <p class="doc-lead">${exm.subtitle}</p>
    </div>

    <div class="exam-toolbar">
      <div>
        <div class="exam-meta-title">${exm.title}</div>
        <div class="exam-meta-sub">90 perces SZE vizsgaszimuláció · Törtek, <code>sqrt</code>, <code>ln</code>, <code>pi</code>, <code>e</code>, <code>inf</code> is beírható!</div>
      </div>
      <div class="toolbar-right">
        <span class="score-readout" id="score_badge_${id}">Megoldva: ${pDone}/${exm.problems.length} · ${ptsDone}/${ptsMax} p</span>
        <span class="timer-readout ${STATE.timerSec < 600 ? 'urgent' : ''}" id="timer-disp">${fmtTime(STATE.timerSec)}</span>
        <button class="btn btn-sm" id="timer-toggle-btn" onclick="toggleTimer()">${STATE.timerRunning ? 'Szünet' : 'Indítás'}</button>
        <button class="btn btn-sm" onclick="resetTimer()">Nullázás</button>
        <button class="btn btn-secondary btn-sm" onclick="toggleFormulaModal(true)">Segédlet</button>
        ${id === 'random' ? `<button class="btn btn-primary btn-sm" onclick="regenerateRandomExam()">Új random vizsga</button>` : `<button class="btn btn-reroll btn-sm" onclick="rerollVisibleSet('${id}')">↻ Vizsga új számokkal</button><button class="btn btn-sm" onclick="restoreVisibleSet('${id}')">Eredeti vissza</button>`}
      </div>
    </div>

    ${exm.problems.map(p => renderExerciseCard(p, id)).join('')}
  `;
}

// -------------------- INFINITE TOPIC RANDOM DRILL PAGE --------------------
function selectDrillTopic(topicId) {
  STATE.drillTopic = topicId;
  STATE.drillProblems = [generateSingleRandomProblem(topicId, 1)];
  saveProgress(true);
  renderApp();
}

function addMoreDrillProblems(count = 1) {
  if (count === 1) {
    STATE.drillProblems = [generateSingleRandomProblem(STATE.drillTopic, 1)];
  } else {
    STATE.drillProblems = Array.from({ length: count }, (_, i) => generateSingleRandomProblem(STATE.drillTopic, i + 1));
  }
  renderApp();
}

function renderDrillPage() {
  if (!STATE.drillProblems.length) {
    STATE.drillProblems = [generateSingleRandomProblem(STATE.drillTopic, 1)];
  }
  const curTopic = RND_TOPICS.find(t => t.id === STATE.drillTopic) || RND_TOPICS[0];

  return `
    <div class="doc-header">
      <div class="doc-kicker">Dinamikus feladatgenerátor · 15 témakör · Végtelen számú új feladat</div>
      <h1 class="doc-title">Végtelen Témakör-specifikus Gyakorló</h1>
      <p class="doc-lead">Válaszd ki, melyik vizsgatípust szeretnéd begyakorolni! Minden kattintásra teljesen új véletlen számokkal, pontos ellenőrzéssel, 3D/2D ábrával és részletes AI-szintű levezetéssel generálódik új feladat.</p>
    </div>

    <div class="jump-strip" style="gap:7px;">
      <span class="jump-label" style="width:100%;margin-bottom:4px;">Válassz témakört:</span>
      ${RND_TOPICS.map(t => `
        <button class="jump-btn ${STATE.drillTopic === t.id ? 'active-chip' : ''}" style="height:auto;padding:5px 9px;font-family:var(--font-sans);font-size:0.78rem;" onclick="selectDrillTopic('${t.id}')">${t.label}</button>
      `).join('')}
    </div>

    <div class="exam-toolbar" style="position:static;">
      <div>
        <div class="exam-meta-title">Aktív témakör: ${curTopic.label}</div>
        <div class="exam-meta-sub">Nyomd meg az „Új véletlen feladat” gombot, ahányszor csak szeretnéd!</div>
      </div>
      <div class="toolbar-right">
        <button class="btn btn-primary" onclick="addMoreDrillProblems(1)">Új véletlen feladat</button>
        <button class="btn btn-secondary" onclick="addMoreDrillProblems(3)">3 feladatból álló sor</button>
      </div>
    </div>

    ${STATE.drillProblems.map(p => renderExerciseCard(p, 'drill')).join('')}
  `;
}

// -------------------- INTERACTIVE 3D FUNCTION LAB --------------------
const LAB_PRESETS_2D = [
  { name: '(x²+y²)·e^(-y) (SZE vizsga)', expr: '(x^2 + y^2)*exp(-y)', x0: 0, y0: 2 },
  { name: 'x³ + y³ - 3xy (nyereg + min)', expr: 'x^3 + y^3 - 3*x*y', x0: 1, y0: 1 },
  { name: 'ln(16 - x² - y²) (körlap)', expr: 'ln(16 - x^2 - y^2)', x0: 1, y0: 2 },
  { name: 'sin(x)·cos(y) (3D hullám)', expr: 'sin(x)*cos(y)', x0: 0.7, y0: 0.5 },
  { name: 'x² - y² (hiperbolikus nyereg)', expr: 'x^2 - y^2', x0: 1, y0: 1 },
  { name: 'x³ + y³ - 3x - 3y (4 krit. pont)', expr: 'x^3 + y^3 - 3*x - 3*y', x0: 1, y0: 1 }
];
const LAB_PRESETS_1D = [
  { name: 'x·e^(-x²) (Vizsga 1)', expr: 'x*exp(-x^2)', tx0: 0.5, a: 0, b: 2 },
  { name: 'x - ln(x+2) (Vizsga 2)', expr: 'x - ln(x+2)', tx0: -1, a: -1, b: 2 },
  { name: 'e^(-0.5x)·cos(3x)+1', expr: 'exp(-0.5*x)*cos(3*x)+1', tx0: 0, a: 0, b: 3 },
  { name: 'x / (x² + 1)', expr: 'x/(x^2+1)', tx0: 0, a: 0, b: 2 },
  { name: 'sqrt(x^2 + 4)', expr: 'sqrt(x^2+4)', tx0: 0, a: 0, b: 2 }
];

function renderLabPage() {
  const L = STATE.lab;
  const is2D = L.mode === '2d_surf';

  return `
    <div class="doc-header">
      <div class="doc-kicker">Interaktív 3D / 2D Analízis Játszótér</div>
      <h1 class="doc-title">3D Függvény-labor</h1>
      <p class="doc-lead">Írj be tetszőleges kétváltozós $z = f(x,y)$ vagy egyváltozós $y = f(x)$ függvényt! A motor valós időben kiszámolja a gradienst ($\\nabla f$), az érintősíkot, a Hesse-determinánst ($D$), a deriváltat, a Taylor-közelítést és a határozott integrált — és 3D-ben szabadon forgathatod!</p>
    </div>

    <div class="lab-panel">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button class="btn ${is2D ? 'btn-primary' : ''}" onclick="setLabMode('2d_surf')">3D Felület: $z = f(x, y)$</button>
        <button class="btn ${!is2D ? 'btn-primary' : ''}" onclick="setLabMode('1d_func')">1-változós: $y = f(x)$ (2D &amp; 3D)</button>
      </div>

      ${is2D ? `
        <div class="input-row">
          <span class="field-label">$f(x, y) =$</span>
          <input type="text" class="math-in expr-in" id="lab_expr2d" value="${L.expr2d}" style="width:320px;" />
          <span class="field-label">$P($</span>
          <input type="text" class="math-in" id="lab_x0" value="${L.x0}" style="width:66px;" />
          <span>,</span>
          <input type="text" class="math-in" id="lab_y0" value="${L.y0}" style="width:66px;" />
          <span class="field-label">$)$</span>
          <button class="btn btn-primary" onclick="updateLabPlot()">Frissítés</button>
        </div>
        <div class="input-row" style="margin-top:8px;">
          <span class="jump-label">SZE minták:</span>
          ${LAB_PRESETS_2D.map((pr, i) => `<button class="jump-btn" style="height:auto;padding:4px 8px;font-family:var(--font-sans);font-size:0.75rem;" onclick="applyLabPreset2D(${i})">${pr.name}</button>`).join('')}
        </div>
      ` : `
        <div class="input-row">
          <span class="field-label">$f(x) =$</span>
          <input type="text" class="math-in expr-in" id="lab_expr1d" value="${L.expr1d}" style="width:280px;" />
          <span class="field-label">$x_0 =$</span>
          <input type="text" class="math-in" id="lab_tx0" value="${L.tx0}" style="width:62px;" />
          <span class="field-label">$\\int_a^b$: $a=$</span>
          <input type="text" class="math-in" id="lab_inta" value="${L.intA}" style="width:58px;" />
          <span class="field-label">$b=$</span>
          <input type="text" class="math-in" id="lab_intb" value="${L.intB}" style="width:58px;" />
          <button class="btn btn-primary" onclick="updateLabPlot()">Frissítés</button>
        </div>
        <div class="input-row" style="margin-top:8px;">
          <span class="jump-label">SZE minták:</span>
          ${LAB_PRESETS_1D.map((pr, i) => `<button class="jump-btn" style="height:auto;padding:4px 8px;font-family:var(--font-sans);font-size:0.75rem;" onclick="applyLabPreset1D(${i})">${pr.name}</button>`).join('')}
        </div>
      `}

      <div class="lab-grid" id="lab-stats"></div>
    </div>

    <div class="viz-panel open">
      <div class="viz-head">
        <span class="viz-title">${is2D ? '3D Felület + Érintősík + Gradiensvektor (±∇f)' : 'Interaktív 2D / 3D Függvény + Érintő + Határozott integrál'}</span>
        <div class="viz-controls">
          <button class="btn btn-sm" id="lab_mode_btn" onclick="switchVizMode('lab_cvs', 'lab_mode_btn')">${is2D ? '2D tartomány / szint' : '3D forgástest'}</button>
          <button class="btn btn-sm" onclick="resetVizCam('lab_cvs')">Kamera alap</button>
        </div>
      </div>
      <canvas class="viz-canvas tall" id="lab_cvs"></canvas>
    </div>
  `;
}

function setLabMode(m) {
  STATE.lab.mode = m;
  saveProgress(true);
  renderApp();
}
function applyLabPreset2D(i) {
  const pr = LAB_PRESETS_2D[i];
  STATE.lab.expr2d = pr.expr; STATE.lab.x0 = pr.x0; STATE.lab.y0 = pr.y0;
  saveProgress(true);
  renderApp();
}
function applyLabPreset1D(i) {
  const pr = LAB_PRESETS_1D[i];
  STATE.lab.expr1d = pr.expr; STATE.lab.tx0 = pr.tx0; STATE.lab.intA = pr.a; STATE.lab.intB = pr.b;
  saveProgress(true);
  renderApp();
}

function updateLabPlot() {
  const L = STATE.lab;
  if (L.mode === '2d_surf') {
    const e = document.getElementById('lab_expr2d');
    const x0El = document.getElementById('lab_x0');
    const y0El = document.getElementById('lab_y0');
    if (e) L.expr2d = e.value.trim() || '(x^2+y^2)*exp(-y)';
    if (x0El) L.x0 = parseNum(x0El.value) || 0;
    if (y0El) L.y0 = parseNum(y0El.value) || 0;
  } else {
    const e = document.getElementById('lab_expr1d');
    const tx = document.getElementById('lab_tx0');
    const ia = document.getElementById('lab_inta');
    const ib = document.getElementById('lab_intb');
    if (e) L.expr1d = e.value.trim() || 'x*exp(-x^2)';
    if (tx) L.tx0 = parseNum(tx.value) || 0;
    if (ia) L.intA = parseNum(ia.value) || 0;
    if (ib) L.intB = parseNum(ib.value) || 2;
  }
  saveProgress(true);
  mountLabVisualization();
}

function mountLabVisualization() {
  const L = STATE.lab;
  const stats = document.getElementById('lab-stats');
  if (L.mode === '2d_surf') {
    const fn = compileExpr2D(L.expr2d);
    if (!fn) {
      if (stats) stats.innerHTML = '<div class="lab-stat"><div class="lab-stat-k">Hiba</div><div class="lab-stat-v">Érvénytelen képlet!</div></div>';
      return;
    }
    const h = 1e-4;
    const x0 = L.x0, y0 = L.y0;
    const z0 = fn(x0, y0);
    const fx = (fn(x0 + h, y0) - fn(x0 - h, y0)) / (2 * h);
    const fy = (fn(x0, y0 + h) - fn(x0, y0 - h)) / (2 * h);
    const fxx = (fn(x0 + h, y0) - 2 * z0 + fn(x0 - h, y0)) / (h * h);
    const fyy = (fn(x0, y0 + h) - 2 * z0 + fn(x0, y0 - h)) / (h * h);
    const fxy = (fn(x0 + h, y0 + h) - fn(x0 + h, y0 - h) - fn(x0 - h, y0 + h) + fn(x0 - h, y0 - h)) / (4 * h * h);
    const D = fxx * fyy - fxy * fxy;
    const gNorm = Math.hypot(fx, fy);
    let clsText = 'Nem stacionárius';
    if (gNorm < 0.05) {
      if (D > 0.01 && fxx > 0) clsText = 'Lokális MINIMUM (D>0, fxx>0)';
      else if (D > 0.01 && fxx < 0) clsText = 'Lokális MAXIMUM (D>0, fxx<0)';
      else if (D < -0.01) clsText = 'NYEREGPONT (D<0)';
      else clsText = 'D ≈ 0 (további vizsgálat)';
    }

    if (stats) {
      stats.innerHTML = `
        <div class="lab-stat"><div class="lab-stat-k">Érték f(P)</div><div class="lab-stat-v">${Number.isFinite(z0) ? z0.toFixed(4) : 'nincs értelmezve'}</div></div>
        <div class="lab-stat"><div class="lab-stat-k">Gradiens ∇f(P)</div><div class="lab-stat-v">${Number.isFinite(fx) && Number.isFinite(fy) ? `(${fx.toFixed(3)}, ${fy.toFixed(3)})` : '—'}</div></div>
        <div class="lab-stat"><div class="lab-stat-k">Hesse-det. D = fxx·fyy − fxy²</div><div class="lab-stat-v">${Number.isFinite(D) ? D.toFixed(3) : '—'} · ${clsText}</div></div>
      `;
    }
    const cx = Math.max(-2, Math.min(2, x0)), cy = Math.max(-2, Math.min(2, y0));
    mountVizCanvas('lab_cvs', {
      kind: 'surface_3d',
      fn,
      xRange: [x0 - 3.2, x0 + 3.2],
      yRange: [y0 - 3.2, y0 + 3.2],
      zCap: 25,
      pointP: Number.isFinite(z0) ? [x0, y0] : null,
      grad: Number.isFinite(fx) && Number.isFinite(fy) && gNorm > 1e-4 ? [fx, fy] : null
    });
  } else {
    const fn = compileExpr1D(L.expr1d);
    if (!fn) {
      if (stats) stats.innerHTML = '<div class="lab-stat"><div class="lab-stat-k">Hiba</div><div class="lab-stat-v">Érvénytelen képlet!</div></div>';
      return;
    }
    const h = 1e-4, x0 = L.tx0;
    const y0 = fn(x0);
    const dy = (fn(x0 + h) - fn(x0 - h)) / (2 * h);
    const d2y = (fn(x0 + h) - 2 * y0 + fn(x0 - h)) / (h * h);
    // Composite Simpson integral on [a, b]
    const a = L.intA, b = L.intB, nS = 100, hs = (b - a) / nS;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < nS; i++) sum += (i % 2 === 0 ? 2 : 4) * fn(a + i * hs);
    const integral = (hs / 3) * sum;

    if (stats) {
      stats.innerHTML = `
        <div class="lab-stat"><div class="lab-stat-k">f(${x0}) és deriváltak</div><div class="lab-stat-v">f=${Number.isFinite(y0) ? y0.toFixed(4) : '—'}, f'=${Number.isFinite(dy) ? dy.toFixed(4) : '—'}, f''=${Number.isFinite(d2y) ? d2y.toFixed(4) : '—'}</div></div>
        <div class="lab-stat"><div class="lab-stat-k">Érintő x₀ = ${x0}-ben</div><div class="lab-stat-v">${Number.isFinite(y0) && Number.isFinite(dy) ? `y = ${y0.toFixed(2)} + (${dy.toFixed(2)})(x - ${x0})` : '—'}</div></div>
        <div class="lab-stat"><div class="lab-stat-k">Simpson-integrál ∫[${a}, ${b}]</div><div class="lab-stat-v">${Number.isFinite(integral) ? integral.toFixed(5) : '—'}</div></div>
      `;
    }
    const xLo = Math.min(x0 - 2.5, a - 1), xHi = Math.max(x0 + 2.5, b + 1);
    mountVizCanvas('lab_cvs', {
      kind: 'func_1d',
      fn,
      fn2: Number.isFinite(y0) && Number.isFinite(dy) ? (x => y0 + dy * (x - x0)) : null,
      fn2Dashed: true,
      shadeInterval: a < b ? [a, b] : null,
      xRange: [xLo, xHi],
      points: Number.isFinite(y0) ? [{ x: x0, y: y0, label: `x₀=${x0}`, color: 'ok' }] : []
    });
  }
}

// -------------------- INPUT BINDING & MAIN RENDER LOOP --------------------
function bindAndRestoreInputs(container) {
  if (!container) return;
  container.querySelectorAll('input.math-in, select.math-sel').forEach(inp => {
    if (inp.id && inp.id.startsWith('lab_')) return;
    if (STATE.inputs[inp.id] !== undefined) inp.value = STATE.inputs[inp.id];
    const handler = () => { STATE.inputs[inp.id] = inp.value; saveProgress(false); };
    inp.addEventListener('input', handler);
    inp.addEventListener('change', handler);
  });
}

function renderApp() {
  CURRENT_EX_MAP = {};
  CURRENT_MCQ_MAP = {};
  ORIG_EX_MAP = {};
  CURRENT_VISIBLE_ORIG_IDS = [];
  ACTIVE_VIZ.clear();
  renderSidebarNav();

  const root = document.getElementById('main-content');
  const { kind, id } = STATE.route;
  let html = '';
  if (kind === 'home') html = renderHome();
  else if (kind === 'p2026') html = renderPack2026Page(id);
  else if (kind === 'm2026') html = renderModule2026Page(id);
  else if (kind === 'lab') html = renderLabPage();
  else if (kind === 'theory') html = renderTheoryPage(id);
  else if (kind === 'practice') html = renderPracticePage(id);
  else if (kind === 'zh') html = renderZhPage(id);
  else if (kind === 'exam') html = renderExamPage(id);
  else if (kind === 'drill') html = renderDrillPage();

  root.innerHTML = `<div class="page-animate">${html}</div>`;
  bindAndRestoreInputs(root);
  renderMathIn(root);
  updateSidebarProgress();

  if (kind === 'theory') {
    const mod = APP_DATA.THEORY.find(t => t.id === id) || APP_DATA.THEORY[0];
    if (mod && mod.demo) {
      setTimeout(() => mountVizCanvas('theory_demo_cvs', mod.demo.spec), 35);
    }
  } else if (kind === 'lab') {
    setTimeout(() => mountLabVisualization(), 35);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function regenerateRandomExam() {
  STATE.randomExam = generateRandomExam();
  resetTimer();
  saveProgress(true);
  renderApp();
}

function toggleFormulaModal(forceState) {
  const modal = document.getElementById('formula-modal');
  const body = document.getElementById('formula-modal-body');
  if (!modal) return;
  const open = typeof forceState === 'boolean' ? forceState : !modal.classList.contains('open');
  if (open && body && !body.dataset.rendered) {
    body.innerHTML = APP_DATA.FORMULA_SHEET_HTML;
    renderMathIn(body);
    body.dataset.rendered = '1';
  }
  modal.classList.toggle('open', open);
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = next === 'dark' ? 'Világos mód' : 'Sötét mód';
  saveProgress(true);
  redrawAllVisibleViz();
}

function resetAllProgress() {
  if (!confirm('Biztosan törlöd az összes mentett kitöltött választ és haladást?')) return;
  STATE.solved = {};
  STATE.inputs = {};
  STATE.mcqChoices = {};
  STATE.mcqChecked = {};
  STATE.stepState = {};
  saveProgress(true);
  renderApp();
}

function toggleDrawer() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}
function closeDrawer() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleFormulaModal(false);
});
window.addEventListener('beforeunload', () => saveProgress(true));

window.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  const curTheme = document.documentElement.getAttribute('data-theme');
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = curTheme === 'dark' ? 'Világos mód' : 'Sötét mód';
  initBgAnimation();
  window._appReady = true;
  renderApp();
});
