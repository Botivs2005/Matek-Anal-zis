// ============================================================
// EXTENDED PARAMETRIC SUBTYPE GENERATORS (FOR PER-CARD "ÚJ SZÁMOKKAL")
// Guarantees that EVERY single 2026 ZH, Gyakorló, Integrálás & Vizsga
// problem can be re-rolled with fresh numbers of the EXACT same subtype!
// ============================================================

window.VARIANT_GENS = {};

// --- SEQUENCE SUBTYPES ---
window.VARIANT_GENS.seq_poly_rat = function(id, num) {
  const deg = randChoice([2, 3, 4]);
  const a = randInt(2, 9), b = randInt(2, 8);
  const c1 = randNonZero(-6, 7), c2 = randNonZero(-5, 6), d1 = randNonZero(-5, 8), d2 = randNonZero(-6, 6);
  const ans = new Frac(a, b);
  return {
    id, num, genKind: 'seq_poly_rat', title: 'Polinom-tört sorozat határértéke',
    prompt: `Határozza meg a határértéket! $$c_n = \\frac{${a}n^${deg} ${fmtSigned(c1)}n ${fmtSigned(c2)}}{${b}n^${deg} ${fmtSigned(d1)}n^${deg - 1} ${fmtSigned(d2)}}, \\qquad \\lim_{n\\to\\infty} c_n = \\;?$$`,
    type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} c_n$', val: ans.val() }],
    viz: { kind: 'sequence', fn: n => (a * Math.pow(n, deg) + c1 * n + c2) / (b * Math.pow(n, deg) + d1 * Math.pow(n, deg - 1) + d2), limit: ans.val(), epsBand: 0.12, nStart: 1, nEnd: 28 },
    steps: [
      { title: `1. Osztás a legmagasabb fokú hatvánnyal ($n^${deg}$-nel)`, body: `A számláló és a nevező fokszáma is $${deg}$. Osszuk el mindkettőt $n^${deg}$-nel: $$c_n = \\frac{${a} ${c1 < 0 ? '-' : '+'} \\frac{${Math.abs(c1)}}{n^${deg - 1}} ${c2 < 0 ? '-' : '+'} \\frac{${Math.abs(c2)}}{n^${deg}}}{${b} ${d1 < 0 ? '-' : '+'} \\frac{${Math.abs(d1)}}{n} ${d2 < 0 ? '-' : '+'} \\frac{${Math.abs(d2)}}{n^${deg}}}.$$`, why: 'Minden $\\frac{c}{n^k}$ ($k\\ge 1$) tag nullához tart, ha $n\\to\\infty$.' },
      { title: '2. Határérték', body: `$$\\lim_{n\\to\\infty} c_n = \\frac{${a}}{${b}} = \\mathbf{${ans.toTex()}}.$$` }
    ]
  };
};

window.VARIANT_GENS.seq_sqrt_rat = function(id, num) {
  const a = randChoice([1, 2, 3, 4]), b = randInt(2, 6);
  const c1 = randInt(1, 7), c2 = randInt(1, 6), d1 = randNonZero(-5, 5);
  const ans = new Frac(a, b);
  return {
    id, num, genKind: 'seq_sqrt_rat', title: 'Gyökös tört sorozat határértéke',
    prompt: `Határozza meg a határértéket! $$d_n = \\frac{\\sqrt{${a * a === 1 ? '' : a * a}n^2 + ${c1}n + ${c2}}}{${b}n ${fmtSigned(d1)}}, \\qquad \\lim_{n\\to\\infty} d_n = \\;?$$`,
    type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} d_n$', val: ans.val() }],
    viz: { kind: 'sequence', fn: n => Math.sqrt(a * a * n * n + c1 * n + c2) / (b * n + d1), limit: ans.val(), epsBand: 0.1, nStart: 2, nEnd: 28 },
    steps: [
      { title: '1. Kiemelés a négyzetgyökből ($n>0$)', body: `Mivel $n>0$, $\\sqrt{n^2}=n$, így $$d_n = \\frac{n\\sqrt{${a * a} + \\frac{${c1}}{n} + \\frac{${c2}}{n^2}}}{n\\left(${b} ${d1 < 0 ? '-' : '+'} \\frac{${Math.abs(d1)}}{n}\\right)} = \\frac{\\sqrt{${a * a} + \\frac{${c1}}{n} + \\frac{${c2}}{n^2}}}{${b} ${d1 < 0 ? '-' : '+'} \\frac{${Math.abs(d1)}}{n}}.$$` },
      { title: '2. Határérték', body: `$$\\lim_{n\\to\\infty} d_n = \\frac{\\sqrt{${a * a}}}{${b}} = \\mathbf{${ans.toTex()}}.$$` }
    ]
  };
};

window.VARIANT_GENS.seq_pow_zero = function(id, num) {
  const p = randInt(1, 3), r = p + randInt(1, 3);
  const q = randNonZero(-5, 4), s = randInt(1, 6);
  const d = randInt(2, 5), f = randNonZero(-3, 4);
  const qFrac = new Frac(p, r);
  return {
    id, num, genKind: 'seq_pow_zero', title: 'Hatványalakú sorozat ($0 < q < 1 \\implies 0$)',
    prompt: `Határozza meg a határértéket! $$a_n = \\left(\\frac{${p === 1 ? '' : p}n ${fmtSigned(q)}}{${r}n + ${s}}\\right)^{${d}n ${fmtSigned(f)}}, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$`,
    type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: 0 }],
    viz: { kind: 'sequence', fn: n => Math.pow((p * n + q) / (r * n + s), d * n + f), limit: 0, epsBand: 0.08, nStart: 3, nEnd: 20 },
    steps: [
      { title: '1. Alap határértékének vizsgálata (NEM $e$-alak!)', body: `$$\\lim_{n\\to\\infty} \\frac{${p === 1 ? '' : p}n ${fmtSigned(q)}}{${r}n + ${s}} = ${qFrac.toTex()}.$$ A kitevő $${d}n ${fmtSigned(f)} \\to +\\infty$.`, why: `Mivel $0 < ${qFrac.toTex()} < 1$, egy egynél kisebb pozitív alapot emelünk $+\\infty$-be tartó kitevőre — ez NEM határozatlan alak, hanem $0$-hoz tart!` },
      { title: '2. Indoklás rendőrelvvel és végeredmény', body: `Elég nagy $n$-re $0 < \\frac{${p === 1 ? '' : p}n ${fmtSigned(q)}}{${r}n + ${s}} < q_0 < 1$, így $0 < a_n < q_0^{${d}n ${fmtSigned(f)}} \\to 0 \\implies \\lim_{n\\to\\infty} a_n = \\mathbf{0}$.` }
    ]
  };
};

window.VARIANT_GENS.seq_pow_inf = function(id, num) {
  const r = randInt(1, 3), p = r + randInt(1, 3);
  const q = randNonZero(-4, 5), s = randInt(1, 6);
  const d = randInt(2, 5), f = randNonZero(-3, 4);
  const qFrac = new Frac(p, r);
  return {
    id, num, genKind: 'seq_pow_inf', title: 'Hatványalakú sorozat ($q > 1 \\implies +\\infty$)',
    prompt: `Határozza meg a határértéket! $$e_n = \\left(\\frac{${p}n ${fmtSigned(q)}}{${r === 1 ? '' : r}n + ${s}}\\right)^{${d}n ${fmtSigned(f)}}, \\qquad \\lim_{n\\to\\infty} e_n = \\;?$$`,
    type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} e_n$ (írd: `inf`)', val: Infinity }],
    steps: [
      { title: '1. Alap és kitevő határértéke', body: `Alap: $\\lim_{n\\to\\infty}\\frac{${p}n ${fmtSigned(q)}}{${r === 1 ? '' : r}n + ${s}} = ${qFrac.toTex()} > 1$. Kitevő: $${d}n ${fmtSigned(f)} \\to +\\infty$.`, why: 'Ha az alap $> 1$ számhoz tart és a kitevő $+\\infty$-be, akkor a sorozat exponenciálisan szétrobban $+\\infty$-be (NEM $e$-alak!).' },
      { title: '2. Végeredmény', body: `$$\\lim_{n\\to\\infty} e_n = \\left(${qFrac.toTex()}\\right)^{+\\infty} = \\mathbf{+\\infty}.$$` }
    ]
  };
};

