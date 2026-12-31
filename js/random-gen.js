// ============================================================
// UNLIMITED PROCEDURAL RANDOM GENERATOR FOR MATHEMATICAL ANALYSIS
// Generates fresh, mathematically verified SZE-style exam & drill problems
// with AI-tutor-grade step-by-step explanations and 3D/2D visualizers!
// ============================================================

const RND_TOPICS = [
  { id: 'seq_radical', label: 'Gyökös / polinomiális határérték' },
  { id: 'seq_e_exp', label: 'e-alak & exponenciális sorozat' },
  { id: 'seq_eps_n', label: 'Monotonitás & ε–N küszöbindex' },
  { id: 'quantifier', label: 'Kvantoros sorozat-jellemzés' },
  { id: 'tangent', label: 'Érintőegyenes & linearizáció' },
  { id: 'sine_transform', label: 'Szinusz / Koszinusz leolvasása ábráról (ZH)' },
  { id: 'taylor', label: 'Taylor-polinom & Lagrange-hiba' },
  { id: 'full_analysis', label: 'Teljes függvényvizsgálat' },
  { id: 'integral_sub', label: 'Integrálás u-helyettesítéssel' },
  { id: 'integral_parts', label: 'Parciális & improprius integrál' },
  { id: 'double_integral', label: 'Kettős integrál (3D térfogat)' },
  { id: 'grad_2d', label: '2-változós tartomány & gradiens (3D)' },
  { id: 'extrema_2d', label: '2-változós szélsőérték & Hesse (3D)' },
  { id: 'optimization', label: 'Szöveges optimalizálás' },
  { id: 'advanced_vec', label: 'Divergencia, rotáció & numerika (3D)' }
];

function makeUid(prefix = 'rnd') {
  return `${prefix}_${Math.floor(10000 + Math.random() * 89999)}`;
}

// 1. Gyökös különbség konjugálása
function genSeqRadical(id, num = 1) {
  const a = randChoice([1, 2, 3, 4, 5]);
  const a2 = a * a;
  if (Math.random() < 0.55) {
    const b = randNonZero(-9, 12);
    const c = randInt(1, 9);
    const ans = new Frac(b, 2 * a);
    return {
      id, num, pts: 6, title: 'Gyökös sorozat határértéke (konjugálás)',
      prompt: `Határozza meg az alábbi sorozat határértékét! $$a_n = \\sqrt{${a2 === 1 ? '' : a2}n^2 ${fmtSigned(b)}n + ${c}} - ${a === 1 ? '' : a}n, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$`,
      type: 'numbers',
      fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: ans.val() }],
      hint: 'Add meg pontos törtként (pl. `3/4`) vagy tizedestörtként!',
      viz: { kind: 'sequence', fn: n => Math.sqrt(a2 * n * n + b * n + c) - a * n, limit: ans.val(), epsBand: 0.12, nStart: 1, nEnd: 28, caption: `aₙ → ${ans.toStr()} (konjugálttal eltűnik az ∞ − ∞ határozatlanság)` },
      steps: [
        { title: '1. Felismerés — Miért határozatlan ez?', body: `Ha $n\\to\\infty$, a négyzetgyök és a $${a === 1 ? '' : a}n$ tag is $+\\infty$-be tart, tehát $\\infty - \\infty$ alakot kapunk. Ilyenkor a gyökös különbség <strong>konjugáltjával</strong> ($\\sqrt{\\dots} + ${a === 1 ? '' : a}n$) bővítünk!`, why: 'Az $(A-B)(A+B) = A^2 - B^2$ azonosság kiejti a gyököt és a legnagyobb fokú $n^2$-es tagot!' },
        { title: '2. Bővítés a konjugálttal és egyszerűsítés', body: `$$a_n = \\frac{(${a2 === 1 ? '' : a2}n^2 ${fmtSigned(b)}n + ${c}) - ${a2 === 1 ? '' : a2}n^2}{\\sqrt{${a2 === 1 ? '' : a2}n^2 ${fmtSigned(b)}n + ${c}} + ${a === 1 ? '' : a}n} = \\frac{${b}n + ${c}}{\\sqrt{${a2 === 1 ? '' : a2}n^2 ${fmtSigned(b)}n + ${c}} + ${a === 1 ? '' : a}n}$$` },
        { title: '3. Osztás a főtaggal ($n$-nel, gyök alatt $n^2$-nel)', body: `Mivel $n > 0$, $\\sqrt{n^2} = n$, így: $$a_n = \\frac{${b} + \\frac{${c}}{n}}{\\sqrt{${a2} ${b < 0 ? '-' : '+'} \\frac{${Math.abs(b)}}{n} + \\frac{${c}}{n^2}} + ${a}}$$`, why: 'Ahogy $n\\to\\infty$, minden $1/n$ és $1/n^2$ tag $0$-hoz tart.' },
        { title: '4. Határértékre áttérés és végeredmény', body: `$$\\lim_{n\\to\\infty} a_n = \\frac{${b}}{\\sqrt{${a2}} + ${a}} = \\frac{${b}}{${a} + ${a}} = \\frac{${b}}{${2 * a}} = \\mathbf{${ans.toTex()}}$$`, why: `Ellenőrzés $n=100$-nál: $a_{100} \\approx ${(Math.sqrt(a2 * 10000 + b * 100 + c) - a * 100).toFixed(4)}$, míg ${ans.toStr()} $\\approx ${ans.val().toFixed(4)}$ ✓!` }
      ]
    };
  } else {
    const b = randInt(2, 10), d = randInt(-6, 4);
    const diff = b - d;
    const c1 = randInt(1, 7), c2 = randInt(1, 7);
    const ans = new Frac(diff, 2 * a);
    return {
      id, num, pts: 6, title: 'Két négyzetgyök különbsége (∞ − ∞)',
      prompt: `Számítsa ki a határértéket! $$a_n = \\sqrt{${a2 === 1 ? '' : a2}n^2 + ${b}n + ${c1}} - \\sqrt{${a2 === 1 ? '' : a2}n^2 ${fmtSigned(d)}n + ${c2}}, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$`,
      type: 'numbers',
      fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: ans.val() }],
      viz: { kind: 'sequence', fn: n => Math.sqrt(a2 * n * n + b * n + c1) - Math.sqrt(a2 * n * n + d * n + c2), limit: ans.val(), epsBand: 0.14, nStart: 1, nEnd: 28 },
      steps: [
        { title: '1. Konjugálttal való bővítés', body: `Bővítsünk a két gyök összegével! A számlálóban a két négyzet különbsége áll: $$(${a2}n^2 + ${b}n + ${c1}) - (${a2}n^2 ${fmtSigned(d)}n + ${c2}) = ${diff}n ${fmtSigned(c1 - c2)}.$$`, why: `Ügyelj az előjelekre a második zárójel kivonásakor: $${b}n - (${d}n) = ${diff}n$!` },
        { title: '2. Osztás $n$-nel és határérték', body: `$$\\lim_{n\\to\\infty} \\frac{${diff} ${c1 - c2 < 0 ? '-' : '+'} \\frac{${Math.abs(c1 - c2)}}{n}}{\\sqrt{${a2} + \\frac{${b}}{n} + \\frac{${c1}}{n^2}} + \\sqrt{${a2} ${d < 0 ? '-' : '+'} \\frac{${Math.abs(d)}}{n} + \\frac{${c2}}{n^2}}} = \\frac{${diff}}{${a} + ${a}} = \\mathbf{${ans.toTex()}}.$$` }
      ]
    };
  }
}

// 2. e-alak vagy Exponenciális dominancia
function genSeqEOrExp(id, num = 2) {
  if (Math.random() < 0.55) {
    const a = randInt(2, 6);
    const c = randNonZero(-5, 5);
    const delta = randNonZero(-4, 5);
    const b = c + delta;
    const d = randInt(2, 6);
    const f = randNonZero(-5, 6);
    const expFrac = new Frac(delta * d, a);
    const ans = Math.exp(expFrac.val());
    return {
      id, num, pts: 6, title: 'e-alakú nevezetes sorozat ($1^\\infty$)',
      prompt: `Számítsa ki a határértéket! $$b_n = \\left(\\frac{${a}n ${fmtSigned(b)}}{${a}n ${fmtSigned(c)}}\\right)^{${d}n ${fmtSigned(f)}}, \\qquad \\lim_{n\\to\\infty} b_n = \\;?$$`,
      type: 'numbers',
      fields: [{ label: '$\\lim_{n\\to\\infty} b_n$', val: ans }],
      hint: `Beírhatod pontosan exponenciálisként, pl. \`e^(${expFrac.toStr()})\` vagy tizedestörtként!`,
      viz: { kind: 'sequence', fn: n => Math.pow((a * n + b) / (a * n + c), d * n + f), limit: ans, epsBand: Math.max(0.08, ans * 0.08), nStart: 3, nEnd: 35, caption: `bₙ → e^(${expFrac.toStr()}) ≈ ${ans.toFixed(3)}` },
      steps: [
        { title: '1. Alap határértékének ellenőrzése', body: `Először nézzük a zárójel belsejét: $\\lim_{n\\to\\infty} \\frac{${a}n ${fmtSigned(b)}}{${a}n ${fmtSigned(c)}} = \\frac{${a}}{${a}} = 1$, a kitevő pedig $${d}n ${fmtSigned(f)} \\to +\\infty$. Tehát ez valóban $1^\\infty$ határozatlan alak!`, why: 'Ha a számláló és nevező főegyütthatója eltérne, NEM $e$-alak lenne (hanem $0$ vagy $+\\infty$!).' },
        { title: '2. Átírás $1 + u_n$ alakra', body: `Írjuk fel a számlálót a nevező segítségével: $${a}n ${fmtSigned(b)} = (${a}n ${fmtSigned(c)}) ${fmtSigned(delta)}$. Így: $$\\frac{${a}n ${fmtSigned(b)}}{${a}n ${fmtSigned(c)}} = 1 ${delta < 0 ? '-' : '+'} \\frac{${Math.abs(delta)}}{${a}n ${fmtSigned(c)}}.$$ Legyen $u_n = \\frac{${delta}}{${a}n ${fmtSigned(c)}} \\to 0$.` },
        { title: '3. Nevezetes határérték ($e$) alkalmazása', body: `Mivel $(1 + u_n)^{1/u_n} \\to e$, a teljes kitevő határértékét az $u_n \\cdot v_n$ szorzat adja: $$\\lim_{n\\to\\infty} u_n \\cdot v_n = \\lim_{n\\to\\infty} \\frac{${delta}(${d}n ${fmtSigned(f)})}{${a}n ${fmtSigned(c)}} = \\frac{${delta * d}}{${a}} = ${expFrac.toTex()}.$$` },
        { title: '4. Végeredmény', body: `$$\\lim_{n\\to\\infty} b_n = \\mathbf{e^{${expFrac.toTex()}}} \\approx ${ans.toFixed(4)}.$$` }
      ]
    };
  } else {
    // Exponenciális dominancia: (c1 * small^n + c2 * B^(k*n + s1)) / (c3 * B^(k*n + s2) + c4 * med^n)
    const baseCfg = randChoice([
      { p1: '3', e1: '2n', B: 9, small: 7, med: 8 },
      { p1: '2', e1: '4n', B: 16, small: 9, med: 12 },
      { p1: '5', e1: '2n', B: 25, small: 16, med: 20 }
    ]);
    const c1 = randNonZero(2, 6), c2 = randNonZero(-5, 5), c3 = randInt(2, 6), c4 = randInt(1, 5);
    const s1 = randChoice([1, 2]), s2 = randChoice([-1, 0, 1]);
    const pBase = Number(baseCfg.p1);
    const numLead = new Frac(c2 * Math.pow(pBase, s1), 1);
    const denLead = s2 >= 0 ? new Frac(c3 * Math.pow(pBase, s2), 1) : new Frac(c3, Math.pow(pBase, -s2));
    const ans = numLead.div(denLead);
    return {
      id, num, pts: 6, title: 'Exponenciális tört határértéke (domináns alap)',
      prompt: `Számítsa ki a határértéket! $$b_n = \\frac{${c1}\\cdot ${baseCfg.small}^n ${c2 < 0 ? '-' : '+'} ${Math.abs(c2)}\\cdot ${baseCfg.p1}^{${baseCfg.e1}+${s1}}}{${c3}\\cdot ${baseCfg.p1}^{${baseCfg.e1}${s2 === 0 ? '' : fmtSigned(s2)}} + ${c4}\\cdot ${baseCfg.med}^n}, \\qquad \\lim_{n\\to\\infty} b_n = \\;?$$`,
      type: 'numbers',
      fields: [{ label: '$\\lim_{n\\to\\infty} b_n$', val: ans.val() }],
      steps: [
        { title: '1. Minden exponenciális tag átírása $c\\cdot B^n$ alakra', body: `Válasszuk le az eltolásokat a kitevőkből és hozzuk közös $n$-edik hatványra:<br>• $${baseCfg.p1}^{${baseCfg.e1}+${s1}} = ${Math.pow(pBase, s1)}\\cdot ${baseCfg.B}^n \\implies$ a főtag együtthatója a számlálóban: $${numLead.toTex()}$.<br>• $${baseCfg.p1}^{${baseCfg.e1}${s2 === 0 ? '' : fmtSigned(s2)}} = ${s2 >= 0 ? Math.pow(pBase, s2) : '\\frac{1}{' + Math.pow(pBase, -s2) + '}'}\\cdot ${baseCfg.B}^n \\implies$ a főtag együtthatója a nevezőben: $${denLead.toTex()}$.`, why: `A három alap $${baseCfg.small}, ${baseCfg.med}, ${baseCfg.B}$ közül messze a legnagyobb a <strong>$${baseCfg.B}$</strong>!` },
        { title: `2. Osztás $${baseCfg.B}^n$-nel és végeredmény`, body: `Mivel $\\left(\\frac{${baseCfg.small}}{${baseCfg.B}}\\right)^n \\to 0$ és $\\left(\\frac{${baseCfg.med}}{${baseCfg.B}}\\right)^n \\to 0$, csak a $${baseCfg.B}^n$ együtthatóinak hányadosa marad: $$\\lim_{n\\to\\infty} b_n = \\frac{${numLead.toTex()}}{${denLead.toTex()}} = \\mathbf{${ans.toTex()}}.$$` }
      ]
    };
  }
}