window.VARIANT_GENS.seq_e_quad = function(id, num) {
  const a = randChoice([2, 3, 4]), b = randNonZero(-6, 6);
  const c1 = randInt(1, 5), c2 = randInt(1, 5);
  const d = randChoice([1, 2, 3]);
  const expF = new Frac(-b * d, a);
  const ans = Math.exp(expF.val());
  return {
    id, num, genKind: 'seq_e_quad', title: 'Másodfokú törtes $e$-alakú sorozat',
    prompt: `Határozza meg a határértéket! $$h_n = \\left(\\frac{${a}n^2 + ${c1}}{${a}n^2 ${fmtSigned(b)}n + ${c2}}\\right)^{${d === 1 ? '' : d}n}, \\qquad \\lim_{n\\to\\infty} h_n = \\;?$$`,
    type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} h_n$', val: ans }],
    hint: `Beírhatod \`e^(${expF.toStr()})\` alakban is!`,
    viz: { kind: 'sequence', fn: n => Math.pow((a * n * n + c1) / (a * n * n + b * n + c2), d * n), limit: ans, epsBand: Math.max(0.06, ans * 0.1), nStart: 3, nEnd: 35 },
    steps: [
      { title: '1. Átírás $1 + u_n$ alakra', body: `$$\\frac{${a}n^2 + ${c1}}{${a}n^2 ${fmtSigned(b)}n + ${c2}} = 1 + \\frac{${-b}n ${fmtSigned(c1 - c2)}}{${a}n^2 ${fmtSigned(b)}n + ${c2}}.$$ Itt $u_n = \\frac{${-b}n ${fmtSigned(c1 - c2)}}{${a}n^2 ${fmtSigned(b)}n + ${c2}} \\to 0$.` },
      { title: '2. Nevezetes $e$-alak ($u_n\\cdot v_n$ határértéke)', body: `$$\\lim_{n\\to\\infty} ${d === 1 ? '' : d}n\\cdot u_n = \\lim_{n\\to\\infty} \\frac{${-b * d}n^2 ${fmtSigned(d * (c1 - c2))}n}{${a}n^2 ${fmtSigned(b)}n + ${c2}} = ${expF.toTex()}.$$` },
      { title: '3. Végeredmény', body: `$$\\lim_{n\\to\\infty} h_n = \\mathbf{e^{${expF.toTex()}}} \\approx ${ans.toFixed(4)}.$$` }
    ]
  };
};

// --- GRAPH, TRANSFORMATIONS & INVERSE SUBTYPES ---
window.VARIANT_GENS.func_graph_limits = function(id, num) {
  const xAsym = randChoice([-3, -2, -1, 1, 2, 3]);
  const yL = randInt(-2, 2);
  const yR = yL + randChoice([1, 2, 3]);
  const leftSign = Math.random() < 0.5 ? 1 : -1;
  const f0 = randInt(-1, 2);
  const mid = (yL + yR) / 2;
  const half = (yR - yL) / 2;
  // Construct exact smooth matching function f(x) = mid + half*(x/sqrt(x^2+1)) + c/(x - xAsym)/(x^2+1)
  return {
    id, num, genKind: 'func_graph_limits', title: 'Függvénygrafikon határértékek és aszimptoták alapján',
    prompt: `Egy $f$ függvényről tudjuk: $\\mathcal{D}_f = \\mathbb{R}\\setminus\\{${xAsym}\\}$, $\\lim_{x\\to -\\infty} f(x) = ${yL}$, $\\lim_{x\\to ${xAsym}^-} f(x) = ${leftSign > 0 ? '+\\infty' : '-\\infty'}$, $\\lim_{x\\to ${xAsym}^+} f(x) = ${leftSign > 0 ? '-\\infty' : '+\\infty'}$, $\\lim_{x\\to +\\infty} f(x) = ${yR}$, $f(0) = ${f0}$. Adja meg a függőleges és a két vízszintes aszimptota egyenletét!`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: 'Függőleges aszimptota $x =$', val: xAsym },
      { kind: 'num', label: 'Bal vízszintes aszimptota ($x\\to -\\infty$) $y =$', val: yL },
      { kind: 'num', label: 'Jobb vízszintes aszimptota ($x\\to +\\infty$) $y =$', val: yR }
    ],
    viz: {
      kind: 'func_1d',
      fn: x => mid + half * (x / Math.sqrt(x * x + 1)) + (f0 - mid) / (x * x + 1) + (-leftSign) * 1.1 / ((x - xAsym) * (1 + 0.15 * x * x)),
      vAsym: [xAsym], hAsym: [yL, yR], xRange: [xAsym - 6, xAsym + 6], yRange: [Math.min(yL, yR) - 5, Math.max(yL, yR) + 5],
      points: [{ x: 0, y: f0, label: `(0, ${f0})`, color: 'ok' }]
    },
    steps: [
      { title: '1. Függőleges aszimptota', body: `Mivel $x = ${xAsym}$ ki van zárva és a bal/jobb oldali határértékek $\\pm\\infty$, ezért $\\mathbf{x = ${xAsym}}$ függőleges aszimptota.` },
      { title: '2. Vízszintes aszimptoták', body: `$x\\to -\\infty$ esetén $\\mathbf{y = ${yL}}$, $x\\to +\\infty$ esetén $\\mathbf{y = ${yR}}$ vízszintes aszimptota.` },
      { title: '3. Konkrét képlet-konstrukció', body: `A két különböző vízszintes aszimptotát pl. az $\\frac{x}{\\sqrt{x^2+1}}$ (vagy $\\operatorname{arctg} x$) függvénnyel érhetjük el: $$f(x) = ${mid} + ${half}\\frac{x}{\\sqrt{x^2+1}} + \\frac{${f0 - mid}}{x^2+1} ${leftSign > 0 ? '-' : '+'} \\frac{x}{(x - (${xAsym}))(x^2+1)}.$$` }
    ]
  };
};

window.VARIANT_GENS.func_inv_lin = function(id, num) {
  const m = randChoice([-3, -2, 2, 3, 4]);
  const b = randNonZero(-5, 5);
  const x1 = randInt(-2, 0), x2 = x1 + randInt(2, 4);
  const y1 = m * x1 + b, y2 = m * x2 + b;
  return {
    id, num, genKind: 'func_inv_lin', title: 'Lineáris függvény és inverze két pontból',
    prompt: `Egy $f$ lineáris függvény grafikonja átmegy a $P(${x1}, ${y1})$ és $Q(${x2}, ${y2})$ pontokon. Határozza meg $f(x)$ és $f^{-1}(x)$ képletét!`,
    type: 'multipart',
    parts: [
      { kind: 'expr', label: '$f(x) =$', answerExpr: `${m}*x + (${b})`, domain: [-3, 3], placeholder: `pl. ${m}*x ${fmtSigned(b)}` },
      { kind: 'expr', label: '$f^{-1}(x) =$', answerExpr: `(x - (${b}))/(${m})`, domain: [-4, 4], placeholder: `pl. (x - (${b}))/${m}` }
    ],
    viz: {
      kind: 'func_1d', expr: `${m}*x+(${b})`, fn2: `(x-(${b}))/(${m})`, fn3: 'x', fn2Dashed: false,
      xRange: [-5, 5], yRange: [-6, 6],
      points: [{ x: x1, y: y1, label: `P(${x1},${y1})`, color: 'ok' }, { x: x2, y: y2, label: `Q(${x2},${y2})`, color: 'ok' }]
    },
    steps: [
      { title: '1. Meredekség és tengelymetszet', body: `$m = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = \\mathbf{${m}}$. Behelyettesítve $P(${x1},${y1})$-et: $${y1} = ${m}\\cdot(${x1}) + b \\implies b = \\mathbf{${b}}$. Tehát $f(x) = \\mathbf{${m}x ${fmtSigned(b)}}$.` },
      { title: '2. Inverz függvény (tükrözés az $y=x$ egyenesre)', body: `$y = ${m}x ${fmtSigned(b)} \\iff x = \\frac{y ${fmtSigned(-b)}}{${m}}$. Változócserével: $$f^{-1}(x) = \\mathbf{\\frac{x ${fmtSigned(-b)}}{${m}}}, \\qquad \\mathcal{D}_{f^{-1}} = \\mathbb{R}.$$` }
    ]
  };
};

window.VARIANT_GENS.func_damped = function(id, num) {
  const isDecayRight = Math.random() < 0.65;
  const k = randChoice([1, 2]);
  const w = randChoice([2, 3, 4]);
  const d = randInt(-2, 4);
  const isCos = Math.random() < 0.5;
  const T = new Frac(2, w);
  const f0 = isCos ? (d + 1) : d;
  const expr = isDecayRight
    ? `exp(-${k}*x)*${isCos ? 'cos' : 'sin'}(${w}*x) + (${d})`
    : `(${d}) - exp(${k}*x)*${isCos ? 'cos' : 'sin'}(${w}*x)`;
  const envUp = isDecayRight ? `(${d}) + exp(-${k}*x)` : `(${d}) + exp(${k}*x)`;
  const envDn = isDecayRight ? `(${d}) - exp(-${k}*x)` : `(${d}) - exp(${k}*x)`;
  return {
    id, num, genKind: 'func_damped', title: 'Exponenciálisan csillapított / erősödő hullámfüggvény',
    prompt: `Vizsgálja az $$f(x) = ${isDecayRight ? `e^{-${k === 1 ? '' : k}x}\\${isCos ? 'cos' : 'sin'}(${w}x) ${fmtSigned(d)}` : `${d} - e^{${k === 1 ? '' : k}x}\\${isCos ? 'cos' : 'sin'}(${w}x)`}$$ függvényt! Adja meg a vízszintes aszimptota értékét, a függvény $f(0)$ értékét, és a felső burkológörbe képletét!`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: `Vízszintes aszimptota (${isDecayRight ? '$x\\to +\\infty$' : '$x\\to -\\infty$'}) $y =$`, val: d },
      { kind: 'num', label: '$f(0) =$', val: isDecayRight ? f0 : (isCos ? d - 1 : d) },
      { kind: 'expr', label: 'Felső burkológörbe $g_1(x) =$', answerExpr: envUp, domain: [-1.5, 1.5], placeholder: isDecayRight ? `pl. ${d} + e^(-${k}x)` : `pl. ${d} + e^(${k}x)` }
    ],
    viz: { kind: 'func_1d', expr, envelopes: [envUp, envDn], hAsym: [d], xRange: isDecayRight ? [-1.5, 4] : [-4, 1.5], yRange: [d - 6, d + 6] },
    steps: [
      { title: '1. Burkológörbék', body: `Mivel $|\\${isCos ? 'cos' : 'sin'}(${w}x)| \\le 1$, a grafikon a $\\mathbf{y = ${d} \\pm e^{${isDecayRight ? '-' : ''}${k === 1 ? '' : k}x}}$ burkolók között oszcillál, periódusa $T = \\frac{2\\pi}{${w}} = ${T.toTex()}\\pi$.` },
      { title: '2. Aszimptota és $f(0)$', body: `${isDecayRight ? '$x\\to +\\infty$' : '$x\\to -\\infty$'} esetén $e^{${isDecayRight ? '-' : ''}${k === 1 ? '' : k}x} \\to 0$, így a vízszintes aszimptota $\\mathbf{y = ${d}}$. Továbbá $f(0) = \\mathbf{${isDecayRight ? f0 : (isCos ? d - 1 : d)}}$.` }
    ]
  };
};

// --- 2026 ZH SPECIFIC SUBTYPES ---
window.VARIANT_GENS.conv_gauss = function(id, num) {
  const c = randInt(1, 6);
  const k = randChoice([1, 2, 3]);
  const xInf = 1 / Math.sqrt(2 * k);
  const yInf = Math.exp(c - 0.5);
  return {
    id, num, genKind: 'conv_gauss', title: `Konvexitásvizsgálat: $f(x) = e^{${c} - ${k === 1 ? '' : k}x^2}$`,
    prompt: `Végezze el az $$f(x) = e^{${c} - ${k === 1 ? '' : k}x^2}$$ függvény konvexitásának vizsgálatát! Adja meg a pozitív inflexiós helyet, az ott felvett függvényértéket, és hogy a $(-x_I, x_I)$ belső intervallumon konvex vagy konkáv-e!`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: 'Pozitív inflexiós hely $x_I > 0$', val: xInf, placeholder: `pl. 1/sqrt(${2 * k})` },
      { kind: 'num', label: 'Függvényérték $f(x_I)$', val: yInf, placeholder: `pl. e^(${c - 0.5})` },
      { kind: 'select', label: 'A $(-x_I, x_I)$ intervallumon:', val: 'concave', options: [{ v: 'concave', t: 'Konkáv (f\'\' < 0)' }, { v: 'convex', t: 'Konvex (f\'\' > 0)' }] }
    ],
    viz: { kind: 'func_1d', expr: `exp(${c} - ${k}*x^2)`, hAsym: [0], xRange: [-2.5, 2.5], points: [{ x: -xInf, y: yInf, label: 'inf₁', color: 'warn' }, { x: xInf, y: yInf, label: 'inf₂', color: 'warn' }] },
    steps: [
      { title: '1. Első derivált láncszabállyal', body: `$$f'(x) = e^{${c}-${k === 1 ? '' : k}x^2}\\cdot (-${2 * k}x) = -${2 * k}x\\,e^{${c}-${k === 1 ? '' : k}x^2}.$$` },
      { title: '2. Második derivált szorzatszabállyal', body: `$$f''(x) = (-${2 * k})e^{${c}-${k === 1 ? '' : k}x^2} + (-${2 * k}x)^2 e^{${c}-${k === 1 ? '' : k}x^2} = (${4 * k * k}x^2 - ${2 * k})e^{${c}-${k === 1 ? '' : k}x^2}.$$`, why: 'Mivel $e^{...} > 0$ minden valós $x$-re, a második derivált előjelét kizárólag a zárójel határozza meg!' },
      { title: '3. Inflexiós pontok és konvexitási intervallumok', body: `${4 * k * k}x^2 - ${2 * k} = 0 \\iff x^2 = \\frac{1}{${2 * k}} \\iff x = \\pm\\mathbf{\\frac{1}{\\sqrt{${2 * k}}}}$.<br>• Konvex ($f''>0$): $(-\\infty, -x_I) \\cup (x_I, \\infty)$<br>• <strong>Konkáv ($f''<0$):</strong> $(-x_I, x_I)$<br>• Inflexiós pontok értéke: $f(\\pm x_I) = e^{${c} - 1/2} = \\mathbf{e^{${2 * c - 1}/2}} \\approx ${yInf.toFixed(3)}$.` }
    ]
  };
};

window.VARIANT_GENS.mono_exp_div = function(id, num) {
  const a = randNonZero(-4, 4);
  const xMin = 1 - a;
  const yMin = Math.exp(xMin);
  return {
    id, num, genKind: 'mono_exp_div', title: `Monotonitásvizsgálat: $f(x) = \\frac{e^x}{x ${fmtSigned(a)}}$`,
    prompt: `Végezze el az $$f(x) = \\frac{e^x}{x ${fmtSigned(a)}}$$ függvény monotonitási vizsgálatát! Adja meg a kizárt pontot (függőleges aszimptota), a lokális minimumhelyet és a lokális minimumértéket!`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: 'Kizárt hely ($\\notin \\mathcal{D}_f$)', val: -a },
      { kind: 'num', label: 'Lokális minimumhely $x_{\\min}$', val: xMin },
      { kind: 'num', label: 'Lokális minimumérték $f(x_{\\min})$', val: yMin, placeholder: `pl. e^(${xMin})` }
    ],
    viz: { kind: 'func_1d', expr: `exp(x)/(x+(${a}))`, vAsym: [-a], hAsym: [0], xRange: [-a - 3.5, -a + 4.5], yRange: [-8, 12], points: [{ x: xMin, y: yMin, label: `min(${xMin}, e^${xMin})`, color: 'ok' }] },
    steps: [
      { title: '1. Értelmezési tartomány', body: `$x ${fmtSigned(a)} \\neq 0 \\implies \\mathcal{D}_f = \\mathbb{R}\\setminus\\{${-a}\\}$.` },
      { title: '2. Első derivált hányadosszabállyal', body: `$$f'(x) = \\frac{e^x(x ${fmtSigned(a)}) - e^x\\cdot 1}{(x ${fmtSigned(a)})^2} = \\frac{e^x(x ${fmtSigned(a - 1)})}{(x ${fmtSigned(a)})^2}.$$`, why: `Mivel $e^x > 0$ és $(x ${fmtSigned(a)})^2 > 0$, a derivált előjelét kizárólag $(x ${fmtSigned(a - 1)})$ dönti el!` },
      { title: '3. Monotonitás és szélsőértékek', body: `• Szigorúan csökken: $(-\\infty, ${-a})$ és $(${-a}, ${xMin})$<br>• Szigorúan nő: $(${xMin}, +\\infty)$<br>• <strong>Lokális minimum:</strong> $x = \\mathbf{${xMin}}$, értéke $f(${xMin}) = \\mathbf{e^{${xMin}}}$ ($\\approx ${yMin.toFixed(3)}$).<br>• Globális szélsőérték NINCS, mert $x\\to (${-a})^-$ esetén $-\\infty$-be, $x\\to (${-a})^+$ esetén $+\\infty$-be tart!` }
    ]
  };
};