// 3. Monotonitás, határérték és ε-N küszöbindex
function genSeqEpsN(id, num = 3) {
  const r = randChoice([1, 2, 3, 4]);
  const s = randInt(1, 7);
  const p = randInt(2, 9);
  let q = randNonZero(-7, 9);
  while (p * s - q * r === 0) q++;
  const det = p * s - q * r; // numerator of a_{n+1} - a_n is det / ((r(n+1)+s)(rn+s))
  const isInc = det > 0;
  const A = new Frac(p, r);
  const epsDen = randChoice([100, 500, 1000]);
  const eps = 1 / epsDen;
  // |a_n - p/r| = |(r(pn+q) - p(rn+s)) / (r(rn+s))| = |qr - ps| / (r(rn+s)) = |det| / (r^2 n + r s)
  const absDet = Math.abs(det);
  // absDet / (r^2 n + r s) < 1/epsDen  <=>  r^2 n + r s > absDet * epsDen  <=> n > (absDet*epsDen - r*s) / r^2
  const rhs = (absDet * epsDen - r * s) / (r * r);
  const Nmin = Math.max(1, Math.floor(rhs) + 1);
  const aAtN = (p * Nmin + q) / (r * Nmin + s);
  const errAtN = Math.abs(aAtN - A.val());

  return {
    id, num, pts: 14, title: 'Sorozat monotonitása, határértéke és ε–N küszöbindexe',
    prompt: `Állapítsa meg az $$a_n = \\frac{${p}n ${fmtSigned(q)}}{${r === 1 ? '' : r}n + ${s}} \\quad (n \\ge 1)$$ sorozat monotonitását! Határozza meg a sorozat $A$ határértékét, és adjon meg olyan $N$ küszöbindexet, amelyre $\\forall n \\ge N$ esetén $|a_n - A| < \\frac{1}{${epsDen}}$ teljesül!`,
    type: 'multipart',
    parts: [
      { kind: 'select', label: 'Monotonitás ($n\\ge 1$):', val: isInc ? 'inc' : 'dec', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
      { kind: 'num', label: 'Határérték $A$', val: A.val(), placeholder: `pl. ${A.toStr()}` },
      { kind: 'num', label: 'Küszöbindex $N$ (bármely jó $N\\ge N_{\\min}$)', minValid: Nmin, placeholder: 'egész szám' }
    ],
    viz: { kind: 'sequence', fn: n => (p * n + q) / (r * n + s), limit: A.val(), epsBand: Math.max(0.08, Math.abs((p + q) / (r + s) - A.val()) * 0.25), nStart: 1, nEnd: 30, caption: `aₙ ${isInc ? 'szigorúan nő' : 'szigorúan csökken'} és A = ${A.toStr()}-hez konvergál` },
    steps: [
      { title: '1. Monotonitás bizonyítása ($a_{n+1} - a_n$)', body: `Írjuk fel $a_{n+1}$-et ($n\\mapsto n+1$): $a_{n+1} = \\frac{${p}n ${fmtSigned(p + q)}}{${r === 1 ? '' : r}n + ${r + s}}$.<br>Közös nevezőre hozva: $$a_{n+1} - a_n = \\frac{(${p}n ${fmtSigned(p + q)})(${r === 1 ? '' : r}n + ${s}) - (${p}n ${fmtSigned(q)})(${r === 1 ? '' : r}n + ${r + s})}{(${r === 1 ? '' : r}n + ${r + s})(${r === 1 ? '' : r}n + ${s})} = \\frac{${det}}{(${r === 1 ? '' : r}n + ${r + s})(${r === 1 ? '' : r}n + ${s})}.$$`, why: `Mivel $n\\ge 1$-re a nevező pozitív, a számláló pedig $${det} ${isInc ? '> 0' : '< 0'}$, a sorozat <strong>${isInc ? 'szigorúan monoton növekvő' : 'szigorúan monoton csökkenő'}</strong>!` },
      { title: '2. Határérték ($A$) meghatározása', body: `Osszuk el a számlálót és a nevezőt $n$-nel: $$A = \\lim_{n\\to\\infty} \\frac{${p} ${q < 0 ? '-' : '+'} \\frac{${Math.abs(q)}}{n}}{${r} + \\frac{${s}}{n}} = \\mathbf{${A.toTex()}}.$$` },
      { title: '3. Az $|a_n - A|$ hiba egyszerűsítése', body: `$$|a_n - A| = \\left|\\frac{${p}n ${fmtSigned(q)}}{${r === 1 ? '' : r}n + ${s}} - ${A.toTex()}\\right| = \\left|\\frac{${-det}}{${r * r}n + ${r * s}}\\right| = \\frac{${absDet}}{${r * r}n + ${r * s}}.$$`, why: 'Az $n$-es tagok a számlálóban mindig kiesnek — ha nem estek ki, számolási hibát vétettél!' },
      { title: '4. Az egyenlőtlenség megoldása $n$-re', body: `$$\\frac{${absDet}}{${r * r}n + ${r * s}} < \\frac{1}{${epsDen}} \\iff ${r * r}n + ${r * s} > ${absDet * epsDen} \\iff ${r * r}n > ${absDet * epsDen - r * s} \\iff n > ${rhs.toFixed(2)}.$$ Tehát a legkisebb megfelelő küszöbindex: $\\mathbf{N = ${Nmin}}$!` },
      { title: '5. Számszerű ellenőrzés ($N$ jelentése)', body: `$n = ${Nmin}$ esetén $a_{${Nmin}} \\approx ${aAtN.toFixed(6)}$, így $|a_{${Nmin}} - ${A.toStr()}| \\approx ${errAtN.toFixed(6)} < ${eps}$ ✓! Mivel a sorozat monoton, minden $n \\ge ${Nmin}$ tag még közelebb van $A$-hoz.` }
    ]
  };
}

// 4. Kvantoros sorozat-jellemzés
function genQuantifierSeq(id, num = 4) {
  const bank = [
    {
      formula: '\\exists A\\;\\forall \\varepsilon > 0\\;\\exists N\\;\\forall n \\ge N:\\; |a_n - A| < \\varepsilon',
      ans: 'Minden konvergens sorozat (a konvergencia pontos definíciója)',
      distractors: ['Csak a konstans sorozatok', 'Minden korlátos sorozat', 'Ilyen sorozat nem létezik'],
      why: 'Ez szóról szóra a sorozat határértékének definíciója: létezik $A$, hogy minden $\\varepsilon>0$-hoz van $N$ küszöbindex, ahonnan kezdve minden tag $A$ $\\varepsilon$-környezetébe esik.'
    },
    {
      formula: '\\exists A\\;\\forall \\varepsilon > 0\\;\\forall N\\;\\forall n \\ge N:\\; |a_n - A| < \\varepsilon',
      ans: 'Csak a konstans sorozatok ($a_n = A$ minden $n$-re)',
      distractors: ['Minden konvergens sorozat', 'Minden korlátos sorozat', 'Ilyen sorozat nem létezik'],
      why: 'Mivel $\\forall N$ szerepel (tehát $N=1$-re is igaz!), MINDEN $n$-re és MINDEN $\\varepsilon>0$-ra $|a_n-A|<\\varepsilon$, ami csak $a_n = A$ esetén lehetséges!'
    },
    {
      formula: '\\exists A\\;\\exists \\varepsilon > 0\\;\\forall N\\;\\forall n \\ge N:\\; |a_n - A| < \\varepsilon',
      ans: 'Minden korlátos sorozat',
      distractors: ['Csak a konvergens sorozatok', 'Csak a konstans sorozatok', 'Ilyen sorozat nem létezik'],
      why: 'Létezik egy $A$ középpont és EGY $\\varepsilon$ sugár, hogy a sorozat minden tagja az $(A-\\varepsilon, A+\\varepsilon)$ véges intervallumban van — ez pontosan a korlátosság!'
    },
    {
      formula: '\\exists \\varepsilon > 0\\;\\forall A\\;\\exists N\\;\\forall n \\ge N:\\; |a_n - A| < \\varepsilon',
      ans: 'Ilyen sorozat nem létezik (üres halmaz)',
      distractors: ['Minden konvergens sorozat', 'Csak a konstans sorozatok', 'Minden divergens sorozat'],
      why: 'Válasszuk $A_1 = 0$ és $A_2 = 10\\varepsilon$-t! A két $(A_i - \\varepsilon, A_i + \\varepsilon)$ intervallum diszjunkt, így nagy $n$-re $a_n$ nem lehet egyszerre mindkettőben — ellentmondás!'
    }
  ];
  const pick = randChoice(bank);
  const sh = shuffleWithIdx([pick.ans, ...pick.distractors], 0);
  return {
    id, num, pts: 5, title: 'Kvantoros sorozat-jellemzés (Elméleti csapda)',
    prompt: `Mely $a_n$ valós számsorozatok tesznek eleget az alábbi feltételnek? $$${pick.formula}$$`,
    type: 'mcq',
    ...sh,
    steps: [
      { title: '1. Olvassuk végig a kvantorokat balról jobbra!', body: `A formula: $${pick.formula}$. Hasonlítsd össze a standard konvergencia-definícióval ($\\exists A\\,\\forall\\varepsilon>0\\,\\exists N\\,\\forall n\\ge N$)!`, why: pick.why },
      { title: '2. Helyes válasz', body: `<strong>${pick.ans}</strong>.` }
    ]
  };
}

// 5. Érintőegyenes (adott pontban + linearizáció VAGY párhuzamos érintő)
function genTangentLine(id, num = 5) {
  if (Math.random() < 0.5) {
    // Parallel tangent to f(x) = k / (x + c) with slope m = -k / d^2
    const d = randChoice([1, 2, 3]);
    const mult = randChoice([1, 2, 3]);
    const k = mult * d * d; // so m = -k/d^2 = -mult is clean integer!
    const m = -mult;
    const c = randNonZero(-3, 3);
    const x1 = -c - d, x2 = -c + d; // x2 > x1
    const y2 = k / d; // f(x2) = mult * d
    const b2 = y2 - m * x2;
    const bGiven = randNonZero(-5, 7);
    return {
      id, num, pts: 10, title: 'Adott egyenessel párhuzamos érintők',
      prompt: `Van-e az $f(x) = \\frac{${k}}{x ${fmtSigned(c)}}$ függvény grafikonjának olyan érintője, amely párhuzamos az $y = ${m}x ${fmtSigned(bGiven)}$ egyenessel? Adja meg a két érintési pontot és a nagyobb $x_0$-hoz tartozó érintő egyenletét!`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Kisebb érintési pont $x_1$', val: x1 },
        { kind: 'num', label: 'Nagyobb érintési pont $x_2$', val: x2 },
        { kind: 'expr', label: '$x_2$-beli érintő $y =$', answerExpr: `${m}*x + (${b2})`, domain: [x2 - 2, x2 + 2], placeholder: `pl. ${m}x ${fmtSigned(b2)}` }
      ],
      viz: { kind: 'func_1d', expr: `${k}/(x+(${c}))`, fn2: `${m}*x+(${b2})`, fn2Dashed: true, vAsym: [-c], hAsym: [0], xRange: [-c - 4.5, -c + 4.5], yRange: [-Math.abs(y2) * 2.5, Math.abs(y2) * 2.5], points: [{ x: x2, y: y2, label: `(${x2},${y2})`, color: 'ok' }, { x: x1, y: -y2, label: `(${x1},${-y2})`, color: 'warn' }] },
      steps: [
        { title: '1. A párhuzamosság feltétele', body: `Két egyenes párhuzamos, ha meredekségük megegyezik: $f'(x_0) = ${m}$.<br>Deriváljuk $f(x) = ${k}(x ${fmtSigned(c)})^{-1}$-et: $$f'(x) = -\\frac{${k}}{(x ${fmtSigned(c)})^2}.$$` },
        { title: '2. Az $f\'(x_0) = m$ egyenlet megoldása', body: `$$-\\frac{${k}}{(x_0 ${fmtSigned(c)})^2} = ${m} \\iff (x_0 ${fmtSigned(c)})^2 = ${d * d} \\iff x_0 ${fmtSigned(c)} = \\pm ${d}.$$ Innen a két érintési pont: $\\mathbf{x_1 = ${x1}}$ és $\\mathbf{x_2 = ${x2}}$.`, why: 'Sose felejtsd el a $\\pm$ kettős gyököt négyzetgyökvonáskor!' },
        { title: '3. Érintőegyenes felírása $x_2$-ben', body: `$f(${x2}) = \\frac{${k}}{${d}} = ${y2}$. Az érintő egyenlete: $$y = ${y2} ${m}(x - (${x2})) = \\mathbf{${m}x ${fmtSigned(b2)}}.$$` }
      ]
    };
  } else {
    // Tangent + linear approximation for f(x) = a*ln(x - c) + b*sqrt(x + d) or simpler polynomial + sqrt
    const x0 = randInt(1, 4);
    const r = randChoice([2, 3, 4]); // sqrt(x0 + d) = r -> d = r^2 - x0
    const d = r * r - x0;
    const a = randChoice([2, 4, 6]);
    const b = randChoice([1, 2, 3]);
    // f(x) = a * sqrt(x + d) + b * x^2
    const y0 = a * r + b * x0 * x0;
    const slope = new Frac(a, 2 * r).add(new Frac(2 * b * x0, 1));
    const xEval = +(x0 + 0.1).toFixed(1);
    const approx = y0 + slope.val() * 0.1;
    return {
      id, num, pts: 10, title: 'Érintőegyenes és lineáris közelítés',
      prompt: `Írja fel az $$f(x) = ${a}\\sqrt{x ${fmtSigned(d)}} + ${b === 1 ? '' : b}x^2$$ függvény érintőjét az $x_0 = ${x0}$ pontban, majd adjon ez alapján lineáris közelítést $f(${xEval})$ értékére!`,
      type: 'multipart',
      parts: [
        { kind: 'expr', label: 'Érintő $y =$', answerExpr: `${y0} + (${slope.toStr()})*(x - ${x0})`, domain: [x0 - 0.5, x0 + 1.5], placeholder: 'pl. y0 + m*(x - x0)' },
        { kind: 'num', label: `Közelítés $f(${xEval}) \\approx$`, val: approx }
      ],
      viz: { kind: 'func_1d', expr: `${a}*sqrt(x+(${d})) + ${b}*x^2`, fn2: `${y0} + (${slope.toStr()})*(x-${x0})`, fn2Dashed: true, xRange: [Math.max(-d + 0.1, x0 - 2), x0 + 2], points: [{ x: x0, y: y0, label: `(${x0},${y0})`, color: 'ok' }] },
      steps: [
        { title: '1. Függvényérték az érintési pontban', body: `$f(${x0}) = ${a}\\sqrt{${r * r}} + ${b}\\cdot ${x0}^2 = ${a * r} + ${b * x0 * x0} = \\mathbf{${y0}}$.` },
        { title: '2. Első derivált és meredekség', body: `$f'(x) = \\frac{${a}}{2\\sqrt{x ${fmtSigned(d)}}} + ${2 * b}x$. Behelyettesítve $x_0 = ${x0}$-t: $$f'(${x0}) = \\frac{${a}}{${2 * r}} + ${2 * b * x0} = \\mathbf{${slope.toTex()}}.$$` },
        { title: '3. Érintőegyenes és közelítés', body: `$$y = ${y0} + ${slope.toTex()}(x - ${x0}).$$ Behelyettesítve $x = ${xEval}$-et ($x - x_0 = 0.1$): $$f(${xEval}) \\approx ${y0} + ${slope.toTex()}\\cdot 0.1 \\approx \\mathbf{${approx.toFixed(4)}}.$$` }
      ]
    };
  }
}