window.VARIANT_GENS.envelope_cos_x = function(id, num) {
  const w = randChoice([1, 2, 3, 4]);
  const d = randInt(-3, 5);
  const c = randChoice([1, 2, 3]);
  return {
    id, num, genKind: 'envelope_cos_x', title: `Függvényábrázolás burkológörbékkel: $f(x) = \\frac{${c === 1 ? '' : c}\\cos(${w === 1 ? '' : w}x)}{x} ${fmtSigned(d)}$`,
    prompt: `Vizsgálja meg az $$f(x) = \\frac{${c === 1 ? '' : c}\\cos(${w === 1 ? '' : w}x)}{x} ${fmtSigned(d)}$$ függvényt! Adja meg a függőleges és vízszintes aszimptotát, valamint a felső burkológörbe $g_1(x)$ képletét ($x>0$-ra)!`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: 'Függőleges aszimptota $x =$', val: 0 },
      { kind: 'num', label: 'Vízszintes aszimptota $y =$', val: d },
      { kind: 'expr', label: 'Felső burkoló ($x>0$) $g_1(x) =$', answerExpr: `${d} + ${c}/x`, domain: [0.5, 4], placeholder: `pl. ${d} + ${c}/x` }
    ],
    viz: { kind: 'func_1d', expr: `${c}*cos(${w}*x)/x + (${d})`, envelopes: [`${d} + ${c}/x`, `${d} - ${c}/x`], vAsym: [0], hAsym: [d], xRange: [-6.5, 6.5], yRange: [d - 6, d + 6], caption: `f(x) a g₁(x)=${d}+${c}/x és g₂(x)=${d}-${c}/x burkolók között oszcillál, y=${d} aszimptotával` },
    steps: [
      { title: '1. Értelmezési tartomány és burkológörbék', body: `$\\mathcal{D}_f = \\mathbb{R}\\setminus\\{0\\}$ (függőleges aszimptota $x=0$).<br>Mivel $-1 \\le \\cos(${w === 1 ? '' : w}x) \\le 1$, ezért $x>0$-ra: $$${d} - \\frac{${c}}{x} \\le f(x) \\le ${d} + \\frac{${c}}{x}.$$ A két burkoló: $\\mathbf{g_{1,2}(x) = ${d} \\pm \\frac{${c}}{x}}$.` },
      { title: '2. Vízszintes aszimptota ($x\\to\\pm\\infty$)', body: `Mivel $\\lim_{x\\to\\pm\\infty} \\frac{${c}\\cos(${w === 1 ? '' : w}x)}{x} = 0$ (korlátos osztva végtelennel!), ezért $\\lim_{x\\to\\pm\\infty} f(x) = \\mathbf{${d}}$. Az oszcilláció periódusa $T = \\frac{2\\pi}{${w}}$.` }
    ]
  };
};

// --- MULTIVARIABLE 3D SUBTYPES ---
window.VARIANT_GENS.grad_2d_rat = function(id, num) {
  const a = randChoice([1, 2, 3, 4]);
  const px = randChoice([-2, -1, 1, 2]), py = randChoice([1, 2, 3]);
  const den = px * px + py;
  const numVal = py * py - a * px;
  const fx = new Frac(-a * den - 2 * px * numVal, den * den);
  const fy = new Frac(2 * py * den - numVal, den * den);
  const askDec = Math.random() < 0.6;
  const target = askDec ? [-fx.val(), -fy.val()] : [fx.val(), fy.val()];
  return {
    id, num, genKind: 'grad_2d_rat', title: 'Racionális kétváltozós függvény gradiense (3D!)',
    prompt: `Adott az $$f(x, y) = \\frac{y^2 - ${a === 1 ? '' : a}x}{x^2 + y}$$ függvény és a $P(${px},\\; ${py})$ pont. Határozza meg $\\nabla f(P)$-t és a <strong>legnagyobb ${askDec ? 'csökkenés' : 'növekedés'}</strong> irányát!`,
    type: 'multipart',
    parts: [
      { kind: 'vec2', label: `$\\nabla f(${px}, ${py}) =$`, val: [fx.val(), fy.val()] },
      { kind: 'dir2', label: `Legnagyobb ${askDec ? 'csökkenés' : 'növekedés'} iránya`, val: target }
    ],
    hint: 'Törtek (`2/5`), normált egységvektor vagy bármely pozitív számszoros irányvektor is elfogadott!',
    viz: {
      kind: 'surface_3d', expr: `(y^2 - ${a}*x)/(x^2 + y)`, domainCheck: (x, y) => Math.abs(x * x + y) > 0.3,
      xRange: [px - 2.5, px + 2.5], yRange: [Math.max(-2, py - 2.5), py + 2.5], zCap: 6,
      pointP: [px, py], grad: [fx.val(), fy.val()],
      caption3D: '3D felület (kizárt parabola: y = -x²) · Zöld: +∇f, Piros: -∇f'
    },
    steps: [
      { title: '1. Értelmezési tartomány és $P$ ellenőrzése', body: `Nevező $\\neq 0 \\iff y \\neq -x^2$, tehát $\\mathcal{D}_f = \\mathbb{R}^2 \\setminus \\{(x,y): y = -x^2\\}$.<br>$P(${px},${py})$-ben a nevező $(${px})^2 + ${py} = ${den} \\neq 0$, a számláló $${py}^2 - ${a}(${px}) = ${numVal}$, tehát $P$ belső pont ✓.` },
      { title: '2. Parciális deriváltak hányadosszabállyal', body: `$$f_x = \\frac{-${a}(x^2+y) - 2x(y^2-${a === 1 ? '' : a}x)}{(x^2+y)^2}, \\qquad f_y = \\frac{2y(x^2+y) - (y^2-${a === 1 ? '' : a}x)}{(x^2+y)^2}.$$` },
      { title: `3. Gradiens $P(${px}, ${py})$-ben és legmeredekebb irány`, body: `$f_x(${px},${py}) = \\frac{${-a * den - 2 * px * numVal}}{${den * den}} = \\mathbf{${fx.toTex()}}$, $f_y(${px},${py}) = \\frac{${2 * py * den - numVal}}{${den * den}} = \\mathbf{${fy.toTex()}}$.<br>A legnagyobb ${askDec ? 'csökkenés irányába $-\\nabla f(P)$' : 'növekedés irányába $+\\nabla f(P)$'} mutat!` }
    ]
  };
};

window.VARIANT_GENS.extrema_2d_zh = function(id, num) {
  const b = randChoice([1, 2, 3]);
  const xMin = 18 * b * b, yMin = 6 * b;
  const fMin = xMin * xMin - 6 * b * xMin * yMin + b * Math.pow(yMin, 3);
  return {
    id, num, genKind: 'extrema_2d_zh', title: `Kétváltozós szélsőérték (3D!): $f(x,y) = x^2 - ${6 * b}xy + ${b === 1 ? '' : b}y^3$`,
    prompt: `Határozza meg az $$f(x,y) = x^2 - ${6 * b}xy + ${b === 1 ? '' : b}y^3$$ függvény nyeregpontját, lokális minimumhelyét és lokális minimumértékét!`,
    type: 'multipart',
    parts: [
      { kind: 'vec2', label: 'Nyeregpont', val: [0, 0] },
      { kind: 'vec2', label: 'Lokális minimumhely', val: [xMin, yMin] },
      { kind: 'num', label: `Lokális minimumérték $f(${xMin}, ${yMin})$`, val: fMin }
    ],
    viz: {
      kind: 'surface_3d',
      expr: `(x/${6 * b})^2 - ${6 * b}*(x/${6 * b})*(y/${2 * b}) + ${b}*(y/${2 * b})^3`,
      xRange: [-2, 4.5], yRange: [-2, 4.5], zCap: 60,
      critPoints: [{ x: 0, y: 0, z: 0, kind: 'saddle', label: 'NYEREG(0,0)' }, { x: 3 * b, y: 3, kind: 'min', label: `MIN(${xMin},${yMin})` }]
    },
    steps: [
      { title: '1. Stacionárius pontok', body: `$f_x = 2x - ${6 * b}y = 0 \\implies x = ${3 * b}y$.<br>$f_y = -${6 * b}x + ${3 * b}y^2 = 0 \\implies ${3 * b}y(y - ${6 * b}) = 0 \\implies y=0$ vagy $y=${6 * b}$.<br>Kritikus pontok: $P_1(0,0)$ és $P_2(${xMin}, ${yMin})$.` },
      { title: '2. Hesse-mátrix és osztályozás', body: `$f_{xx} = 2,\\; f_{xy} = -${6 * b},\\; f_{yy} = ${6 * b}y \\implies D = ${12 * b}y - ${36 * b * b}$.<br>• $P_1(0,0)$: $D = -${36 * b * b} < 0 \\implies$ <strong>nyeregpont</strong>!<br>• $P_2(${xMin},${yMin})$: $D = ${36 * b * b} > 0, f_{xx}=2>0 \\implies$ <strong>lokális minimum</strong>, $f(${xMin},${yMin}) = \\mathbf{${fMin}}$.` }
    ]
  };
};

window.VARIANT_GENS.extrema_2d_quad = function(id, num) {
  const x0 = randNonZero(-3, 4), y0 = randNonZero(-3, 4);
  const c = randInt(-3, 5);
  // f(x,y) = (x - x0)^2 + (y - y0)^2 + c = x^2 + y^2 - 2x0*x - 2y0*y + (x0^2+y0^2+c)
  const k = x0 * x0 + y0 * y0 + c;
  return {
    id, num, genKind: 'extrema_2d_quad', title: 'Konvex paraboloid globális minimuma (3D!)',
    prompt: `Határozza meg az $$g(x,y) = x^2 + y^2 ${fmtSigned(-2 * x0)}x ${fmtSigned(-2 * y0)}y ${fmtSigned(k)}$$ függvény globális minimumhelyét és minimumértékét!`,
    type: 'multipart',
    parts: [
      { kind: 'vec2', label: 'Globális minimumhely', val: [x0, y0] },
      { kind: 'num', label: 'Minimumérték $g_{\\min}$', val: c }
    ],
    viz: {
      kind: 'surface_3d', expr: `(x-(${x0}))^2 + (y-(${y0}))^2 + (${c})`,
      xRange: [x0 - 3, x0 + 3], yRange: [y0 - 3, y0 + 3], zCap: 25,
      critPoints: [{ x: x0, y: y0, kind: 'min', label: `MIN(${x0},${y0})` }]
    },
    steps: [
      { title: '1. Stacionárius pont', body: `$g_x = 2x ${fmtSigned(-2 * x0)} = 0 \\implies x = ${x0}$; $g_y = 2y ${fmtSigned(-2 * y0)} = 0 \\implies y = ${y0}$.` },
      { title: '2. Hesse-mátrix és teljes négyzet', body: `$g_{xx}=2, g_{xy}=0, g_{yy}=2 \\implies D = 4 > 0, g_{xx}>0$. Teljes négyzetté alakítva $g(x,y) = (x ${fmtSigned(-x0)})^2 + (y ${fmtSigned(-y0)})^2 ${fmtSigned(c)} \\ge ${c}$, így $(${x0},${y0})$ <strong>globális minimum</strong>, értéke $\\mathbf{${c}}$.` }
    ]
  };
};

// --- OPTIMIZATION SUBTYPES ---
window.VARIANT_GENS.opt_box = function(id, num) {
  const V = randChoice([2, 4, 8, 16, 27, 54]);
  const a = Math.cbrt(V);
  const Amin = 6 * a * a;
  return {
    id, num, genKind: 'opt_box', title: 'Optimalizálás: minimális felszínű zárt négyzetes doboz',
    prompt: `Egy zárt, négyzet alapú doboz térfogata $V = ${V}\\text{ dm}^3$. Mekkora alapél ($a$) és magasság ($h$) mellett lesz minimális a doboz felszíne, és mekkora a minimális felszín?`,
    type: 'multipart',
    parts: [
      { kind: 'num', label: 'Optimális alapél $a$ (dm)', val: a, placeholder: `pl. cbrt(${V})` },
      { kind: 'num', label: 'Minimális felszín $A_{\\min}$ ($\\text{dm}^2$)', val: Amin }
    ],
    viz: { kind: 'func_1d', expr: `2*x^2 + ${4 * V}/x`, xRange: [0.4, Math.max(4, a * 2.4)], yRange: [0, Amin * 2.2], points: [{ x: a, y: Amin, label: 'min', color: 'ok' }] },
    steps: [
      { title: '1. Kényszerfeltétel és felszín', body: `$a^2 h = ${V} \\implies h = \\frac{${V}}{a^2}$. A zárt doboz felszíne: $$A(a) = 2a^2 + 4ah = 2a^2 + \\frac{${4 * V}}{a} \\quad (a>0).$$` },
      { title: '2. Deriválás és globális minimum', body: `$A'(a) = 4a - \\frac{${4 * V}}{a^2} = 0 \\implies a^3 = ${V} \\implies a = h = \\mathbf{\\sqrt[3]{${V}} \\approx ${a.toFixed(3)}\\text{ dm}}$ (kocka!).<br>$A''(a) = 4 + \\frac{${8 * V}}{a^3} > 0$, végeken $\\to +\\infty \\implies$ globális minimum, $A_{\\min} = 6\\sqrt[3]{${V * V}} \\approx \\mathbf{${Amin.toFixed(3)}\\text{ dm}^2}$.` }
    ]
  };
};

// --- INTEGRATION SUBTYPES (ALL 7 CHAPTERS OF 2026 INTEGRÁLÁS GYAKORLÓ!) ---
window.VARIANT_GENS.int_basic = function(id, num) {
  const kind = randChoice(['poly', 'trig', 'exp_log', 'pow_frac']);
  if (kind === 'poly') {
    const a = randChoice([3, 6, 9]), b = randChoice([2, 4, 6]), c = randNonZero(-7, 8);
    const ansExpr = `${a / 3}*x^3 + (${b / 2})*x^2 + (${c})*x`;
    return {
      id, num, genKind: 'int_basic', title: 'Egyszerű határozatlan integrál (polinom)',
      prompt: `Határozza meg a primitív függvényt! $$\\int (${a}x^2 + ${b}x ${fmtSigned(c)})\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: ansExpr, domain: [-2, 2],
      steps: [
        { title: '1. Integrálás linearitása és hatvány-alapintegrál', body: `Minden tagot külön integrálunk az $\\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C$ szabállyal: $$\\mathbf{${a / 3 === 1 ? '' : a / 3}x^3 + ${b / 2 === 1 ? '' : b / 2}x^2 ${fmtSigned(c)}x + C}.$$` }
      ]
    };
  } else if (kind === 'trig') {
    const a = randInt(2, 6), b = randNonZero(-5, 5);
    const ansExpr = `${-a}*cos(x) + (${b})*sin(x)`;
    return {
      id, num, genKind: 'int_basic', title: 'Egyszerű trigonometrikus integrál',
      prompt: `Határozza meg a primitív függvényt! $$\\int (${a}\\sin x ${fmtSigned(b)}\\cos x)\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: ansExpr, domain: [-2, 2],
      steps: [{ title: '1. Alapintegrálok', body: `$\\int \\sin x\\,dx = -\\cos x$ és $\\int \\cos x\\,dx = \\sin x$, így: $$\\mathbf{-${a}\\cos x ${fmtSigned(b)}\\sin x + C}.$$` }]
    };
  } else if (kind === 'pow_frac') {
    const a = randInt(2, 6), b = randChoice([2, 4, 6]);
    return {
      id, num, genKind: 'int_basic', title: 'Hatványtörtek integrálása ($1/x, 1/x^3$)',
      prompt: `Határozza meg a primitív függvényt ($x > 0$)! $$\\int \\left(\\frac{${a}}{x} - \\frac{${b}}{x^3}\\right)dx = \\;?$$`,
      type: 'antideriv', answerExpr: `${a}*ln(x) + ${b / 2}/x^2`, domain: [0.5, 3],
      steps: [{ title: '1. Átírás negatív kitevővel', body: `$\\int \\frac{${a}}{x}\\,dx - ${b}\\int x^{-3}\\,dx = ${a}\\ln|x| - ${b}\\frac{x^{-2}}{-2} + C = \\mathbf{${a}\\ln|x| + \\frac{${b / 2}}{x^2} + C}$.` }]
    };
  } else {
    const a = randInt(1, 5), b = randInt(2, 6), c = randInt(1, 5);
    const ansExpr = `${a}*exp(x) + ${b}*ln(x) + ${c}*arctan(x)`;
    return {
      id, num, genKind: 'int_basic', title: 'Összetett alapintegrálok ($e^x, 1/x, \\operatorname{arctg}$)',
      prompt: `Határozza meg a primitív függvényt ($x>0$)! $$\\int \\left(${a === 1 ? '' : a}e^x + \\frac{${b}}{x} + \\frac{${c}}{1+x^2}\\right)dx = \\;?$$`,
      type: 'antideriv', answerExpr: ansExpr, domain: [0.4, 2.4],
      steps: [{ title: '1. Tagok külön integrálása', body: `$$\\mathbf{${a === 1 ? '' : a}e^x + ${b}\\ln|x| + ${c === 1 ? '' : c}\\operatorname{arctg} x + C}.$$` }]
    };
  }
};