// 6. Szinusz és Koszinusz lineáris transzformáltjának leolvasása ábráról (ZH 3. feladat!)
function genSineTransform(id, num = 6) {
  const isCos = Math.random() < 0.5;
  const A = randChoice([2, 3, 4, 5, 6]);
  const D = randInt(-3, 6);
  const sign = randChoice([1, -1]);
  const fMax = D + A, fMin = D - A;

  // Choose clean exam-style period & domain (both integer periods and pi-periods!)
  const mode = randChoice(['sym_int', 'shift_int', 'pi_mode']);
  let xStart, xEnd, T, omegaTex, omegaJs, xStartLabel, xEndLabel;
  if (mode === 'sym_int') {
    const half = randChoice([1, 2, 3, 4]);
    xStart = -half; xEnd = half; T = 2 * half;
    const g = gcdInt(2, T);
    const numP = 2 / g, denP = T / g;
    omegaTex = denP === 1 ? (numP === 1 ? '\\pi' : `${numP}\\pi`) : `\\frac{${numP === 1 ? '' : numP}\\pi}{${denP}}`;
    omegaJs = `(2*pi/${T})`;
  } else if (mode === 'shift_int') {
    T = randChoice([2, 4, 6]);
    xStart = randChoice([-2, -1, 0, 1, 2]);
    xEnd = xStart + T;
    const g = gcdInt(2, T);
    const numP = 2 / g, denP = T / g;
    omegaTex = denP === 1 ? (numP === 1 ? '\\pi' : `${numP}\\pi`) : `\\frac{${numP === 1 ? '' : numP}\\pi}{${denP}}`;
    omegaJs = `(2*pi/${T})`;
  } else {
    // Pi-based period so omega is a clean integer or 1/2!
    const piCfg = randChoice([
      { xs: -Math.PI, xe: Math.PI, T: 2 * Math.PI, oTex: '', oJs: '1', lS: '-π', lE: 'π' },
      { xs: 0, xe: Math.PI, T: Math.PI, oTex: '2', oJs: '2', lS: '0', lE: 'π' },
      { xs: -Math.PI / 2, xe: Math.PI / 2, T: Math.PI, oTex: '2', oJs: '2', lS: '-π/2', lE: 'π/2' },
      { xs: 0, xe: 2 * Math.PI, T: 2 * Math.PI, oTex: '', oJs: '1', lS: '0', lE: '2π' }
    ]);
    xStart = piCfg.xs; xEnd = piCfg.xe; T = piCfg.T;
    omegaTex = piCfg.oTex; omegaJs = piCfg.oJs;
    xStartLabel = piCfg.lS; xEndLabel = piCfg.lE;
  }

  // Note: for symmetric [-a, a], sin(omega*(x - (-a))) = sin(omega*x + pi) = -sin(omega*x)
  // Let's parameterize directly from xStart so:
  // - if !isCos: f(x) = sign*A*sin(omega*(x - xStart)) + D (starts at midline at xStart, goes up if sign>0, down if sign<0)
  // - if isCos:  f(x) = sign*A*cos(omega*(x - xStart)) + D (starts at max if sign>0, min if sign<0)
  const wNum = (2 * Math.PI) / T;
  const fnObj = isCos
    ? (x => sign * A * Math.cos(wNum * (x - xStart)) + D)
    : (x => sign * A * Math.sin(wNum * (x - xStart)) + D);

  const fnName = isCos ? 'cos' : 'sin';
  // Clean simplified formula when xStart is 0 or symmetric (-T/2):
  let exprAns, texAns, altHint;
  if (Math.abs(xStart) < 1e-9) {
    exprAns = `${sign * A}*${fnName}(${omegaJs}*x) + (${D})`;
    texAns = `${sign < 0 ? '-' : ''}${A}\\${fnName}(${omegaTex}x) ${fmtSigned(D)}`;
  } else if (Math.abs(xStart + T / 2) < 1e-9) {
    // Shifting by +T/2 flips the sign of both sin and cos!
    const effSign = -sign;
    exprAns = `${effSign * A}*${fnName}(${omegaJs}*x) + (${D})`;
    texAns = `${effSign < 0 ? '-' : ''}${A}\\${fnName}(${omegaTex}x) ${fmtSigned(D)}`;
  } else {
    exprAns = `${sign * A}*${fnName}(${omegaJs}*(x - (${xStart}))) + (${D})`;
    const xSDisp = xStartLabel || String(xStart);
    texAns = `${sign < 0 ? '-' : ''}${A}\\${fnName}\\left(${omegaTex}(x ${xStart < 0 ? '+' : '-'} ${xSDisp.replace('-', '')})\\right) ${fmtSigned(D)}`;
  }

  const svgHtml = renderTrigGraphSVG({
    fn: fnObj, xStart, xEnd, yMin: fMin, yMax: fMax, xStartLabel, xEndLabel
  });
  const Tdisp = mode === 'pi_mode' ? (Math.abs(T - Math.PI) < 1e-6 ? '\\pi' : '2\\pi') : String(T);
  const wStepTex = omegaTex || '1';

  return {
    id, num, pts: 10, genKind: 'sine_transform',
    title: `${isCos ? 'Koszinusz' : 'Szinusz'}függvény leolvasása ábráról (ZH 3. típus)`,
    prompt: `Az ábrán a ${isCos ? 'koszinusz' : 'szinusz'}függvény lineáris transzformációjával keletkező $f$ függvény egy teljes periódusa látható. Olvasd le az ábráról, mi $f$ képlete!${svgHtml}`,
    type: 'expr',
    answerExpr: exprAns,
    domain: [xStart, xEnd],
    placeholder: isCos ? 'pl. -4*cos(pi/2*x) + 3' : 'pl. -6*sin(pi/2*x) + 3',
    hint: 'Bármely matematikailag ekvivalens `sin(...)` vagy `cos(...)` alak elfogadott (pl. fáziseltolással vagy előjellel)!',
    viz: { kind: 'func_1d', expr: exprAns, hAsym: [D], xRange: [xStart - T * 0.25, xEnd + T * 0.25], yRange: [fMin - 1.5, fMax + 1.5] },
    steps: [
      { title: '1. Amplitúdó és középvonal leolvasása az $y$-tengelyről', body: `Az ábráról $f_{\\max} = ${fMax}$ és $f_{\\min} = ${fMin}$.<br>Amplitúdó: $|A| = \\frac{${fMax} - (${fMin})}{2} = \\mathbf{${A}}$.<br>Középvonal: $D = \\frac{${fMax} + (${fMin})}{2} = \\mathbf{${D}}$.` },
      { title: '2. Periódus ($T$) és körfrekvencia ($\\omega$) az $x$-tengelyről', body: `Egy teljes periódus hossza $T = ${Tdisp}$, ezért $$\\omega = \\frac{2\\pi}{T} = \\mathbf{${wStepTex}}.$$` },
      { title: '3. Alak, előjel és fáziseltolás leolvasása', body: `${isCos
        ? `A görbe a bal végpontban (${xStartLabel || xStart}) <strong>${sign > 0 ? 'maximumról (+cos)' : 'minimumról (−cos)'}</strong> indul`
        : `A görbe a bal végpontban (${xStartLabel || xStart}) a <strong>középvonalról ${sign > 0 ? 'felfelé (+sin)' : 'lefelé (−sin)'}</strong> indul`
      }${Math.abs(xStart + T / 2) < 1e-9 ? `, ezért az origóban ($x=0$) épp az ellenkező fázisban van ($\\sin(\\alpha+\\pi)=-\\sin\\alpha$, $\\cos(\\alpha+\\pi)=-\\cos\\alpha$)` : ''}.<br>Így a keresett képlet: $$f(x) = \\mathbf{${texAns}}.$$`, why: 'Mindig ellenőrizz 2 jellegzetes pontot (pl. a bal végpontot és a negyedperiódust) behelyettesítéssel!' }
    ]
  };
}

// 7. Taylor-polinom + garantált Lagrange-hibabecslés
function genTaylor(id, num = 7) {
  const kind = randChoice(['sqrt', 'ln', 'exp']);
  if (kind === 'sqrt') {
    const r = randChoice([2, 3]); // f(x0) = r
    const a = randChoice([1, 2]);
    const x0 = randChoice([0, 1, 2]);
    const b = r * r - a * x0; // a*x0 + b = r^2
    const dx = randChoice([0.1, 0.2]);
    const xEval = +(x0 + dx).toFixed(2);
    // f(x) = (ax+b)^(1/2)
    // f'(x) = (a/2)(ax+b)^(-1/2) -> a/(2r)
    // f''(x) = -(a^2/4)(ax+b)^(-3/2) -> -a^2/(4 r^3)
    // f'''(x) = (3 a^3 / 8)(ax+b)^(-5/2) (decreasing on [x0, xEval], max at x0!)
    const c0 = new Frac(r, 1);
    const c1 = new Frac(a, 2 * r);
    const c2 = new Frac(-a * a, 8 * r * r * r);
    const t2Expr = `${c0.toStr()} + (${c1.toStr()})*(x - (${x0})) + (${c2.toStr()})*(x - (${x0}))^2`;
    const t2Val = c0.val() + c1.val() * dx + c2.val() * dx * dx;
    const exactVal = Math.sqrt(a * xEval + b);
    const exactErr = Math.abs(exactVal - t2Val);
    const M3 = (3 * Math.pow(a, 3)) / (8 * Math.pow(r, 5));
    const lagBound = (M3 / 6) * Math.pow(dx, 3);

    return {
      id, num, pts: 10, title: 'Másodrendű Taylor-polinom és garantált Lagrange-hiba',
      prompt: `Közelítse az $$f(x) = \\sqrt{${a === 1 ? '' : a}x ${fmtSigned(b)}}$$ függvényt $x_0 = ${x0}$ körül másodrendű Taylor-polinommal ($T_2(x)$), számítsa ki $T_2(${xEval})$ értékét, és adjon garantált felső becslést $|R_2(${xEval})|$-re!`,
      type: 'multipart',
      parts: [
        { kind: 'expr', label: '$T_2(x) =$', answerExpr: t2Expr, domain: [x0 - 0.3, x0 + 0.8], placeholder: 'pl. 2 + x/4 - x^2/64' },
        { kind: 'num', label: `$T_2(${xEval})$`, val: t2Val, tol: 1e-4 },
        { kind: 'num', label: `Felső becslés $|R_2(${xEval})| \\le$`, upperBound: true, exactErr, maxAllowed: lagBound * 3.5, placeholder: `pl. ${lagBound.toPrecision(3)}` }
      ],
      viz: { kind: 'func_1d', expr: `sqrt(${a}*x+(${b}))`, fn2: t2Expr, fn2Dashed: true, xRange: [x0 - 1.5, x0 + 2.5], points: [{ x: x0, y: r, label: `x₀=${x0}`, color: 'ok' }, { x: xEval, y: exactVal, label: `x=${xEval}`, color: 'warn' }] },
      steps: [
        { title: '1. Az első három derivált láncszabállyal', body: `$f(x) = (${a === 1 ? '' : a}x ${fmtSigned(b)})^{1/2}$:<br>• $f'(x) = \\frac{${a}}{2}(${a === 1 ? '' : a}x ${fmtSigned(b)})^{-1/2}$<br>• $f''(x) = -\\frac{${a * a}}{4}(${a === 1 ? '' : a}x ${fmtSigned(b)})^{-3/2}$<br>• $f'''(x) = \\frac{${3 * Math.pow(a, 3)}}{8}(${a === 1 ? '' : a}x ${fmtSigned(b)})^{-5/2}$.` },
        { title: `2. Értékek $x_0 = ${x0}$-ban (ahol gyök alatt $${r * r}$ van!)`, body: `$f(${x0}) = ${r}$, $f'(${x0}) = ${c1.toTex()}$, $f''(${x0}) = ${c2.mul(2).toTex()}$.<br>A $2! = 2$-vel való osztás után: $$T_2(x) = \\mathbf{${r} + ${c1.toTex()}(x ${fmtSigned(-x0)}) ${c2.toTex()}(x ${fmtSigned(-x0)})^2}.$$` },
        { title: `3. Közelítés és tényleges hiba $x = ${xEval}$-ben`, body: `$\\Delta x = ${dx}$, így $T_2(${xEval}) = \\mathbf{${t2Val.toFixed(6)}}$ (pontos érték: $${exactVal.toFixed(6)}$, valódi hiba $\\approx ${exactErr.toExponential(2)}$).` },
        { title: '4. Garantált Lagrange-féle felső becslés', body: `A $[${x0}, ${xEval}]$ intervallumon $|f'''(\\xi)|$ csökkenő, így maximumát $\\xi = ${x0}$-ban veszi fel: $M = \\frac{${3 * Math.pow(a, 3)}}{8\\cdot ${Math.pow(r, 5)}} \\approx ${M3.toFixed(5)}$.<br>$$|R_2(${xEval})| \\le \\frac{M}{3!}(${dx})^3 \\approx \\mathbf{${lagBound.toExponential(3)}}.$$`, why: `Ellenőrzés: a tényleges hiba (${exactErr.toExponential(2)}) kisebb a felső becslésnél (${lagBound.toExponential(2)}) ✓!` }
      ]
    };
  } else if (kind === 'ln') {
    const k = randChoice([1, 2, 3]); // ln(k + x) around x0 = 0
    const dx = randChoice([0.1, 0.2]);
    const c1 = new Frac(1, k), c2 = new Frac(-1, 2 * k * k), c3 = new Frac(1, 3 * k * k * k);
    const t3Expr = `${k === 1 ? '0' : `ln(${k})`} + (${c1.toStr()})*x + (${c2.toStr()})*x^2 + (${c3.toStr()})*x^3`;
    const t3Val = Math.log(k) + c1.val() * dx + c2.val() * dx * dx + c3.val() * dx * dx * dx;
    const exactErr = Math.abs(Math.log(k + dx) - t3Val);
    const lagBound = (6 / (Math.pow(k, 4) * 24)) * Math.pow(dx, 4);
    return {
      id, num, pts: 10, title: 'Harmadrendű Taylor-polinom ($\\ln$) és garantált hiba',
      prompt: `Határozza meg $f(x) = \\ln(${k} + x)$ harmadrendű Taylor-polinomját $x_0 = 0$ körül, és adjon garantált felső becslést a hibára az $x = ${dx}$ pontban!`,
      type: 'multipart',
      parts: [
        { kind: 'expr', label: '$T_3(x) =$', answerExpr: t3Expr, domain: [-0.4, 0.8], placeholder: 'pl. ln(2)+x/2-x^2/8+x^3/24' },
        { kind: 'num', label: `Felső becslés $|R_3(${dx})| \\le$`, upperBound: true, exactErr, maxAllowed: lagBound * 3.5, placeholder: `pl. ${lagBound.toPrecision(3)}` }
      ],
      viz: { kind: 'func_1d', expr: `ln(${k}+x)`, fn2: t3Expr, fn2Dashed: true, xRange: [-k + 0.2, 2.5], points: [{ x: 0, y: Math.log(k), label: 'x₀=0', color: 'ok' }] },
      steps: [
        { title: '1. Deriváltak $k=1..4$-ig', body: `$f'(x)=(${k}+x)^{-1}$, $f''(x)=-(${k}+x)^{-2}$, $f'''(x)=2(${k}+x)^{-3}$, $f^{(4)}(x)=-6(${k}+x)^{-4}$.` },
        { title: '2. Harmadrendű Taylor-polinom', body: `$$T_3(x) = \\mathbf{${k === 1 ? '' : `\\ln(${k}) + `}${c1.toTex()}x ${c2.toTex()}x^2 + ${c3.toTex()}x^3}.$$` },
        { title: '3. Lagrange-hibabecslés', body: `$[0, ${dx}]$-n $|f^{(4)}(\\xi)| = \\frac{6}{(${k}+\\xi)^4} \\le \\frac{6}{${Math.pow(k, 4)}}$.<br>$$|R_3(${dx})| \\le \\frac{6/${Math.pow(k, 4)}}{24}(${dx})^4 = \\mathbf{${lagBound.toExponential(3)}}.$$` }
      ]
    };
  } else {
    const k = randChoice([1, 2, 3]);
    const dx = randChoice([0.1, 0.2]);
    const t3Expr = `1 + ${k}*x + (${k * k}/2)*x^2 + (${k * k * k}/6)*x^3`;
    const t3Val = 1 + k * dx + 0.5 * k * k * dx * dx + (k * k * k / 6) * dx * dx * dx;
    const exactErr = Math.abs(Math.exp(k * dx) - t3Val);
    const M4 = Math.pow(k, 4) * Math.exp(k * dx);
    const lagBound = (M4 / 24) * Math.pow(dx, 4);
    return {
      id, num, pts: 10, title: 'Harmadrendű Maclaurin-polinom ($e^{kx}$) és hiba',
      prompt: `Közelítse az $f(x) = e^{${k === 1 ? '' : k}x}$ függvényt $x_0 = 0$ körül harmadrendű Taylor-polinommal, számítsa ki $T_3(${dx})$-et, és becsülje felül $|R_3(${dx})|$-et!`,
      type: 'multipart',
      parts: [
        { kind: 'expr', label: '$T_3(x) =$', answerExpr: t3Expr, domain: [-0.6, 0.8], placeholder: 'pl. 1 + 2x + 2x^2 + 4/3*x^3' },
        { kind: 'num', label: `$T_3(${dx})$`, val: t3Val, tol: 1e-4 },
        { kind: 'num', label: `Felső becslés $|R_3(${dx})| \\le$`, upperBound: true, exactErr, maxAllowed: lagBound * 4, placeholder: `pl. ${lagBound.toPrecision(3)}` }
      ],
      viz: { kind: 'func_1d', expr: `exp(${k}*x)`, fn2: t3Expr, fn2Dashed: true, xRange: [-1.2, 1.4], points: [{ x: 0, y: 1, label: '(0,1)', color: 'ok' }] },
      steps: [
        { title: '1. Deriváltak $x_0=0$-ban', body: `$f^{(m)}(x) = ${k}^m e^{${k === 1 ? '' : k}x} \\implies f^{(m)}(0) = ${k}^m$.` },
        { title: '2. Harmadrendű Taylor-polinom', body: `$$T_3(x) = 1 + ${k}x + \\frac{${k * k}}{2}x^2 + \\frac{${k * k * k}}{6}x^3.$$ $T_3(${dx}) = \\mathbf{${t3Val.toFixed(6)}}$.` },
        { title: '3. Lagrange-hibabecslés', body: `$[0, ${dx}]$-n $|f^{(4)}(\\xi)| = ${Math.pow(k, 4)}e^{${k}\\xi} \\le ${Math.pow(k, 4)}e^{${(k * dx).toFixed(1)}}$.<br>$$|R_3(${dx})| \\le \\frac{${Math.pow(k, 4)}e^{${(k * dx).toFixed(1)}}}{24}(${dx})^4 \\approx \\mathbf{${lagBound.toExponential(3)}}.$$` }
      ]
    };
  }
}