window.VARIANT_GENS.int_lin_sub = function(id, num) {
  const kind = randChoice(['pow', 'exp', 'trig', 'arctg', 'ln']);
  const a = randChoice([2, 3, 4, 5]), b = randNonZero(-6, 6);
  if (kind === 'pow') {
    const p = randChoice([3, 4, 5]);
    const den = a * (p + 1);
    return {
      id, num, genKind: 'int_lin_sub', title: 'Lineáris helyettesítés (hatvány)',
      prompt: `Határozza meg a lineáris helyettesítés szabályával! $$\\int (${a}x ${fmtSigned(b)})^{${p}}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${a}*x+(${b}))^${p + 1}/${den}`, domain: [1.5, 2.8],
      steps: [{ title: '1. $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b)+C$', body: `Belső lineáris meredeksége $a = ${a}$: $$\\frac{1}{${a}}\\cdot\\frac{(${a}x ${fmtSigned(b)})^{${p + 1}}}{${p + 1}} + C = \\mathbf{\\frac{(${a}x ${fmtSigned(b)})^{${p + 1}}}{${den}} + C}.$$` }]
    };
  } else if (kind === 'ln') {
    const c = randChoice([1, 2, 3]);
    const coeff = new Frac(c, a);
    return {
      id, num, genKind: 'int_lin_sub', title: 'Lineáris helyettesítés (logaritmus)',
      prompt: `Határozza meg ($${a}x ${fmtSigned(b)} > 0$)! $$\\int \\frac{${c}}{${a}x ${fmtSigned(b)}}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*ln(${a}*x+(${b}))`, domain: [2, 4],
      steps: [{ title: `1. Lineáris helyettesítés ($a=${a}$)`, body: `$$\\mathbf{${coeff.toTex()}\\ln|${a}x ${fmtSigned(b)}| + C}.$$` }]
    };
  } else if (kind === 'exp') {
    const c = randChoice([1, 2, 3, 4]);
    const coeff = new Frac(c, a);
    return {
      id, num, genKind: 'int_lin_sub', title: 'Lineáris helyettesítés (exponenciális)',
      prompt: `Határozza meg! $$\\int ${c === 1 ? '' : c}e^{${a}x ${fmtSigned(b)}}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*exp(${a}*x+(${b}))`, domain: [-0.5, 0.8],
      steps: [{ title: `1. Lineáris helyettesítés ($a=${a}$)`, body: `$$\\mathbf{${coeff.toTex()}e^{${a}x ${fmtSigned(b)}} + C}.$$` }]
    };
  } else if (kind === 'trig') {
    const c = randChoice([1, 2, 3]);
    const isCos = Math.random() < 0.5;
    const coeff = new Frac(isCos ? c : -c, a);
    return {
      id, num, genKind: 'int_lin_sub', title: 'Lineáris helyettesítés (trigonometrikus)',
      prompt: `Határozza meg! $$\\int ${c === 1 ? '' : c}\\${isCos ? 'cos' : 'sin'}(${a}x ${fmtSigned(b)})\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*${isCos ? 'sin' : 'cos'}(${a}*x+(${b}))`, domain: [-1, 1],
      steps: [{ title: '1. Lineáris helyettesítés', body: `$$\\mathbf{${coeff.toTex()}\\${isCos ? 'sin' : 'cos'}(${a}x ${fmtSigned(b)}) + C}.$$` }]
    };
  } else {
    const c = randChoice([1, 2, 3, 4]);
    const coeff = new Frac(c, a);
    return {
      id, num, genKind: 'int_lin_sub', title: 'Lineáris helyettesítés ($\\operatorname{arctg}$)',
      prompt: `Határozza meg! $$\\int \\frac{${c}}{1 + (${a}x ${fmtSigned(b)})^2}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*arctan(${a}*x+(${b}))`, domain: [-1, 2],
      steps: [{ title: `1. $\\int \\frac{1}{1+u^2}du = \\operatorname{arctg} u$ + lineáris osztás $a=${a}$-vel`, body: `$$\\mathbf{${coeff.toTex()}\\operatorname{arctg}(${a}x ${fmtSigned(b)}) + C}.$$` }]
    };
  }
};

window.VARIANT_GENS.int_definite = function(id, num) {
  const kind = randChoice(['poly', 'ln', 'trig', 'lin_pow']);
  if (kind === 'poly') {
    const a = randChoice([3, 6]), b = randChoice([2, 4]), c = randInt(1, 5);
    const hi = randChoice([1, 2, 3]);
    const val = (a / 3) * Math.pow(hi, 3) - (b / 2) * hi * hi + c * hi;
    return {
      id, num, genKind: 'int_definite', title: 'Határozott integrál (Newton–Leibniz)',
      prompt: `Számítsa ki a pontos értéket! $$\\int_0^{${hi}} (${a}x^2 - ${b}x + ${c})\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val }],
      viz: { kind: 'func_1d', expr: `${a}*x^2 - ${b}*x + ${c}`, shadeInterval: [0, hi], xRange: [-0.5, hi + 0.8] },
      steps: [{ title: '1. Primitív függvény és behelyettesítés', body: `$$\\left[${a / 3 === 1 ? '' : a / 3}x^3 - ${b / 2 === 1 ? '' : b / 2}x^2 + ${c}x\\right]_0^{${hi}} = \\mathbf{${val}}.$$` }]
    };
  } else if (kind === 'ln') {
    const c = randInt(2, 7);
    return {
      id, num, genKind: 'int_definite', title: 'Határozott integrál ($1/x$)',
      prompt: `Számítsa ki! $$\\int_1^e \\frac{${c}}{x}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val: c }],
      viz: { kind: 'func_1d', expr: `${c}/x`, shadeInterval: [1, Math.E], xRange: [0.3, 3.4] },
      steps: [{ title: '1. Newton–Leibniz', body: `$[${c}\\ln x]_1^e = ${c}\\ln e - ${c}\\ln 1 = ${c}\\cdot 1 - 0 = \\mathbf{${c}}$.` }]
    };
  } else if (kind === 'lin_pow') {
    const a = randChoice([2, 3]), p = randChoice([3, 4]);
    const val = (Math.pow(a + 1, p + 1) - 1) / (a * (p + 1));
    const f = new Frac(Math.pow(a + 1, p + 1) - 1, a * (p + 1));
    return {
      id, num, genKind: 'int_definite', title: 'Határozott integrál lineáris helyettesítéssel',
      prompt: `Számítsa ki a pontos értéket! $$\\int_0^1 (${a}x + 1)^{${p}}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val }],
      viz: { kind: 'func_1d', expr: `(${a}*x+1)^${p}`, shadeInterval: [0, 1], xRange: [-0.2, 1.3] },
      steps: [{ title: '1. Lineáris helyettesítés + Newton–Leibniz', body: `$\\left[\\frac{(${a}x+1)^{${p + 1}}}{${a * (p + 1)}}\\right]_0^1 = \\frac{${Math.pow(a + 1, p + 1)} - 1}{${a * (p + 1)}} = \\mathbf{${f.toTex()}}$.` }]
    };
  } else {
    const a = randInt(1, 5), b = randInt(1, 5);
    const val = a + b;
    return {
      id, num, genKind: 'int_definite', title: 'Határozott trigonometrikus integrál',
      prompt: `Számítsa ki! $$\\int_0^{\\pi/2} (${a === 1 ? '' : a}\\sin x + ${b === 1 ? '' : b}\\cos x)\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val }],
      viz: { kind: 'func_1d', expr: `${a}*sin(x)+${b}*cos(x)`, shadeInterval: [0, Math.PI / 2], xRange: [-0.3, 2.1] },
      steps: [{ title: '1. Newton–Leibniz $[0, \\pi/2]$-n', body: `$[-${a}\\cos x + ${b}\\sin x]_0^{\\pi/2} = (0 + ${b}) - (-${a} + 0) = \\mathbf{${val}}$.` }]
    };
  }
};

window.VARIANT_GENS.int_parts_lin = function(id, num) {
  const kind = randChoice(['exp', 'sin', 'cos']);
  const a = randChoice([1, 2, 3]), b = randNonZero(-4, 4);
  const linTex = `${a === 1 ? '' : a}x ${fmtSigned(b)}`;
  if (kind === 'exp') {
    const k = randChoice([1, 2, 3]);
    // int (ax+b) e^(kx) dx = ((ax+b)/k - a/k^2) e^(kx)
    return {
      id, num, genKind: 'int_parts_lin', title: 'Parciális integrálás (lineáris × exponenciális)',
      prompt: `Határozza meg parciális integrálással! $$\\int (${linTex})e^{${k === 1 ? '' : k}x}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `((${a}*x+(${b}))/${k} - ${a}/${k * k})*exp(${k}*x)`, domain: [-1, 1],
      steps: [
        { title: '1. Tényezők megválasztása', body: `$f(x) = ${linTex} \\implies f'(x) = ${a}$; $g'(x) = e^{${k === 1 ? '' : k}x} \\implies g(x) = \\frac{1}{${k}}e^{${k === 1 ? '' : k}x}$.`, why: 'Mindig a lineáris polinomot deriváljuk, mert deriváltja konstans!' },
        { title: '2. Parciális integrálási képlet', body: `$$\\frac{${linTex}}{${k}}e^{${k === 1 ? '' : k}x} - \\frac{${a}}{${k}}\\int e^{${k === 1 ? '' : k}x}\\,dx = \\mathbf{\\left(\\frac{${linTex}}{${k}} - \\frac{${a}}{${k * k}}\\right)e^{${k === 1 ? '' : k}x} + C}.$$` }
      ]
    };
  } else if (kind === 'sin') {
    const k = randChoice([1, 2]);
    return {
      id, num, genKind: 'int_parts_lin', title: 'Parciális integrálás (lineáris × szinusz)',
      prompt: `Határozza meg parciális integrálással! $$\\int (${linTex})\\sin(${k === 1 ? '' : k}x)\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `-(${a}*x+(${b}))*cos(${k}*x)/${k} + ${a}*sin(${k}*x)/${k * k}`, domain: [-2, 2],
      steps: [
        { title: '1. Tényezők', body: `$f = ${linTex} \\implies f' = ${a}$; $g' = \\sin(${k === 1 ? '' : k}x) \\implies g = -\\frac{1}{${k}}\\cos(${k === 1 ? '' : k}x)$.` },
        { title: '2. Végeredmény', body: `$$\\mathbf{-\\frac{${linTex}}{${k}}\\cos(${k === 1 ? '' : k}x) + \\frac{${a}}{${k * k}}\\sin(${k === 1 ? '' : k}x) + C}.$$` }
      ]
    };
  } else {
    const k = randChoice([1, 2]);
    return {
      id, num, genKind: 'int_parts_lin', title: 'Parciális integrálás (lineáris × koszinusz)',
      prompt: `Határozza meg parciális integrálással! $$\\int (${linTex})\\cos(${k === 1 ? '' : k}x)\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${a}*x+(${b}))*sin(${k}*x)/${k} + ${a}*cos(${k}*x)/${k * k}`, domain: [-2, 2],
      steps: [
        { title: '1. Tényezők', body: `$f = ${linTex} \\implies f' = ${a}$; $g' = \\cos(${k === 1 ? '' : k}x) \\implies g = \\frac{1}{${k}}\\sin(${k === 1 ? '' : k}x)$.` },
        { title: '2. Végeredmény', body: `$$\\mathbf{\\frac{${linTex}}{${k}}\\sin(${k === 1 ? '' : k}x) + \\frac{${a}}{${k * k}}\\cos(${k === 1 ? '' : k}x) + C}.$$` }
      ]
    };
  }
};

window.VARIANT_GENS.int_parts_ln = function(id, num) {
  const n = randChoice([1, 2, 3, 4]);
  const c = randChoice([1, 2, 3]);
  const p1 = n + 1;
  return {
    id, num, genKind: 'int_parts_ln', title: 'Parciális integrálás (polinom × logaritmus)',
    prompt: `Határozza meg parciális integrálással ($x > 0$)! $$\\int ${c === 1 ? '' : c}x^{${n}}\\ln x\\,dx = \\;?$$`,
    type: 'antideriv', answerExpr: `${c}*(x^${p1}/${p1}*ln(x) - x^${p1}/${p1 * p1})`, domain: [0.5, 3],
    steps: [
      { title: '1. Tényezők megválasztása (itt a logaritmust deriváljuk!)', body: `$f(x) = \\ln x \\implies f'(x) = \\frac{1}{x}$; $g'(x) = ${c === 1 ? '' : c}x^${n} \\implies g(x) = \\frac{${c}x^${p1}}{${p1}}$.`, why: 'A logaritmus deriváltja $1/x$, ami gyönyörűen kiejt egy $x$-et a polinomból!' },
      { title: '2. Végeredmény', body: `$$\\frac{${c}x^${p1}}{${p1}}\\ln x - \\frac{${c}}{${p1}}\\int x^${n}\\,dx = \\mathbf{\\frac{${c}x^${p1}}{${p1}}\\ln x - \\frac{${c}x^${p1}}{${p1 * p1}} + C}.$$` }
    ]
  };
};

window.VARIANT_GENS.int_u_sub = function(id, num) {
  const kind = randChoice(['poly_pow', 'frac_ln', 'exp_sq', 'ln_x']);
  if (kind === 'poly_pow') {
    const k = randChoice([2, 3]), c = randInt(1, 5), p = randChoice([3, 4, 5]);
    return {
      id, num, genKind: 'int_u_sub', title: 'Integrálás $u = g(x)$ helyettesítéssel',
      prompt: `Határozza meg $u = x^${k} + ${c}$ helyettesítéssel! $$\\int ${k}x^{${k - 1 === 1 ? '' : k - 1}}(x^${k} + ${c})^${p}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(x^${k}+${c})^${p + 1}/${p + 1}`, domain: [0.2, 1.4],
      steps: [{ title: `1. $u = x^${k} + ${c} \\implies du = ${k}x^{${k - 1 === 1 ? '' : k - 1}}\\,dx$`, body: `$$\\int u^${p}\\,du = \\frac{u^${p + 1}}{${p + 1}} + C = \\mathbf{\\frac{(x^${k}+${c})^${p + 1}}{${p + 1}} + C}.$$` }]
    };
  } else if (kind === 'frac_ln') {
    const c = randInt(2, 9), a = randChoice([1, 2, 3]);
    const coeff = new Frac(a, 2);
    return {
      id, num, genKind: 'int_u_sub', title: 'Helyettesítés ($f\'/f \\implies \\ln|f|$)',
      prompt: `Határozza meg $u = x^2 + ${c}$ helyettesítéssel! $$\\int \\frac{${a === 1 ? '' : a}x}{x^2 + ${c}}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*ln(x^2+${c})`, domain: [-2, 2],
      steps: [{ title: `1. $u = x^2+${c}, du = 2x\\,dx$`, body: `$$${coeff.toTex()}\\int \\frac{1}{u}\\,du = \\mathbf{${coeff.toTex()}\\ln(x^2+${c}) + C}.$$` }]
    };
  } else if (kind === 'exp_sq') {
    const a = randChoice([1, 2, 3, 4]);
    const coeff = new Frac(a, 2);
    return {
      id, num, genKind: 'int_u_sub', title: 'Helyettesítés ($x e^{x^2}$)',
      prompt: `Határozza meg $u = x^2$ helyettesítéssel! $$\\int ${a === 1 ? '' : a}x\\,e^{x^2}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(${coeff.toStr()})*exp(x^2)`, domain: [-1.2, 1.2],
      steps: [{ title: '1. $u = x^2, du = 2x\\,dx$', body: `$$${coeff.toTex()}\\int e^u\\,du = \\mathbf{${coeff.toTex()}e^{x^2} + C}.$$` }]
    };
  } else {
    const p = randChoice([1, 2, 3]);
    return {
      id, num, genKind: 'int_u_sub', title: 'Helyettesítés ($u = \\ln x$)',
      prompt: `Határozza meg $u = \\ln x$ helyettesítéssel ($x>0$)! $$\\int \\frac{(\\ln x)^{${p}}}{x}\\,dx = \\;?$$`,
      type: 'antideriv', answerExpr: `(ln(x))^${p + 1}/${p + 1}`, domain: [0.6, 3],
      steps: [{ title: '1. $u = \\ln x, du = \\frac{1}{x}\\,dx$', body: `$$\\int u^${p}\\,du = \\mathbf{\\frac{(\\ln x)^${p + 1}}{${p + 1}} + C}.$$` }]
    };
  }
};