// 8. Teljes függvényvizsgálat
function genFullAnalysis(id, num = 8) {
  const style = randChoice(['xexp', 'linexp', 'xln', 'rat']);
  if (style === 'xexp') {
    const k = randChoice([1, 2, 3, 4]);
    const xMax = new Frac(1, k), xInf = new Frac(2, k);
    const yMax = 1 / (k * Math.E);
    return {
      id, num, pts: 16, title: `Teljes függvényvizsgálat: $f(x) = x\\cdot e^{-${k === 1 ? '' : k}x}$`,
      prompt: `Végezzen teljes függvényvizsgálatot az $$f(x) = x\\cdot e^{-${k === 1 ? '' : k}x}$$ függvényen! Adja meg a globális maximumhelyet, a maximumértéket és az inflexiós helyet!`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Globális maximumhely $x_{\\max}$', val: xMax.val(), placeholder: `pl. ${xMax.toStr()}` },
        { kind: 'num', label: 'Globális maximumérték', val: yMax, placeholder: `pl. 1/(${k}*e)` },
        { kind: 'num', label: 'Inflexiós hely $x_I$', val: xInf.val(), placeholder: `pl. ${xInf.toStr()}` }
      ],
      viz: {
        kind: 'func_1d', expr: `x*exp(-${k}*x)`, hAsym: [0], xRange: [-0.8 / k, 5 / k], yRange: [-1 / k, 1.5 * yMax],
        points: [
          { x: xMax.val(), y: yMax, label: `max(${xMax.toStr()})`, color: 'ok' },
          { x: xInf.val(), y: xInf.val() * Math.exp(-2), label: `inf(${xInf.toStr()})`, color: 'warn' }
        ]
      },
      steps: [
        { title: '1. Értelmezési tartomány és határértékek', body: `$\\mathcal{D}_f = \\mathbb{R}$. $\\lim_{x\\to -\\infty} f(x) = -\\infty$, $\\lim_{x\\to +\\infty} f(x) = 0^+$ (vízszintes aszimptota $y = 0$).` },
        { title: '2. Első derivált és globális maximum', body: `$$f'(x) = (1 - ${k}x)e^{-${k === 1 ? '' : k}x} = 0 \\implies x = \\mathbf{${xMax.toTex()}}.$$ $(-\\infty, ${xMax.toTex()})$-n nő, $(${xMax.toTex()}, \\infty)$-n csökken $\\implies$ globális maximum: $f(${xMax.toTex()}) = \\mathbf{\\frac{1}{${k === 1 ? '' : k}e}}$. Értékkészlet: $\\mathcal{R}_f = (-\\infty, \\frac{1}{${k === 1 ? '' : k}e}]$.` },
        { title: '3. Második derivált és inflexiós pont', body: `$$f''(x) = ${k}(${k}x - 2)e^{-${k === 1 ? '' : k}x} = 0 \\implies x_I = \\mathbf{${xInf.toTex()}}.$$ Előtte konkáv, utána konvex!` }
      ]
    };
  } else if (style === 'linexp') {
    const k = randChoice([1, 2, 3, 4]);
    return {
      id, num, pts: 16, title: `Teljes függvényvizsgálat: $f(x) = ${k === 1 ? '' : k}x + e^{-${k === 1 ? '' : k}x}$`,
      prompt: `Végezzen teljes függvényvizsgálatot az $$f(x) = ${k === 1 ? '' : k}x + e^{-${k === 1 ? '' : k}x}$$ függvényen! Adja meg a globális minimumhelyet, minimumértéket és konvexitását!`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Globális minimumhely $x_{\\min}$', val: 0 },
        { kind: 'num', label: 'Globális minimumérték $f(x_{\\min})$', val: 1 },
        { kind: 'select', label: 'Konvexitás $\\mathbb{R}$-en:', val: 'convex', options: [{ v: 'convex', t: 'Mindenütt szigorúan konvex (nincs inflexió)' }, { v: 'concave', t: 'Mindenütt konkáv' }, { v: 'both', t: 'Van inflexiós pontja' }] }
      ],
      viz: { kind: 'func_1d', expr: `${k}*x + exp(-${k}*x)`, xRange: [-2 / k, 3 / k], yRange: [0, 5], points: [{ x: 0, y: 1, label: 'glob.min(0,1)', color: 'ok' }] },
      steps: [
        { title: '1. Értelmezési tartomány és határértékek', body: `$\\mathcal{D}_f = \\mathbb{R}$. Mindkét végtelenben $\\lim_{x\\to\\pm\\infty} f(x) = +\\infty$.` },
        { title: '2. Első derivált és globális minimum', body: `$f'(x) = ${k} - ${k}e^{-${k === 1 ? '' : k}x} = ${k}(1 - e^{-${k === 1 ? '' : k}x}) = 0 \\implies x = \\mathbf{0}$.<br>$x<0$-ra $f'<0$ (csökken), $x>0$-ra $f'>0$ (nő) $\\implies$ globális minimum $f(0) = \\mathbf{1}$, $\\mathcal{R}_f = [1, +\\infty)$.` },
        { title: '3. Második derivált', body: `$f''(x) = ${k * k}e^{-${k === 1 ? '' : k}x} > 0$ minden $x\\in\\mathbb{R}$-re $\\implies$ <strong>mindenütt szigorúan konvex</strong>, inflexiós pontja nincs!` }
      ]
    };
  } else if (style === 'xln') {
    const c = randInt(1, 5);
    const xMin = 1 - c;
    return {
      id, num, pts: 16, title: `Teljes függvényvizsgálat: $f(x) = x - \\ln(x + ${c})$`,
      prompt: `Végezzen teljes függvényvizsgálatot az $$f(x) = x - \\ln(x + ${c})$$ függvényen! Adja meg a függőleges aszimptotát, a globális minimumhelyet és a minimumértéket!`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Függőleges aszimptota $x =$', val: -c },
        { kind: 'num', label: 'Globális minimumhely $x_{\\min}$', val: xMin },
        { kind: 'num', label: 'Globális minimumérték $f(x_{\\min})$', val: xMin }
      ],
      viz: { kind: 'func_1d', expr: `x - ln(x+${c})`, vAsym: [-c], xRange: [-c + 0.05, -c + 6], yRange: [xMin - 0.8, xMin + 4.5], points: [{ x: xMin, y: xMin, label: `min(${xMin},${xMin})`, color: 'ok' }] },
      steps: [
        { title: '1. Értelmezési tartomány és aszimptota', body: `$x + ${c} > 0 \\implies \\mathcal{D}_f = (-${c}, +\\infty)$. $\\lim_{x\\to -${c}^+} f(x) = +\\infty$ (függőleges aszimptota: $\\mathbf{x = -${c}}$).` },
        { title: '2. Első és második derivált', body: `$f'(x) = 1 - \\frac{1}{x+${c}} = \\frac{x ${fmtSigned(c - 1)}}{x+${c}} = 0 \\implies \\mathbf{x_{\\min} = ${xMin}}$, ahol $f(${xMin}) = ${xMin} - \\ln(1) = \\mathbf{${xMin}}$.<br>$f''(x) = \\frac{1}{(x+${c})^2} > 0 \\implies$ mindenütt szigorúan konvex, $\\mathcal{R}_f = [${xMin}, +\\infty)$.` }
      ]
    };
  } else {
    const a = randChoice([1, 2, 3]);
    const k = randChoice([2, 4, 6]);
    const yMax = new Frac(k, 2 * a);
    return {
      id, num, pts: 16, title: `Teljes függvényvizsgálat: $f(x) = \\frac{${k}x}{x^2 + ${a * a}}$`,
      prompt: `Végezzen teljes függvényvizsgálatot az $$f(x) = \\frac{${k}x}{x^2 + ${a * a}}$$ függvényen! Adja meg a globális maximumhelyet, a globális maximumértéket és a pozitív inflexiós helyet!`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Globális maximumhely $x_{\\max}$', val: a },
        { kind: 'num', label: 'Globális maximumérték', val: yMax.val(), placeholder: `pl. ${yMax.toStr()}` },
        { kind: 'num', label: 'Pozitív inflexiós hely $x_I > 0$', val: a * Math.sqrt(3), placeholder: `pl. ${a === 1 ? '' : a + '*'}sqrt(3)` }
      ],
      viz: { kind: 'func_1d', expr: `${k}*x/(x^2+${a * a})`, hAsym: [0], xRange: [-4 * a, 4 * a], yRange: [-yMax.val() * 1.4, yMax.val() * 1.4], points: [{ x: a, y: yMax.val(), label: `max(${a},${yMax.toStr()})`, color: 'ok' }, { x: -a, y: -yMax.val(), label: `min(${-a})`, color: 'err' }] },
      steps: [
        { title: '1. Értelmezési tartomány és paritás', body: `$\\mathcal{D}_f = \\mathbb{R}$, páratlan függvény, $\\lim_{x\\to\\pm\\infty} f(x) = 0$.` },
        { title: '2. Első derivált és globális szélsőértékek', body: `$f'(x) = \\frac{${k}(${a * a} - x^2)}{(x^2+${a * a})^2} = 0 \\implies x = \\pm ${a}$.<br>Globális maximum: $x = \\mathbf{${a}}$, $f(${a}) = \\mathbf{${yMax.toTex()}}$; globális minimum: $x = -${a}$, $f(-${a}) = -${yMax.toTex()}$.` },
        { title: '3. Második derivált és inflexiós pontok', body: `$f''(x) = \\frac{${2 * k}x(x^2 - ${3 * a * a})}{(x^2+${a * a})^3} = 0 \\implies x = 0$ és $x = \\pm ${a === 1 ? '' : a}\\sqrt{3}$.` }
      ]
    };
  }
}

// 9. Integrálás u-helyettesítéssel
function genIntegralSub(id, num = 9) {
  const kind = randChoice(['pow', 'cos', 'log']);
  if (kind === 'pow') {
    const m = randChoice([2, 3, 4]);
    const a = randChoice([2, 3, 4]);
    const b = randNonZero(-5, 7);
    const p = randChoice([2, 3, 4, -2, -3]);
    const mult = randChoice([1, 2, 3]);
    const k = mult * a * m;
    const coeff = new Frac(mult, p + 1);
    const ansExpr = `(${coeff.toStr()})*(${a}*x^${m} + (${b}))^(${p + 1})`;
    return {
      id, num, pts: 7, title: 'Integrálás $u$-helyettesítéssel ($\\int f\'\\cdot f^\\alpha$)',
      prompt: `Határozza meg az alábbi határozatlan integrált! $$\\int ${k}x${m - 1 === 1 ? '' : `^{${m - 1}}`}(${a}x^${m} ${fmtSigned(b)})^{${p}}\\,dx = \\;?$$`,
      type: 'antideriv',
      answerExpr: ansExpr,
      domain: [1.4, 2.2],
      hint: 'A `+ C` tetszőleges! Példa szintaxis: `1/4*(2x^3+1)^4 + C`.',
      steps: [
        { title: '1. Az összetett belső kifejezés felismerése', body: `Válasszuk a zárójel belsejét: $u = ${a}x^${m} ${fmtSigned(b)}$.<br>Deriváljuk: $du = ${a * m}x${m - 1 === 1 ? '' : `^{${m - 1}}`}\\,dx$.`, why: `A szorzó tényező $${k}x${m - 1 === 1 ? '' : `^{${m - 1}}`}\\,dx = ${mult}\\,du$ pontosan a belső függvény deriváltjának $${mult}$-szorosa!` },
        { title: '2. Integrálás $u$ szerint és visszahelyettesítés', body: `$$${mult}\\int u^{${p}}\\,du = ${mult}\\cdot\\frac{u^{${p + 1}}}{${p + 1}} + C = \\mathbf{${coeff.toTex()}(${a}x^${m} ${fmtSigned(b)})^{${p + 1}} + C}.$$`, why: 'Ellenőrizd deriválással: a hatványkitevő $(p+1)$ kiejti a nevezőt, a láncszabály pedig visszahozza a belső deriváltat!' }
      ]
    };
  } else if (kind === 'cos') {
    const a = randChoice([2, 3, 4, 5]);
    const b = randNonZero(-5, 6);
    const k = randChoice([2, 4, 6, 8]);
    const coeff = new Frac(k, 2 * a);
    const ansExpr = `(${coeff.toStr()})*sin(${a}*x^2 + (${b}))`;
    return {
      id, num, pts: 7, title: 'Trigonometrikus $u$-helyettesítés',
      prompt: `Határozza meg az alábbi integrált! $$\\int ${k}x\\cos(${a}x^2 ${fmtSigned(b)})\\,dx = \\;?$$`,
      type: 'antideriv',
      answerExpr: ansExpr,
      domain: [0.3, 1.4],
      steps: [
        { title: '1. Helyettesítés: $u = ' + a + 'x^2 ' + fmtSigned(b) + '$', body: `$du = ${2 * a}x\\,dx \\implies ${k}x\\,dx = ${coeff.toTex()}\\,du$.` },
        { title: '2. Alapintegrál és visszahelyettesítés', body: `$$${coeff.toTex()}\\int \\cos(u)\\,du = ${coeff.toTex()}\\sin(u) + C = \\mathbf{${coeff.toTex()}\\sin(${a}x^2 ${fmtSigned(b)}) + C}.$$` }
      ]
    };
  } else {
    const a = randChoice([2, 3, 4]);
    const b = randInt(1, 9);
    const k = randChoice([2, 4, 6, 8]);
    const coeff = new Frac(k, 2 * a);
    const ansExpr = `(${coeff.toStr()})*ln(${a}*x^2 + ${b})`;
    return {
      id, num, pts: 7, title: 'Logaritmikus helyettesítés ($\\int f\'/f = \\ln|f|$)',
      prompt: `Határozza meg az alábbi integrált! $$\\int \\frac{${k}x}{${a}x^2 + ${b}}\\,dx = \\;?$$`,
      type: 'antideriv',
      answerExpr: ansExpr,
      domain: [0.5, 2.2],
      steps: [
        { title: '1. A nevező deriváltjának ellenőrzése', body: `Legyen $u = ${a}x^2 + ${b} > 0$. Ekkor $du = ${2 * a}x\\,dx$, így ${k}x\\,dx = $${coeff.toTex()}\\,du$.` },
        { title: '2. Integrálás és végeredmény', body: `$$${coeff.toTex()}\\int \\frac{1}{u}\\,du = \\mathbf{${coeff.toTex()}\\ln(${a}x^2 + ${b}) + C}.$$` }
      ]
    };
  }
}