window.VARIANT_GENS.int_improper = function(id, num) {
  const kind = randChoice(['exp_inf', 'pow_inf', 'arctg_inf', 'sing_sqrt']);
  if (kind === 'exp_inf') {
    const c = randInt(2, 7), k = randInt(2, 5), a = randInt(0, 3);
    const ans = new Frac(c, k);
    return {
      id, num, genKind: 'int_improper', title: 'Improprius integrál (exponenciális)',
      prompt: `Számítsa ki az improprius integrál értékét! $$\\int_{${a}}^\\infty ${c}e^{-${k}x ${a ? `+ ${k * a}` : ''}}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val: ans.val() }],
      viz: { kind: 'func_1d', expr: `${c}*exp(-${k}*(x-${a}))`, shadeInterval: [a, a + 4], xRange: [a - 0.3, a + 4.3] },
      steps: [{ title: '1. Határérték $R\\to\\infty$-re', body: `$$\\lim_{R\\to\\infty}\\left[-${ans.toTex()}e^{-${k}x${a ? `+${k * a}` : ''}}\\right]_{${a}}^R = 0 - \\left(-${ans.toTex()}e^0\\right) = \\mathbf{${ans.toTex()}}.$$ Konvergens!` }]
    };
  } else if (kind === 'pow_inf') {
    const p = randChoice([2, 3, 4]), c = randInt(1, 6);
    const ans = new Frac(c, p - 1);
    return {
      id, num, genKind: 'int_improper', title: 'Improprius integrál ($1/x^p$, $p>1$)',
      prompt: `Számítsa ki! $$\\int_1^\\infty \\frac{${c}}{x^${p}}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val: ans.val() }],
      steps: [{ title: '1. Primitív és határérték', body: `$\\lim_{R\\to\\infty}\\left[-\\frac{${c}}{${p - 1}x^{${p - 1}}}\\right]_1^R = 0 + ${ans.toTex()} = \\mathbf{${ans.toTex()}}$.` }]
    };
  } else if (kind === 'arctg_inf') {
    const a = randChoice([2, 3, 4, 5]);
    const val = Math.PI / a;
    return {
      id, num, genKind: 'int_improper', title: 'Improprius integrál $(-\\infty, +\\infty)$',
      prompt: `Számítsa ki! $$\\int_{-\\infty}^{\\infty} \\frac{1}{1 + ${a * a}x^2}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val }],
      hint: `Beírhatod \`pi/${a}\` alakban is!`,
      steps: [{ title: '1. Lineáris helyettesítés és $\\operatorname{arctg}(\\pm\\infty) = \\pm\\frac{\\pi}{2}$', body: `$\\left[\\frac{1}{${a}}\\operatorname{arctg}(${a}x)\\right]_{-\\infty}^{\\infty} = \\frac{1}{${a}}\\left(\\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right)\\right) = \\mathbf{\\frac{\\pi}{${a}}}$.` }]
    };
  } else {
    const b = randChoice([4, 9, 16]);
    const r = Math.sqrt(b);
    const val = 2 * r;
    return {
      id, num, genKind: 'int_improper', title: 'Másodfajú improprius integrál (nem korlátos végpont)',
      prompt: `Vizsgálja meg és számítsa ki! $$\\int_0^{${b}} \\frac{1}{\\sqrt{${b} - x}}\\,dx = \\;?$$`,
      type: 'numbers', fields: [{ label: 'Integrál értéke', val }],
      steps: [{ title: `1. Határérték $t\\to ${b}^-$`, body: `$\\lim_{t\\to ${b}^-} [-2\\sqrt{${b}-x}]_0^t = 0 + 2\\sqrt{${b}} = \\mathbf{${val}}$. Konvergens!` }]
    };
  }
};

// Dispatcher: Given ANY exercise object, generate a fresh variant of the EXACT same subtype!
function generateVariantForExercise(ex) {
  const gk = ex.genKind || inferGenKind(ex);
  let res = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const uid = makeUid('var');
    if (window.VARIANT_GENS[gk]) res = window.VARIANT_GENS[gk](uid, ex.num);
    else res = generateSingleRandomProblem(gk, ex.num);
    if (res && res.prompt !== ex.prompt) break;
  }
  if (res) {
    res.num = ex.num;
    res.pts = ex.pts;
    res.genKind = gk;
    res._isVariant = true;
    res._origId = ex._origId || ex.id;
  }
  return res;
}

function inferGenKind(ex) {
  const txt = ((ex.title || '') + ' ' + (ex.prompt || '')).toLowerCase();
  if (txt.includes('kvantor') || (txt.includes('\\forall') && txt.includes('\\exists'))) return 'quantifier';
  if (txt.includes('küszöb') || (txt.includes('monotonitás') && txt.includes('a_n'))) return 'seq_eps_n';
  if (txt.includes('konjugál') || (txt.includes('\\sqrt') && txt.includes('n^2'))) return 'seq_radical';
  if (txt.includes('exponenciális') && txt.includes('lim')) return 'seq_e_exp';
  if (txt.includes('e-alak') || txt.includes('1^\\infty')) return 'seq_e_exp';
  if (txt.includes('szinusz')) return 'sine_transform';
  if (txt.includes('inverz')) return 'func_inv_lin';
  if (txt.includes('burkoló') && txt.includes('/x')) return 'envelope_cos_x';
  if (txt.includes('burkoló')) return 'func_damped';
  if (txt.includes('érintő')) return 'tangent';
  if (txt.includes('taylor')) return 'taylor';
  if (txt.includes('kettős') || txt.includes('\\iint')) return 'double_integral';
  if (txt.includes('improprius') || txt.includes('^\\infty') || txt.includes('_{-\\infty}')) return 'int_improper';
  if (txt.includes('parciális') && txt.includes('\\ln')) return 'int_parts_ln';
  if (txt.includes('parciális')) return 'int_parts_lin';
  if (txt.includes('lineáris helyettesítés')) return 'int_lin_sub';
  if (txt.includes('határozott integrál')) return 'int_definite';
  if (txt.includes('helyettesítés') && txt.includes('\\int')) return 'int_u_sub';
  if (txt.includes('\\int')) return 'int_basic';
  if (txt.includes('gradiens') || txt.includes('irány')) return 'grad_2d';
  if (txt.includes('szélsőérték') && txt.includes('f(x,y)')) return 'extrema_2d';
  if (txt.includes('doboz') || txt.includes('térfogat')) return 'opt_box';
  if (txt.includes('optimaliz') || txt.includes('plakát') || txt.includes('torta') || txt.includes('kert') || txt.includes('poszter') || txt.includes('fénykép')) return 'optimization';
  if (txt.includes('divergencia') || txt.includes('rotáció')) return 'advanced_vec';
  if (txt.includes('konvexitás') && txt.includes('e^{')) return 'conv_gauss';
  if (txt.includes('függvényvizsgálat')) return 'full_analysis';
  return 'seq_radical';
}