// 10. Parciális vagy Improprius integrál
function genIntegralParts(id, num = 10) {
  const kind = randChoice(['improper_exp', 'poly_ln', 'lin_exp']);
  if (kind === 'improper_exp') {
    const k = randChoice([1, 2, 3, 4]);
    const c = randChoice([1, 2, 3, 4]);
    const ans = new Frac(c, k * k);
    return {
      id, num, pts: 8, title: 'Improprius integrál parciális integrálással',
      prompt: `Számítsa ki az alábbi improprius integrált! $$\\int_0^\\infty ${c === 1 ? '' : c}x e^{-${k === 1 ? '' : k}x}\\,dx = \\;?$$`,
      type: 'numbers',
      fields: [{ label: 'Integrál értéke', val: ans.val() }],
      viz: { kind: 'func_1d', expr: `${c}*x*exp(-${k}*x)`, shadeInterval: [0, 5 / k], xRange: [-0.2, 5.2 / k], yRange: [-0.1, (c / (k * Math.E)) * 1.4], caption: `∫₀^∞ ${c === 1 ? '' : c}x·e^(-${k === 1 ? '' : k}x) dx = ${ans.toStr()} (konvergens improprius integrál)` },
      steps: [
        { title: '1. Primitív függvény parciális integrálással', body: `Válasszuk a lineáris tagot deriválásra ($v = ${c === 1 ? '' : c}x \\implies v' = ${c}$), az exponenciálist integrálásra ($u' = e^{-${k === 1 ? '' : k}x} \\implies u = -\\frac{1}{${k}}e^{-${k === 1 ? '' : k}x}$): $$\\int ${c === 1 ? '' : c}x e^{-${k === 1 ? '' : k}x}\\,dx = -\\frac{${c}x}{${k}}e^{-${k === 1 ? '' : k}x} + \\frac{${c}}{${k}}\\int e^{-${k === 1 ? '' : k}x}\\,dx = -\\left(\\frac{${c}x}{${k}} + \\frac{${c}}{${k * k}}\\right)e^{-${k === 1 ? '' : k}x}.$$` },
        { title: '2. Határérték $R\\to\\infty$ és Newton–Leibniz', body: `Mivel $\\lim_{R\\to\\infty} R e^{-${k === 1 ? '' : k}R} = 0$ (az exponenciális legyőzi a polinomot!), a felső határ $0$-t ad.<br>Az alsó határ ($x=0$): $-\\frac{${c}}{${k * k}}\\cdot 1$. Kivonva: $$0 - \\left(-\\frac{${c}}{${k * k}}\\right) = \\mathbf{${ans.toTex()}}.$$` }
      ]
    };
  } else if (kind === 'poly_ln') {
    const p = randChoice([1, 2, 3]);
    const c = randChoice([1, 2, 3, 4]) * (p + 1);
    const q1 = c / (p + 1);
    const q2 = new Frac(q1, p + 1);
    const ansExpr = `${q1}*x^${p + 1}*ln(x) - (${q2.toStr()})*x^${p + 1}`;
    return {
      id, num, pts: 8, title: 'Parciális integrálás: polinom × $\\ln(x)$',
      prompt: `Határozza meg parciális integrálással! $$\\int ${c === 1 ? '' : c}x${p === 1 ? '' : `^{${p}}`}\\ln(x)\\,dx = \\;?$$`,
      type: 'antideriv',
      answerExpr: ansExpr,
      domain: [0.5, 2.5],
      steps: [
        { title: '1. Aranyszabály: Polinom × $\\ln x$ esetén a $\\ln x$-et deriváljuk!', body: `$v = \\ln(x) \\implies v' = \\frac{1}{x}$.<br>$u' = ${c}x${p === 1 ? '' : `^{${p}}`} \\implies u = ${q1 === 1 ? '' : q1}x^{${p + 1}}$.`, why: 'Így a maradék integrálban a $\\frac{1}{x}$ kiejti a hatvány egyik fokát, és tiszta polinom marad!' },
        { title: '2. Parciális formula alkalmazása', body: `$$\\int u'v = uv - \\int uv' = ${q1 === 1 ? '' : q1}x^{${p + 1}}\\ln(x) - \\int ${q1 === 1 ? '' : q1}x^{${p}}\\,dx = \\mathbf{${q1 === 1 ? '' : q1}x^{${p + 1}}\\ln(x) - ${q2.toTex()}x^{${p + 1}} + C}.$$` }
      ]
    };
  } else {
    const a = randChoice([2, 3, 4]), b = randNonZero(-5, 5), k = randChoice([1, 2, 3]);
    const c1 = new Frac(a, k), c0 = new Frac(b, k).sub(new Frac(a, k * k));
    const ansExpr = `((${c1.toStr()})*x + (${c0.toStr()}))*exp(${k}*x)`;
    return {
      id, num, pts: 8, title: 'Parciális integrálás: lineáris × exponenciális',
      prompt: `Határozza meg parciális integrálással! $$\\int (${a}x ${fmtSigned(b)})e^{${k === 1 ? '' : k}x}\\,dx = \\;?$$`,
      type: 'antideriv',
      answerExpr: ansExpr,
      domain: [-1, 1.5],
      steps: [
        { title: '1. Szereposztás: lineárisat deriváljuk, exponenciálist integráljuk', body: `$v = ${a}x ${fmtSigned(b)} \\implies v' = ${a}$; $u' = e^{${k === 1 ? '' : k}x} \\implies u = \\frac{1}{${k}}e^{${k === 1 ? '' : k}x}$.` },
        { title: '2. Kiszámítás és összevonás', body: `$$\\frac{${a}x ${fmtSigned(b)}}{${k}}e^{${k === 1 ? '' : k}x} - \\frac{${a}}{${k}}\\int e^{${k === 1 ? '' : k}x}\\,dx = \\mathbf{\\left(${c1.toTex()}x ${c0.n < 0 ? '' : '+'}${c0.toTex()}\\right)e^{${k === 1 ? '' : k}x} + C}.$$` }
      ]
    };
  }
}

// 11. Kettős integrál (3D térfogat!)
function genDoubleIntegral(id, num = 11) {
  const a = randChoice([1, 2, 3]), b = randChoice([1, 2, 3]);
  const p = randChoice([1, 2, 3]), q = randChoice([1, 2, 3]), r = randChoice([0, 2, 4]);
  // f(x,y) = p*x + q*y + r*x*y on [0,a]x[0,b]
  // int_0^b (p*x + q*y + r*x*y) dy = p*b*x + q*b^2/2 + r*b^2/2 * x
  // int_0^a (...) dx = p*b*a^2/2 + q*b^2*a/2 + r*a^2*b^2/4
  const ans = new Frac(p * b * a * a, 2).add(new Frac(q * b * b * a, 2)).add(new Frac(r * a * a * b * b, 4));
  const fTex = `${p === 1 ? '' : p}x + ${q === 1 ? '' : q}y${r ? ` + ${r}xy` : ''}`;
  const fJs = `${p}*x + ${q}*y${r ? ` + ${r}*x*y` : ''}`;
  return {
    id, num, pts: 10, title: 'Kettős integrál téglalapon (3D térfogat)',
    prompt: `Számítsa ki a kettős integrált a $D = [0, ${a}] \\times [0, ${b}]$ téglalapon! $$I = \\iint_D (${fTex})\\,dx\\,dy$$`,
    type: 'numbers',
    fields: [{ label: '$I = \\iint_D f(x,y)\\,dx\\,dy$', val: ans.val() }],
    viz: { kind: 'double_int_3d', expr: fJs, xRange: [0, a], yRange: [0, b], baseZero: true, caption3D: `3D térfogat z = ${fTex} alatt a [0,${a}]×[0,${b}] téglalapon · V = ${ans.toStr()}` },
    steps: [
      { title: '1. Fubini-tétel — belső integrál $y$ szerint ($x$ konstans!)', body: `$$\\int_0^{${b}} (${fTex})\\,dy = \\left[${p === 1 ? '' : p}xy + \\frac{${q}}{2}y^2 ${r ? `+ \\frac{${r}}{2}xy^2` : ''}\\right]_{y=0}^{y=${b}} = ${p * b}x + ${new Frac(q * b * b, 2).toTex()} ${r ? `+ ${new Frac(r * b * b, 2).toTex()}x` : ''}.$$` },
      { title: '2. Külső integrál $x$ szerint $[0, ' + a + ']$-n', body: `Integráljuk a kapott egyváltozós polinomot $x=0$-tól $x=${a}$-ig: $$I = \\mathbf{${ans.toTex()}} \\approx ${ans.val().toFixed(3)}.$$`, why: 'A 3D nézetben pontosan láthatod a felület alatti térfogatot a $D$ téglalap felett!' }
    ]
  };
}

// 12. Kétváltozós tartomány & gradiens (3D!)
function genGrad2D(id, num = 12) {
  const mode = randChoice(['ln_out', 'ln_in', 'sqrt_lin']);
  const askDir = randChoice(['inc', 'dec']);
  if (mode === 'ln_out') {
    const R = randChoice([2, 3, 4]);
    const px = randChoice([-R, R, R + 1]), py = randChoice([1, 2, -1, -2]);
    const denom = px * px + py * py - R * R;
    const gx = new Frac(2 * px, denom), gy = new Frac(2 * py, denom);
    const target = askDir === 'inc' ? [gx.val(), gy.val()] : [-gx.val(), -gy.val()];
    return {
      id, num, pts: 10, title: 'Kétváltozós értelmezési tartomány és gradiens (3D!)',
      prompt: `Adott az $$f(x,y) = \\ln(x^2 + y^2 - ${R * R})$$ függvény és a $P(${px},\\; ${py})$ pont. Határozza meg $\\nabla f(P)$-t és azt az irányt, amelyben $P$-ből ellépve $f$ értéke a <strong>legjobban ${askDir === 'inc' ? 'nő' : 'csökken'}</strong>!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: `$\\nabla f(${px}, ${py}) =$`, val: [gx.val(), gy.val()] },
        { kind: 'dir2', label: `Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'} iránya`, val: target }
      ],
      hint: 'Az irányvektornál a normált egységvektor és bármely pozitív számszorosa is elfogadott!',
      viz: {
        kind: 'surface_3d', expr: `ln(x^2+y^2-${R * R})`, domainCheck: (x, y) => x * x + y * y > R * R + 0.3,
        xRange: [-R - 3, R + 3], yRange: [-R - 3, R + 3], zCap: 5,
        pointP: [px, py], grad: [gx.val(), gy.val()],
        caption3D: `3D felület z = ln(x²+y²-${R * R}) · Zöld: +∇f, Piros: -∇f · Válts 2D-re a kör külső tartományához!`
      },
      steps: [
        { title: '1. Értelmezési tartomány és belső pont ellenőrzése', body: `Logaritmus miatt $x^2 + y^2 > ${R * R}$ (origó középpontú, $${R}$ sugarú kör külseje).<br>$P(${px},${py})$-ben: $(${px})^2 + (${py})^2 - ${R * R} = ${denom} > 0$, tehát $P$ belső pont ✓!` },
        { title: '2. Parciális deriváltak és gradiens', body: `$f_x = \\frac{2x}{x^2+y^2-${R * R}},\\; f_y = \\frac{2y}{x^2+y^2-${R * R}}$.<br>Behelyettesítve $P(${px},${py})$-t: $$\\nabla f(${px}, ${py}) = \\mathbf{\\left(${gx.toTex()},\\; ${gy.toTex()}\\right)}.$$` },
        { title: `3. Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'} iránya`, body: `A legnagyobb ${askDir === 'inc' ? 'növekedés irányába $+\\nabla f(P)$' : 'csökkenés irányába $-\\nabla f(P)$'} mutat! Egyszerűsített irányvektor: $\\mathbf{(${askDir === 'inc' ? px : -px},\\; ${askDir === 'inc' ? py : -py})}$ (normálva osszuk el $\\sqrt{${px * px + py * py}}$-tel).` }
      ]
    };
  } else if (mode === 'ln_in') {
    const R = randChoice([3, 4, 5]);
    const px = randChoice([-1, 1, 2]), py = randChoice([-2, -1, 1, 2]);
    const denom = R * R - px * px - py * py;
    const gx = new Frac(-2 * px, denom), gy = new Frac(-2 * py, denom);
    const target = askDir === 'inc' ? [gx.val(), gy.val()] : [-gx.val(), -gy.val()];
    return {
      id, num, pts: 10, title: 'Körlapon értelmezett függvény és gradiens (3D!)',
      prompt: `Adott az $$f(x,y) = \\ln(${R * R} - x^2 - y^2)$$ függvény és a $P(${px},\\; ${py})$ pont. Határozza meg $\\nabla f(P)$-t és a <strong>legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'}</strong> irányát!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: `$\\nabla f(${px}, ${py}) =$`, val: [gx.val(), gy.val()] },
        { kind: 'dir2', label: `Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'} iránya`, val: target }
      ],
      viz: {
        kind: 'surface_3d', expr: `ln(${R * R}-x^2-y^2)`, domainCheck: (x, y) => R * R - x * x - y * y > 0.3,
        xRange: [-R - 0.5, R + 0.5], yRange: [-R - 0.5, R + 0.5], zCap: 5,
        pointP: [px, py], grad: [gx.val(), gy.val()]
      },
      steps: [
        { title: '1. Értelmezési tartomány', body: `$x^2+y^2 < ${R * R}$ (nyílt körlap, sugár $R=${R}$). $P$-ben $${R * R} - ${px * px} - ${py * py} = ${denom} > 0$ ✓.` },
        { title: '2. Gradiens $P$-ben', body: `$f_x = \\frac{-2x}{${R * R}-x^2-y^2},\\; f_y = \\frac{-2y}{${R * R}-x^2-y^2} \\implies \\nabla f(${px},${py}) = \\mathbf{\\left(${gx.toTex()},\\; ${gy.toTex()}\\right)}$.` },
        { title: `3. Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'}`, body: `${askDir === 'inc' ? '$+\\nabla f(P)$' : '$-\\nabla f(P)$'} iránya: $\\mathbf{(${askDir === 'inc' ? -px : px},\\; ${askDir === 'inc' ? -py : py})}$ (vagy normálva $\\sqrt{${px * px + py * py}}$-tel).` }
      ]
    };
  } else {
    // f(x,y) = sqrt(ax + by + c) with clean square at P(px, py)
    const a = randChoice([2, 4]), b = randChoice([-4, -2, 2, 4]);
    const px = randInt(-2, 2), py = randInt(-2, 2);
    const r = randChoice([2, 3]); // sqrt value at P
    const c = r * r - a * px - b * py;
    const gx = new Frac(a, 2 * r), gy = new Frac(b, 2 * r);
    const target = askDir === 'inc' ? [a, b] : [-a, -b];
    return {
      id, num, pts: 10, title: 'Félsíkon értelmezett gyökfüggvény és gradiens (3D!)',
      prompt: `Adott az $$f(x,y) = \\sqrt{${a}x ${fmtSigned(b)}y ${fmtSigned(c)}}$$ függvény és a $P(${px},\\; ${py})$ pont. Határozza meg $\\nabla f(P)$-t és a <strong>legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'}</strong> irányát!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: `$\\nabla f(${px}, ${py}) =$`, val: [gx.val(), gy.val()] },
        { kind: 'dir2', label: `Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'} iránya`, val: target }
      ],
      viz: {
        kind: 'surface_3d', expr: `sqrt(${a}*x+(${b})*y+(${c}))`, domainCheck: (x, y) => a * x + b * y + c >= 0,
        xRange: [px - 3, px + 3], yRange: [py - 3, py + 3], zCap: 8,
        pointP: [px, py], grad: [gx.val(), gy.val()]
      },
      steps: [
        { title: '1. Értelmezési tartomány (zárt félsík)', body: `$${a}x ${fmtSigned(b)}y ${fmtSigned(c)} \\ge 0$. $P(${px},${py})$-ben a gyök alatti kifejezés értéke $${r * r} > 0$, így $P$ belső pont ✓.` },
        { title: '2. Gradiens $P$-ben', body: `$f_x = \\frac{${a}}{2\\sqrt{\\dots}} \\implies ${gx.toTex()}$, $f_y = \\frac{${b}}{2\\sqrt{\\dots}} \\implies ${gy.toTex()}$.` },
        { title: `3. Legnagyobb ${askDir === 'inc' ? 'növekedés' : 'csökkenés'}`, body: `Iránya: $\\mathbf{(${target[0]},\\; ${target[1]})}$ (egységvektorra normálva osztva $\\sqrt{${a * a + b * b}}$-tel).` }
      ]
    };
  }
}

// 13. Kétváltozós szélsőértékek & Hesse-mátrix (3D!)
function genExtrema2D(id, num = 13) {
  const kind = randChoice(['cubic_4pts', 'exp_saddle', 'quad_bowl']);
  if (kind === 'cubic_4pts') {
    const a = randChoice([1, 2]), b = randChoice([1, 2]);
    // f(x,y) = x^3 + y^3 - 3a^2 x - 3b^2 y -> crit: (±a, ±b)
    // fxx = 6x, fxy = 0, fyy = 6y -> D = 36xy
    // (a, b): min, (-a,-b): max, (a,-b) and (-a,b): saddles!
    const fMin = -2 * Math.pow(a, 3) - 2 * Math.pow(b, 3);
    return {
      id, num, pts: 12, title: 'Kétváltozós szélsőértékek Hesse-mátrixszal (3D!)',
      prompt: `Határozza meg az $$f(x,y) = x^3 + y^3 - ${3 * a * a}x - ${3 * b * b}y$$ függvény lokális minimumhelyét, lokális maximumhelyét és a lokális minimumértéket!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: 'Lokális minimumhely', val: [a, b] },
        { kind: 'vec2', label: 'Lokális maximumhely', val: [-a, -b] },
        { kind: 'num', label: 'Lokális minimumérték', val: fMin }
      ],
      viz: {
        kind: 'surface_3d', expr: `x^3 + y^3 - ${3 * a * a}*x - ${3 * b * b}*y`,
        xRange: [-a - 1.3, a + 1.3], yRange: [-b - 1.3, b + 1.3], zCap: 35,
        critPoints: [
          { x: a, y: b, kind: 'min', label: `MIN(${a},${b})` },
          { x: -a, y: -b, kind: 'max', label: `MAX(${-a},${-b})` },
          { x: a, y: -b, kind: 'saddle', label: `NYEREG(${a},${-b})` },
          { x: -a, y: b, kind: 'saddle', label: `NYEREG(${-a},${b})` }
        ]
      },
      steps: [
        { title: '1. Stacionárius pontok ($f_x = 0, f_y = 0$)', body: `$f_x = 3x^2 - ${3 * a * a} = 0 \\implies x = \\pm ${a}$.<br>$f_y = 3y^2 - ${3 * b * b} = 0 \\implies y = \\pm ${b}$.<br>A 4 kritikus pont: $(${a},${b}),\\; (-${a},-${b}),\\; (${a},-${b}),\\; (-${a},${b})$.` },
        { title: '2. Hesse-mátrix és determináns', body: `$f_{xx} = 6x,\\; f_{xy} = 0,\\; f_{yy} = 6y \\implies D(x,y) = 36xy$.` },
        { title: '3. Osztályozás minden pontban', body: `• <strong>$(${a}, ${b})$:</strong> $D = ${36 * a * b} > 0, f_{xx} = ${6 * a} > 0 \\implies$ <strong>lokális minimum</strong>, értéke $f(${a},${b}) = \\mathbf{${fMin}}$.<br>• <strong>$(-${a}, -${b})$:</strong> $D = ${36 * a * b} > 0, f_{xx} = ${-6 * a} < 0 \\implies$ <strong>lokális maximum</strong>, értéke $${-fMin}$.<br>• $(${a},-${b})$ és $(-${a},${b})$: $D < 0 \\implies$ <strong>nyeregpontok</strong>!` }
      ]
    };
  } else if (kind === 'exp_saddle') {
    const k = randChoice([1, 2]);
    // f(x,y) = (x^2 + y^2) * e^(-k*y) -> fx = 2x e^(-ky) = 0 -> x=0; fy = (2y - k(x^2+y^2)) e^(-ky) = 0 -> y(2 - ky) = 0 -> y=0, y=2/k
    const ys = 2 / k;
    return {
      id, num, pts: 12, title: 'Exponenciális kétváltozós függvény szélsőértékei (3D!)',
      prompt: `Határozza meg az $$f(x,y) = (x^2 + y^2)e^{-${k === 1 ? '' : k}y}$$ függvény lokális minimumhelyét és nyeregpontját!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: 'Lokális minimumhely', val: [0, 0] },
        { kind: 'vec2', label: 'Nyeregpont', val: [0, ys] }
      ],
      viz: {
        kind: 'surface_3d', expr: `(x^2+y^2)*exp(-${k}*y)`,
        xRange: [-2, 2], yRange: [-0.6, ys + 1.5], zCap: 7,
        critPoints: [{ x: 0, y: 0, kind: 'min', label: 'MIN(0,0)' }, { x: 0, y: ys, kind: 'saddle', label: `NYEREG(0,${ys})` }]
      },
      steps: [
        { title: '1. Kritikus pontok', body: `$f_x = 2xe^{-${k === 1 ? '' : k}y} = 0 \\implies x = 0$.<br>$f_y = (2y - ${k === 1 ? '' : k}(x^2+y^2))e^{-${k === 1 ? '' : k}y} = 0 \\xrightarrow{x=0} y(2 - ${k === 1 ? '' : k}y) = 0 \\implies y = 0$ vagy $y = ${ys}$.` },
        { title: '2. Hesse-osztályozás', body: `$f_{xx} = 2e^{-${k === 1 ? '' : k}y},\\; f_{xy} = -${2 * k}xe^{-${k === 1 ? '' : k}y},\\; f_{yy}(0,y) = (2 - ${4 * k}y + ${k * k}y^2)e^{-${k === 1 ? '' : k}y}$.<br>• $(0,0)$-ban: $f_{xx}=2, f_{yy}=2 \\implies D = 4 > 0 \\implies$ <strong>lokális (sőt globális!) minimum</strong> ($f=0$).<br>• $(0,${ys})$-ben: $f_{xx}=2e^{-2} > 0, f_{yy}=-2e^{-2} < 0 \\implies D < 0 \\implies$ <strong>nyeregpont</strong>!` }
      ]
    };
  } else {
    // Clean shifted paraboloid (x - h)^2 + (y - v)^2 + c or negative
    const h = randNonZero(-4, 4), v = randNonZero(-4, 4);
    const s = randChoice([1, -1]);
    const c0 = randInt(-5, 5);
    // s*(x^2 + y^2 - 2hx - 2vy) + c0 -> at (h,v), value is c0 - s*(h^2+v^2)
    const fExt = c0 - s * (h * h + v * v);
    const exprJs = `${s}*(x^2 + y^2 - ${2 * h}*x - ${2 * v}*y) + (${c0})`;
    const exprTex = `${s < 0 ? '-' : ''}x^2 ${s < 0 ? '-' : '+'} y^2 ${fmtSigned(-2 * s * h)}x ${fmtSigned(-2 * s * v)}y ${fmtSigned(c0)}`;
    return {
      id, num, pts: 12, title: 'Másodfokú felület globális szélsőértéke (3D!)',
      prompt: `Határozza meg az $$f(x,y) = ${exprTex}$$ függvény szélsőértékének helyét, típusát és értékét!`,
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: 'Szélsőérték helye $(x_0, y_0)$', val: [h, v] },
        { kind: 'select', label: 'Típusa:', val: s > 0 ? 'min' : 'max', options: [{ v: 'min', t: 'Globális minimum' }, { v: 'max', t: 'Globális maximum' }, { v: 'saddle', t: 'Nyeregpont' }] },
        { kind: 'num', label: 'Szélsőérték $f(x_0, y_0)$', val: fExt }
      ],
      viz: {
        kind: 'surface_3d', expr: exprJs, xRange: [h - 3, h + 3], yRange: [v - 3, v + 3], zCap: 50,
        critPoints: [{ x: h, y: v, kind: s > 0 ? 'min' : 'max', label: `${s > 0 ? 'MIN' : 'MAX'}(${h},${v})` }]
      },
      steps: [
        { title: '1. Stacionárius pont', body: `$f_x = ${2 * s}x ${fmtSigned(-2 * s * h)} = 0 \\implies x = ${h}$; $f_y = ${2 * s}y ${fmtSigned(-2 * s * v)} = 0 \\implies y = ${v}$.` },
        { title: '2. Hesse-mátrix és teljes négyzetté alakítás', body: `$f_{xx} = ${2 * s},\\; f_{xy} = 0,\\; f_{yy} = ${2 * s} \\implies D = 4 > 0$, $f_{xx} ${s > 0 ? '> 0' : '< 0'}$.<br>Teljes négyzetté alakítva: $f(x,y) = ${s < 0 ? '-' : ''}((x ${fmtSigned(-h)})^2 + (y ${fmtSigned(-v)})^2) ${fmtSigned(fExt)}$, tehát <strong>globális ${s > 0 ? 'minimum' : 'maximum'}</strong>, értéke $\\mathbf{${fExt}}$!` }
      ]
    };
  }
}

// 14. Szöveges optimalizálás (plakát / kert / torta)
function genOptimization(id, num = 14) {
  const style = randChoice(['poster', 'fence', 'cake']);
  if (style === 'poster') {
    const mSide = randChoice([1, 2]); // each side -> 2*mSide total
    const mVertSum = randChoice([3, 4, 6]); // top+bottom sum
    const k = randChoice([2, 3, 4, 5]);
    // Choose x_opt cleanly: T(x) = (x + 2*mSide)(A/x + mVertSum) -> T'(x) = mVertSum - 2*mSide*A/x^2 = 0 -> x^2 = 2*mSide*A / mVertSum
    // Pick xOpt = 2*mSide * k, yOpt = mVertSum * k -> A = xOpt * yOpt!
    const xOpt = 2 * mSide * k;
    const yOpt = mVertSum * k;
    const A = xOpt * yOpt;
    const totW = xOpt + 2 * mSide;
    const totH = yOpt + mVertSum;
    const tMin = totW * totH;
    const mTop = Math.floor(mVertSum / 2), mBot = mVertSum - mTop;
    return {
      id, num, pts: 14, title: 'Szöveges optimalizálás: hirdetési plakát margókkal',
      prompt: `Egy téglalap alakú plakát hasznos területe $${A}\\text{ dm}^2$. A bal és jobb oldalon $${mSide}\\text{–}${mSide}\\text{ dm}$, felül $${mTop}\\text{ dm}$, alul $${mBot}\\text{ dm}$ üres margót hagyunk. Milyen <strong>teljes</strong> plakátméretek (dm) esetén minimális az összterület, és mennyi $T_{\\min}$?`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Teljes szélesség (dm)', val: totW },
        { kind: 'num', label: 'Teljes magasság (dm)', val: totH },
        { kind: 'num', label: 'Minimális összterület $T_{\\min}$ ($\\text{dm}^2$)', val: tMin }
      ],
      viz: { kind: 'func_1d', expr: `(x+${2 * mSide})*(${A}/x+${mVertSum})`, xRange: [Math.max(1, xOpt * 0.35), xOpt * 2.2], points: [{ x: xOpt, y: tMin, label: `min(x=${xOpt}, T=${tMin})`, color: 'ok' }] },
      steps: [
        { title: '1. Kényszerfeltétel és célfüggvény', body: `Hasznos rész: $xy = ${A} \\implies y = \\frac{${A}}{x}$. Teljes méretek: $(x + ${2 * mSide})$ és $(y + ${mVertSum})$. $$T(x) = (x + ${2 * mSide})\\left(\\frac{${A}}{x} + ${mVertSum}\\right) = ${A + 2 * mSide * mVertSum} + ${mVertSum}x + \\frac{${2 * mSide * A}}{x}.$$` },
        { title: '2. Deriválás és kritikus pont', body: `$$T'(x) = ${mVertSum} - \\frac{${2 * mSide * A}}{x^2} = 0 \\implies x^2 = ${xOpt * xOpt} \\implies x = ${xOpt}\\text{ dm}, \\quad y = ${yOpt}\\text{ dm}.$$` },
        { title: '3. Globális minimum igazolása és teljes méretek', body: `$T''(x) = \\frac{${4 * mSide * A}}{x^3} > 0$ ($x>0$) és $\\lim_{x\\to 0^+} T = \\lim_{x\\to\\infty} T = +\\infty \\implies$ globális minimum!<br>Teljes plakát: $\\mathbf{${totW}\\text{ dm} \\times ${totH}\\text{ dm}}$, $T_{\\min} = \\mathbf{${tMin}\\text{ dm}^2}$.` }
      ]
    };
  } else if (style === 'fence') {
    const k = randChoice([5, 6, 8, 10, 12]);
    // Area A = 2*k^2, fence K = x + 2y with xy = A -> K(y) = A/y + 2y -> K'(y) = -A/y^2 + 2 = 0 -> y = k, x = 2k, Kmin = 4k!
    const A = 2 * k * k;
    return {
      id, num, pts: 14, title: 'Szöveges optimalizálás: fal melletti kert kerítése',
      prompt: `Egy téglalap alakú, $${A}\\text{ m}^2$ területű kertet az egyik oldalán fal határol (oda nem kell kerítés), a másik három oldalra kerítést építünk. Milyen fal menti ($x$) és rá merőleges ($y$) oldalhosszak esetén minimális a kerítés hossza ($K_{\\min}$)?`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Fal menti oldal $x$ (m)', val: 2 * k },
        { kind: 'num', label: 'Merőleges oldal $y$ (m)', val: k },
        { kind: 'num', label: 'Minimális kerítéshossz $K_{\\min}$ (m)', val: 4 * k }
      ],
      viz: { kind: 'func_1d', expr: `${A}/x + 2*x`, xRange: [k * 0.3, k * 2.5], points: [{ x: k, y: 4 * k, label: `min(y=${k}, K=${4 * k})`, color: 'ok' }] },
      steps: [
        { title: '1. Kényszer és célfüggvény', body: `$xy = ${A} \\implies x = \\frac{${A}}{y}$. A kerítés hossza: $K(y) = \\frac{${A}}{y} + 2y\\;(y>0)$.` },
        { title: '2. Deriválás és globális minimum', body: `$K'(y) = -\\frac{${A}}{y^2} + 2 = 0 \\implies y^2 = ${k * k} \\implies \\mathbf{y = ${k}\\text{ m}},\\; \\mathbf{x = ${2 * k}\\text{ m}}$.<br>$K''(y) = \\frac{${2 * A}}{y^3} > 0$, mindkét szélen $\\to +\\infty \\implies K_{\\min} = \\mathbf{${4 * k}\\text{ m}}$.` }
      ]
    };
  } else {
    // Open-top square-base box/cake with fixed surface area S = 3 * a0^2 -> max volume!
    // a^2 + 4ah = S -> h = (S - a^2)/(4a) -> V(a) = S*a/4 - a^3/4 -> V'(a) = (S - 3a^2)/4 = 0 -> a = a0, h = a0/2, Vmax = a0^3 / 2!
    const a0 = randChoice([6, 8, 10, 12, 16, 20]);
    const S = 3 * a0 * a0;
    const h0 = a0 / 2;
    const vMax = (a0 * a0 * h0);
    return {
      id, num, pts: 14, title: 'Szöveges optimalizálás: csokimázas négyzet alapú hasáb',
      prompt: `Egy négyzet alapú hasáb alakú doboznak (tortának) az oldalát és tetejét vonjuk be (az alját NEM), összesen $${S}\\text{ cm}^2$ felületre elegendő anyaggal. Milyen alapél ($a$) és magasság ($h$) esetén maximális a térfogata ($V_{\\max}$)?`,
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Alapél $a$ (cm)', val: a0 },
        { kind: 'num', label: 'Magasság $h$ (cm)', val: h0 },
        { kind: 'num', label: 'Maximális térfogat $V_{\\max}$ ($\\text{cm}^3$)', val: vMax }
      ],
      viz: { kind: 'func_1d', expr: `${S / 4}*x - x^3/4`, xRange: [0, Math.sqrt(S)], points: [{ x: a0, y: vMax, label: `max(a=${a0}, V=${vMax})`, color: 'ok' }] },
      steps: [
        { title: '1. Felület-kényszer és térfogatfüggvény', body: `$a^2 + 4ah = ${S} \\implies h = \\frac{${S} - a^2}{4a}$.<br>$$V(a) = a^2 h = \\frac{${S}}{4}a - \\frac{a^3}{4}, \\quad a\\in(0, \\sqrt{${S}}).$$` },
        { title: '2. Deriválás és globális maximum', body: `$V'(a) = \\frac{${S} - 3a^2}{4} = 0 \\implies a^2 = ${a0 * a0} \\implies \\mathbf{a = ${a0}\\text{ cm}},\\; \\mathbf{h = ${h0}\\text{ cm}}$.<br>$V''(a) = -\\frac{3}{2}a < 0$ (szigorúan konkáv) és végeken $V=0 \\implies$ globális maximum: $V_{\\max} = \\mathbf{${vMax}\\text{ cm}^3}$!` }
      ]
    };
  }
}

// 15. Haladó tematika: Divergencia & Rotáció 3D vektormezőn
function genAdvancedVec(id, num = 15) {
  const c1 = randNonZero(-3, 3), c2 = randNonZero(-3, 3), c3 = randNonZero(-3, 3);
  const px = randInt(1, 3), py = randInt(1, 3), pz = randInt(1, 3);
  // F = (c1*x^2*y, c2*y*z, c3*x*z^2)
  // div = 2*c1*x*y + c2*z + 2*c3*x*z
  // rot = (0 - c2*y, 0 - c3*z^2, 0 - c1*x^2)
  const divVal = 2 * c1 * px * py + c2 * pz + 2 * c3 * px * pz;
  const rx = -c2 * py, ry = -c3 * pz * pz, rz = -c1 * px * px;
  return {
    id, num, pts: 10, title: 'Divergencia és rotáció 3D vektormezőn (12–14. hét)',
    prompt: `Adott a $$\\mathbf{F}(x,y,z) = (${c1}x^2 y,\\; ${c2}y z,\\; ${c3}x z^2)$$ 3D vektormező. Számítsa ki $\\operatorname{div}\\mathbf{F}(${px}, ${py}, ${pz})$ és $\\operatorname{rot}\\mathbf{F}(${px}, ${py}, ${pz})$ értékét!`,
    type: 'numbers',
    fields: [
      { label: '$\\operatorname{div}\\mathbf{F}$', val: divVal },
      { label: '$(\\operatorname{rot}\\mathbf{F})_x$', val: rx },
      { label: '$(\\operatorname{rot}\\mathbf{F})_y$', val: ry },
      { label: '$(\\operatorname{rot}\\mathbf{F})_z$', val: rz }
    ],
    viz: {
      kind: 'vector_field_3d',
      fieldFn: (x, y, z) => [c1 * x * x * y * 0.25, c2 * y * z * 0.25, c3 * x * z * z * 0.25],
      caption: `3D vektormező F = (${c1}x²y, ${c2}yz, ${c3}xz²) (forgasd egérrel!)`
    },
    steps: [
      { title: '1. Divergencia ($\\partial P/\\partial x + \\partial Q/\\partial y + \\partial R/\\partial z$)', body: `$\\operatorname{div}\\mathbf{F} = ${2 * c1}xy ${fmtSigned(c2)}z ${fmtSigned(2 * c3)}xz$.<br>Behelyettesítve $(${px},${py},${pz})$-t: $${2 * c1 * px * py} ${fmtSigned(c2 * pz)} ${fmtSigned(2 * c3 * px * pz)} = \\mathbf{${divVal}}$.` },
      { title: '2. Rotáció ($\\nabla \\times \\mathbf{F}$)', body: `• $R_y - Q_z = 0 - (${c2}y) = ${-c2}y \\xrightarrow{P} \\mathbf{${rx}}$<br>• $P_z - R_x = 0 - (${c3}z^2) = ${-c3}z^2 \\xrightarrow{P} \\mathbf{${ry}}$<br>• $Q_x - P_y = 0 - (${c1}x^2) = ${-c1}x^2 \\xrightarrow{P} \\mathbf{${rz}}$.` }
    ]
  };
}

function generateSingleRandomProblem(topicId, num = 1) {
  const id = makeUid('drill_' + topicId);
  switch (topicId) {
    case 'seq_radical': return genSeqRadical(id, num);
    case 'seq_e_exp': return genSeqEOrExp(id, num);
    case 'seq_eps_n': return genSeqEpsN(id, num);
    case 'quantifier': return genQuantifierSeq(id, num);
    case 'tangent': return genTangentLine(id, num);
    case 'sine_transform': return genSineTransform(id, num);
    case 'taylor': return genTaylor(id, num);
    case 'full_analysis': return genFullAnalysis(id, num);
    case 'integral_sub': return genIntegralSub(id, num);
    case 'integral_parts': return genIntegralParts(id, num);
    case 'double_integral': return genDoubleIntegral(id, num);
    case 'grad_2d': return genGrad2D(id, num);
    case 'extrema_2d': return genExtrema2D(id, num);
    case 'optimization': return genOptimization(id, num);
    case 'advanced_vec': return genAdvancedVec(id, num);
    default: return genSeqRadical(id, num);
  }
}

// FULL 10-PROBLEM RANDOM SZE ANALYSIS EXAM GENERATOR!
function generateRandomExam(seedNum) {
  const uid = 'rnd_' + (seedNum || Math.floor(1000 + Math.random() * 9000));
  const problems = [
    genQuantifierSeq(`${uid}_p1`, 1),
    genSeqRadical(`${uid}_p2`, 2),
    genSeqEOrExp(`${uid}_p3`, 3),
    genSeqEpsN(`${uid}_p4`, 4),
    Math.random() < 0.5 ? genTangentLine(`${uid}_p5`, 5) : genSineTransform(`${uid}_p5`, 5),
    genTaylor(`${uid}_p6`, 6),
    genFullAnalysis(`${uid}_p7`, 7),
    Math.random() < 0.5 ? genIntegralSub(`${uid}_p8`, 8) : genIntegralParts(`${uid}_p8`, 8),
    genGrad2D(`${uid}_p9`, 9),
    Math.random() < 0.5 ? genExtrema2D(`${uid}_p10`, 10) : genOptimization(`${uid}_p10`, 10)
  ];
  return {
    id: uid,
    title: `Random Matematikai Analízis Vizsga #${uid.slice(4)}`,
    date: 'Dinamikusan generált 90 perces SZE próbavizsga',
    subtitle: 'Teljesen új, véletlenszerűen generált 10 feladatból álló vizsgasor részletes, AI-szintű lépésről lépésre levezetéssel és interaktív 3D/2D vizualizációval.',
    isRandom: true,
    problems
  };
}
