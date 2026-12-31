// ============================================================
// 2026-OS KIEMELT ANYAG — ZH A, ZH B ÉS NAGY GYAKORLÓ FELADATSOR (1–8. FEJEZET)
// Minden feladat pontos sorrendben a legfrissebb 2026-os SZE PDF-ek alapján!
// Minden kártya rendelkezik pontos genKind-del az "Új számokkal" gombhoz!
// ============================================================

window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.PACK_2026 = window.APP_DATA.PACK_2026 || {};

// ============================================================
// 1. 2026 ZH A (2026.11.10. — 6 feladat pontos sorrendben)
// ============================================================
window.APP_DATA.PACK_2026.zh_2026_a = {
  id: 'zh_2026_a',
  badge: '26-A',
  date: 'SZE Győr · 2026.11.10.',
  title: '2026 ZH A-csoport (Teljes feladatsor)',
  subtitle: 'A legfrissebb 2026-os 1. ZH A-csoport összes feladata pontos sorrendben (1–6. feladat). Minden kártyán az „Új számokkal” gombbal ugyanezen altípus új példáját generálhatod!',
  exercises: [
    {
      id: 'z26a_1', num: 1, genKind: 'seq_e_exp', title: 'Exponenciális sorozat határértéke (ZH A · 1. feladat)',
      prompt: 'Határozza meg az alábbi sorozat határértékét! $$a_n = \\frac{5\\cdot 3^{2n+3} - 5\\cdot 4^{2n+1}}{4\\cdot 2^{4n+2} + 3\\cdot 9^{n-2} + 2}, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$',
      type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: -5 / 4 }],
      viz: { kind: 'sequence', fn: n => (135 * Math.pow(9 / 16, n) - 20) / (16 + (1 / 27) * Math.pow(9 / 16, n) + 2 / Math.pow(16, n)), limit: -1.25, epsBand: 0.12, nStart: 1, nEnd: 16 },
      steps: [
        { title: '1. Minden hatvány átírása $b^n$ alakra', body: 'Számláló: $5\\cdot 3^3\\cdot (3^2)^n - 5\\cdot 4\\cdot (4^2)^n = 135\\cdot 9^n - 20\\cdot 16^n$.<br>Nevező: $4\\cdot 2^2\\cdot (2^4)^n + \\frac{3}{9^2}\\cdot 9^n + 2 = 16\\cdot 16^n + \\frac{1}{27}\\cdot 9^n + 2$.', why: 'Csak azonos $n$-edik hatványra hozva látszik tisztán, hogy $16^n$ a domináns exponenciális tag!' },
        { title: '2. Osztás a legnagyobb alappal ($16^n$-nel)', body: '$$a_n = \\frac{135\\left(\\frac{9}{16}\\right)^n - 20}{16 + \\frac{1}{27}\\left(\\frac{9}{16}\\right)^n + \\frac{2}{16^n}}.$$ Mivel $0 < \\frac{9}{16} < 1$, ezért $\\left(\\frac{9}{16}\\right)^n \\to 0$ és $\\frac{2}{16^n} \\to 0$.' },
        { title: '3. Végeredmény', body: '$$\\lim_{n\\to\\infty} a_n = \\frac{-20}{16} = \\mathbf{-\\frac{5}{4}}.$$' }
      ]
    },
    {
      id: 'z26a_2', num: 2, genKind: 'seq_eps_n', title: 'Monotonitás, határérték és $\\varepsilon$–$N$ küszöbindex (ZH A · 2. feladat)',
      prompt: 'Állapítsa meg az $$a_n = \\frac{4n - 3}{2n + 5}$$ sorozat monotonitását $n \\ge 1$ esetén! Határozza meg $A$ határértékét, és adjon meg olyan $N$ küszöbindexet, hogy $\\forall n \\ge N: |a_n - A| < 0.001$ teljesüljön!',
      type: 'multipart',
      parts: [
        { kind: 'select', label: 'Monotonitás ($n\\ge 1$):', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
        { kind: 'num', label: 'Határérték $A$', val: 2 },
        { kind: 'num', label: 'Küszöbindex $N$ (legkisebb: 6498)', minValid: 6498, placeholder: 'pl. 6498' }
      ],
      viz: { kind: 'sequence', fn: n => (4 * n - 3) / (2 * n + 5), limit: 2, epsBand: 0.25, nStart: 1, nEnd: 28 },
      steps: [
        { title: '1. Monotonitás ($a_{n+1} - a_n$)', body: '$$a_{n+1} - a_n = \\frac{4n+1}{2n+7} - \\frac{4n-3}{2n+5} = \\frac{(4n+1)(2n+5) - (4n-3)(2n+7)}{(2n+7)(2n+5)} = \\frac{26}{(2n+7)(2n+5)} > 0.$$ Mivel $n\\ge 1$-re a nevező pozitív, a sorozat <strong>szigorúan monoton növekvő</strong>.' },
        { title: '2. Határérték', body: '$A = \\lim_{n\\to\\infty} \\frac{4 - 3/n}{2 + 5/n} = \\frac{4}{2} = \\mathbf{2}$.' },
        { title: '3. Küszöbindex $\\varepsilon = 0.001$-hez', body: '$|a_n - 2| = \\left|\\frac{4n-3 - (4n+10)}{2n+5}\\right| = \\frac{13}{2n+5} < 0.001 \\iff 2n + 5 > 13000 \\iff 2n > 12995 \\iff n > 6497.5 \\implies \\mathbf{N = 6498}$.' }
      ]
    },
    {
      id: 'z26a_3', num: 3, genKind: 'sine_transform', title: 'Szinuszfüggvény leolvasása ábráról (ZH A · 3. feladat)',
      prompt: 'Az ábrán a szinuszfüggvény lineáris transzformációjával keletkező $f$ függvény egy periódusa látható. Mi $f$ képlete?' + renderTrigGraphSVG({ fn: x => -6 * Math.sin((Math.PI / 2) * x) + 3, xStart: -2, xEnd: 2, yMin: -3, yMax: 9 }),
      type: 'expr', answerExpr: '-6*sin(pi/2*x) + 3', domain: [-2, 2],
      placeholder: 'pl. -6*sin(pi/2*x) + 3',
      hint: 'Bármely ekvivalens `sin(...)` vagy `cos(...)` képlet elfogadott! Kattints az „↻ Új számokkal” gombra új szinusz/koszinusz ábrához!',
      viz: {
        kind: 'func_1d', expr: '-6*sin(pi/2*x)+3', hAsym: [3], xRange: [-2.5, 2.5], yRange: [-5, 11],
        points: [{ x: -1, y: 9, label: 'max(-1,9)', color: 'ok' }, { x: 1, y: -3, label: 'min(1,-3)', color: 'err' }, { x: 0, y: 3, label: '(0,3)', color: 'warn' }]
      },
      steps: [
        { title: '1. Amplitúdó és középvonal', body: '$|A| = \\frac{f_{\\max} - f_{\\min}}{2} = \\frac{9 - (-3)}{2} = \\mathbf{6}$, középvonal $D = \\frac{9 + (-3)}{2} = \\mathbf{3}$.' },
        { title: '2. Periódus és körfrekvencia', body: 'Egy teljes periódus $[-2, 2]$-n fut végig, így $T = 2 - (-2) = 4 \\implies \\omega = \\frac{2\\pi}{4} = \\mathbf{\\frac{\\pi}{2}}$.' },
        { title: '3. Előjel / fáziseltolás ellenőrzése', body: 'Az origóban $f(0) = 3$ (középvonalon van), de $x=0$-tól jobbra CSÖKKEN ($f(1) = -3$, míg $f(-1) = 9$), tehát a szinusz tükrözve van: $$f(x) = \\mathbf{-6\\sin\\left(\\frac{\\pi}{2}x\\right) + 3}.$$', why: 'Bármely ekvivalens alak, pl. $6\\sin(\\frac{\\pi}{2}x + \\pi) + 3$ vagy $6\\cos(\\frac{\\pi}{2}(x+1)) + 3$ is 100%-osan elfogadott!' }
      ]
    },
    {
      id: 'z26a_4', num: 4, genKind: 'conv_gauss', title: 'Konvexitásvizsgálat: $f(x) = e^{4 - x^2}$ (ZH A · 4. feladat)',
      prompt: 'Végezze el az $$f(x) = e^{4 - x^2}$$ függvény konvexitásának vizsgálatát! Adja meg a pozitív inflexiós helyet, az inflexiós pont függvényértékét, és hogy a $(-x_I, x_I)$ belső intervallumon konvex vagy konkáv-e!',
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Pozitív inflexiós hely $x_I > 0$', val: 1 / Math.SQRT2, placeholder: 'pl. 1/sqrt(2)' },
        { kind: 'num', label: 'Függvényérték $f(x_I)$', val: Math.exp(3.5), placeholder: 'pl. e^(7/2)' },
        { kind: 'select', label: 'A $(-1/\\sqrt{2}, 1/\\sqrt{2})$ intervallumon:', val: 'concave', options: [{ v: 'concave', t: 'Konkáv (f\'\' < 0)' }, { v: 'convex', t: 'Konvex (f\'\' > 0)' }] }
      ],
      viz: {
        kind: 'func_1d', expr: 'exp(4-x^2)', hAsym: [0], xRange: [-2.4, 2.4], yRange: [-3, 60],
        points: [{ x: -1 / Math.SQRT2, y: Math.exp(3.5), label: 'inf₁(-1/√2)', color: 'warn' }, { x: 1 / Math.SQRT2, y: Math.exp(3.5), label: 'inf₂(1/√2)', color: 'warn' }]
      },
      steps: [
        { title: '1. Első és második derivált', body: '$f\'(x) = -2x\\,e^{4-x^2}$.<br>Szorzatszabállyal: $f\'\'(x) = (-2)e^{4-x^2} + (-2x)(-2x)e^{4-x^2} = (4x^2 - 2)e^{4-x^2}$.' },
        { title: '2. Előjelvizsgálat és inflexiós pontok', body: 'Mivel $e^{4-x^2} > 0$, $f\'\'(x) = 0 \\iff 4x^2 - 2 = 0 \\iff x = \\pm\\mathbf{\\frac{1}{\\sqrt{2}}}$.<br>• Konvex ($f\'\'>0$): $(-\\infty, -\\frac{1}{\\sqrt{2}}) \\cup (\\frac{1}{\\sqrt{2}}, \\infty)$<br>• <strong>Konkáv ($f\'\'<0$):</strong> $(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}})$<br>• Inflexiós pontok: $\\left(\\pm\\frac{1}{\\sqrt{2}},\\; \\mathbf{e^{7/2}}\\right)$.', why: 'Klasszikus Gauss-haranggörbe: a csúcs körül konkáv (lefelé görbül), a két oldalsó "szoknyán" konvex (felfelé görbül)!' }
      ]
    },
    {
      id: 'z26a_5', num: 5, genKind: 'grad_2d_rat', title: 'Kétváltozós értelmezési tartomány és gradiens (ZH A · 5. feladat, 3D!)',
      prompt: 'Adott az $$f(x, y) = \\frac{y^2 - 2x}{x^2 + y}$$ függvény és a $P(-2, 1)$ pont. Határozza meg $\\nabla f(-2, 1)$-et és a <strong>legnagyobb csökkenés</strong> irányát!',
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: '$\\nabla f(-2, 1) =$', val: [2 / 5, 1 / 5] },
        { kind: 'dir2', label: 'Legnagyobb csökkenés iránya $v_{\\min} =$', val: [-2, -1] }
      ],
      hint: 'Normált $(-2/\\sqrt{5}, -1/\\sqrt{5})$ vagy nem normált $(-2, -1)$ irányvektor is elfogadott!',
      viz: {
        kind: 'surface_3d', expr: '(y^2 - 2*x)/(x^2 + y)', domainCheck: (x, y) => Math.abs(x * x + y) > 0.3,
        xRange: [-4.5, 1.5], yRange: [-1.5, 4], zCap: 6,
        pointP: [-2, 1], grad: [0.4, 0.2],
        caption3D: '3D felület z = (y²-2x)/(x²+y) · Kizárt görbe: y = -x² · Piros nyíl: -∇f'
      },
      steps: [
        { title: '1. Értelmezési tartomány és $P(-2, 1)$ ellenőrzése', body: '$x^2 + y \\neq 0 \\iff y \\neq -x^2$, tehát a sík az $y = -x^2$ parabola kivételével. $P(-2,1)$-ben $(-2)^2 + 1 = 5 \\neq 0$ (belső pont!), $f(-2,1) = \\frac{5}{5} = 1$.' },
        { title: '2. Parciális deriváltak és gradiens $P$-ben', body: '$f_x = \\frac{-2(x^2+y) - 2x(y^2-2x)}{(x^2+y)^2} \\implies f_x(-2,1) = \\frac{-10 + 20}{25} = \\mathbf{\\frac{2}{5}}$.<br>$f_y = \\frac{2y(x^2+y) - (y^2-2x)}{(x^2+y)^2} \\implies f_y(-2,1) = \\frac{10 - 5}{25} = \\mathbf{\\frac{1}{5}}$.' },
        { title: '3. Csökkenési irányok és legmeredekebb csökkenés', body: 'Csökken, ha $D_v f(P) = \\frac{2}{5}v_1 + \\frac{1}{5}v_2 < 0 \\iff 2v_1 + v_2 < 0$.<br>Legnagyobb csökkenés iránya: $v_{\\min} = -\\frac{\\nabla f}{\\|\\nabla f\\|} = \\mathbf{\\left(-\\frac{2}{\\sqrt{5}},\\; -\\frac{1}{\\sqrt{5}}\\right)}$ ($D_{v_{\\min}}f = -\\frac{\\sqrt{5}}{5}$).' }
      ]
    },
    {
      id: 'z26a_6', num: 6, genKind: 'extrema_2d_zh', title: 'Kétváltozós szélsőérték: $f(x,y) = x^2 - 6xy + y^3$ (ZH A · 6. feladat, 3D!)',
      prompt: 'Határozza meg, hol és milyen szélsőértéke van az $$f(x, y) = x^2 - 6xy + y^3$$ függvénynek!',
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: 'Nyeregpont', val: [0, 0] },
        { kind: 'vec2', label: 'Lokális minimumhely', val: [18, 6] },
        { kind: 'num', label: 'Lokális minimumérték $f(18, 6)$', val: -108 }
      ],
      viz: {
        kind: 'surface_3d', expr: '(x/6)^2 - 6*(x/6)*(y/2) + (y/2)^3',
        xRange: [-2, 4.5], yRange: [-2, 4.5], zCap: 45,
        critPoints: [{ x: 0, y: 0, kind: 'saddle', label: 'NYEREG(0,0)' }, { x: 3, y: 3, kind: 'min', label: 'MIN(18,6)' }],
        caption3D: 'Skálázott 3D tájkép: origóban nyeregpont, (18,6)-nál mély völgy (f = -108)'
      },
      steps: [
        { title: '1. Stacionárius pontok ($f_x = 0, f_y = 0$)', body: '$f_x = 2x - 6y = 0 \\implies x = 3y$.<br>$f_y = -6x + 3y^2 = 0 \\implies 3y^2 - 18y = 3y(y - 6) = 0 \\implies y = 0$ vagy $y = 6$.<br>Kritikus pontok: $P_1(0, 0)$ és $P_2(18, 6)$.' },
        { title: '2. Hesse-mátrix és determináns', body: '$f_{xx} = 2,\\; f_{xy} = -6,\\; f_{yy} = 6y \\implies D(x,y) = 12y - 36$.<br>• $P_1(0,0)$: $D = -36 < 0 \\implies$ <strong>nyeregpont</strong> ($f(0,0)=0$).<br>• $P_2(18,6)$: $D = 36 > 0, f_{xx} = 2 > 0 \\implies$ <strong>lokális minimum</strong>, értéke $f(18,6) = 324 - 648 + 216 = \\mathbf{-108}$.' },
        { title: '3. Globális szélsőérték', body: 'Mivel $f(0, y) = y^3 \\to \\pm\\infty$, a függvény sem felülről, sem alulról nem korlátos — globális szélsőértéke nincs!' }
      ]
    }
  ]
};

// ============================================================
// 2. 2026 ZH B (2026.11.10. — 6 feladat pontos sorrendben)
// ============================================================
window.APP_DATA.PACK_2026.zh_2026_b = {
  id: 'zh_2026_b',
  badge: '26-B',
  date: 'SZE Győr · 2026.11.10.',
  title: '2026 ZH B-csoport (Teljes feladatsor)',
  subtitle: 'A legfrissebb 2026-os 1. ZH B-csoport összes feladata pontos sorrendben (1–6. feladat). Minden feladatnál generálhatsz új számokat!',
  exercises: [
    {
      id: 'z26b_1', num: 1, genKind: 'seq_pow_zero', title: 'Hatványalakú sorozat határértéke (ZH B · 1. feladat)',
      prompt: 'Határozza meg az alábbi sorozat határértékét! $$a_n = \\left(\\frac{n - 3}{2n + 1}\\right)^{3n - 1}, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$',
      type: 'numbers', fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: 0 }],
      viz: { kind: 'sequence', fn: n => Math.pow((n - 3) / (2 * n + 1), 3 * n - 1), limit: 0, epsBand: 0.08, nStart: 4, nEnd: 18 },
      steps: [
        { title: '1. Alap és kitevő határértéke (NEM $1^\\infty$!)', body: 'Alap: $\\lim_{n\\to\\infty}\\frac{n-3}{2n+1} = \\frac{1}{2}$. Kitevő: $3n - 1 \\to +\\infty$.', why: 'Klasszikus ZH-csapda: sokan megpróbálják $e$-alakra hozni, pedig az alap $\\frac{1}{2} \\neq 1$!' },
        { title: '2. Indoklás rendőrelvvel', body: 'Minden $n \\ge 4$-re $0 < \\frac{n-3}{2n+1} < \\frac{1}{2}$, ezért $0 < a_n < \\left(\\frac{1}{2}\\right)^{3n-1} \\to 0 \\implies \\lim_{n\\to\\infty} a_n = \\mathbf{0}$.' }
      ]
    },
    {
      id: 'z26b_2', num: 2, genKind: 'seq_eps_n', title: 'Monotonitás, határérték és $\\varepsilon$–$N$ küszöbindex (ZH B · 2. feladat)',
      prompt: 'Állapítsa meg az $$a_n = \\frac{6n + 1}{3n + 5}$$ sorozat monotonitását $n \\ge 1$ esetén! Határozza meg $A$ határértékét, és adjon meg olyan $N$-et, hogy $\\forall n \\ge N: |a_n - A| < 0.01$!',
      type: 'multipart',
      parts: [
        { kind: 'select', label: 'Monotonitás ($n\\ge 1$):', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
        { kind: 'num', label: 'Határérték $A$', val: 2 },
        { kind: 'num', label: 'Küszöbindex $N$ (legkisebb: 299)', minValid: 299, placeholder: 'pl. 299' }
      ],
      viz: { kind: 'sequence', fn: n => (6 * n + 1) / (3 * n + 5), limit: 2, epsBand: 0.15, nStart: 1, nEnd: 28 },
      steps: [
        { title: '1. Monotonitás ($a_{n+1} - a_n$)', body: '$$a_{n+1} - a_n = \\frac{6n+7}{3n+8} - \\frac{6n+1}{3n+5} = \\frac{27}{(3n+8)(3n+5)} > 0.$$ Tehát $n\\ge 1$-re <strong>szigorúan monoton növekvő</strong>.' },
        { title: '2. Határérték és küszöbindex', body: '$A = \\frac{6}{3} = \\mathbf{2}$.<br>$|a_n - 2| = \\frac{9}{3n+5} < 0.01 \\iff 3n + 5 > 900 \\iff 3n > 895 \\iff n > 298.33 \\implies \\mathbf{N = 299}$.' }
      ]
    },
    {
      id: 'z26b_3', num: 3, genKind: 'envelope_cos_x', title: 'Függvényábrázolás burkológörbékkel: $\\frac{\\cos(2x)}{x}+4$ (ZH B · 3. feladat)',
      prompt: 'Ábrázolja és vizsgálja meg az $$f(x) = \\frac{\\cos(2x)}{x} + 4$$ függvényt! Adja meg a függőleges és vízszintes aszimptotát, valamint a felső burkológörbét ($x > 0$ esetén)!',
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Függőleges aszimptota $x =$', val: 0 },
        { kind: 'num', label: 'Vízszintes aszimptota $y =$', val: 4 },
        { kind: 'expr', label: 'Felső burkoló ($x>0$) $g_1(x) =$', answerExpr: '4 + 1/x', domain: [0.4, 4], placeholder: 'pl. 4 + 1/x' }
      ],
      viz: {
        kind: 'func_1d', expr: 'cos(2*x)/x + 4', envelopes: ['4 + 1/x', '4 - 1/x'], vAsym: [0], hAsym: [4],
        xRange: [-6.3, 6.3], yRange: [-2, 10],
        caption: 'f(x) = cos(2x)/x + 4 a g₁(x)=4+1/x és g₂(x)=4-1/x burkolók között'
      },
      steps: [
        { title: '1. Értelmezési tartomány és burkolók', body: '$\\mathcal{D}_f = \\mathbb{R}\\setminus\\{0\\}$ ($x=0$ függőleges aszimptota). Mivel $-1 \\le \\cos(2x) \\le 1$, a grafikon a $\\mathbf{g_{1,2}(x) = 4 \\pm \\frac{1}{x}}$ hiperbolák között hullámzik.' },
        { title: '2. Jellegzetes pontok és vízszintes aszimptota', body: '$\\cos(2x)=1 \\iff x=k\\pi$ (érinti a felső burkolót), $\\cos(2x)=-1 \\iff x=\\frac{\\pi}{2}+k\\pi$ (érinti az alsót), $\\cos(2x)=0 \\iff x=\\frac{\\pi}{4}+k\\frac{\\pi}{2}$ (metszi $y=4$-et).<br>$x\\to\\pm\\infty$ esetén $\\frac{\\cos(2x)}{x} \\to 0 \\implies$ vízszintes aszimptota $\\mathbf{y = 4}$.' }
      ]
    },
    {
      id: 'z26b_4', num: 4, genKind: 'mono_exp_div', title: 'Monotonitásvizsgálat: $f(x) = \\frac{e^x}{x+1}$ (ZH B · 4. feladat)',
      prompt: 'Végezze el az $$f(x) = \\frac{e^x}{x + 1}$$ függvény monotonitási vizsgálatát! Adja meg a kizárt pontot, a lokális minimumhelyet és a lokális minimumértéket!',
      type: 'multipart',
      parts: [
        { kind: 'num', label: 'Kizárt hely ($\\notin \\mathcal{D}_f$)', val: -1 },
        { kind: 'num', label: 'Lokális minimumhely $x_{\\min}$', val: 0 },
        { kind: 'num', label: 'Lokális minimumérték $f(0)$', val: 1 }
      ],
      viz: {
        kind: 'func_1d', expr: 'exp(x)/(x+1)', vAsym: [-1], hAsym: [0],
        xRange: [-4.5, 3.5], yRange: [-8, 12],
        points: [{ x: 0, y: 1, label: 'lok. min(0,1)', color: 'ok' }]
      },
      steps: [
        { title: '1. Értelmezési tartomány és derivált', body: '$\\mathcal{D}_f = \\mathbb{R}\\setminus\\{-1\\}$.<br>Hányadosszabállyal: $$f\'(x) = \\frac{e^x(x+1) - e^x\\cdot 1}{(x+1)^2} = \\frac{x e^x}{(x+1)^2}.$$' },
        { title: '2. Monotonitás és szélsőérték', body: 'Mivel $e^x > 0$ és $(x+1)^2 > 0$, a derivált előjele megegyezik $x$ előjelével:<br>• $(-\\infty, -1)$ és $(-1, 0)$: szigorúan csökken ($f\' < 0$)<br>• $(0, +\\infty)$: szigorúan nő ($f\' > 0$)<br>• <strong>Lokális minimum:</strong> $(0, 1)$. Globális szélsőérték nincs ($x\\to -1^-$ esetén $-\\infty$, $x\\to -1^+$ esetén $+\\infty$!).' }
      ]
    },
    {
      id: 'z26b_5', num: 5, genKind: 'grad_2d_rat', title: 'Kétváltozós értelmezési tartomány és gradiens (ZH B · 5. feladat, 3D!)',
      prompt: 'Adott az $$f(x, y) = \\frac{y^2 - 2x}{x^2 + y}$$ függvény és a $P(-2, 1)$ pont. Határozza meg $\\nabla f(-2, 1)$-et és a <strong>legnagyobb csökkenés</strong> irányát!',
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: '$\\nabla f(-2, 1) =$', val: [2 / 5, 1 / 5] },
        { kind: 'dir2', label: 'Legnagyobb csökkenés iránya $v_{\\min} =$', val: [-2, -1] }
      ],
      viz: {
        kind: 'surface_3d', expr: '(y^2 - 2*x)/(x^2 + y)', domainCheck: (x, y) => Math.abs(x * x + y) > 0.3,
        xRange: [-4.5, 1.5], yRange: [-1.5, 4], zCap: 6,
        pointP: [-2, 1], grad: [0.4, 0.2]
      },
      steps: [
        { title: '1. Értelmezési tartomány', body: '$\\mathcal{D}_f = \\mathbb{R}^2 \\setminus \\{(x,y): y = -x^2\\}$. $P(-2,1)$ belső pont, mert $(-2)^2+1 = 5 \\neq 0$.' },
        { title: '2. Gradiens és legmeredekebb csökkenés', body: '$\\nabla f(-2,1) = \\mathbf{\\left(\\frac{2}{5},\\; \\frac{1}{5}\\right)}$. Csökkenés feltétele: $2v_1 + v_2 < 0$. Legmeredekebb csökkenés egységvektora: $\\mathbf{\\left(-\\frac{2}{\\sqrt{5}},\\; -\\frac{1}{\\sqrt{5}}\\right)}$.' }
      ]
    },
    {
      id: 'z26b_6', num: 6, genKind: 'extrema_2d_zh', title: 'Kétváltozós szélsőérték: $f(x,y) = x^2 - 6xy + y^3$ (ZH B · 6. feladat, 3D!)',
      prompt: 'Határozza meg, hol és milyen szélsőértéke van az $$f(x, y) = x^2 - 6xy + y^3$$ függvénynek!',
      type: 'multipart',
      parts: [
        { kind: 'vec2', label: 'Nyeregpont', val: [0, 0] },
        { kind: 'vec2', label: 'Lokális minimumhely', val: [18, 6] },
        { kind: 'num', label: 'Lokális minimumérték $f(18, 6)$', val: -108 }
      ],
      viz: {
        kind: 'surface_3d', expr: '(x/6)^2 - 6*(x/6)*(y/2) + (y/2)^3',
        xRange: [-2, 4.5], yRange: [-2, 4.5], zCap: 45,
        critPoints: [{ x: 0, y: 0, kind: 'saddle', label: 'NYEREG(0,0)' }, { x: 3, y: 3, kind: 'min', label: 'MIN(18,6)' }]
      },
      steps: [
        { title: '1. Kritikus pontok', body: '$f_x = 2x - 6y = 0 \\implies x = 3y$; $f_y = -6x + 3y^2 = 3y(y-6) = 0 \\implies (0,0)$ és $(18,6)$.' },
        { title: '2. Hesse-mátrix osztályozás', body: '$D(x,y) = 12y - 36$.<br>• $(0,0)$: $D = -36 < 0 \\implies$ <strong>nyeregpont</strong>.<br>• $(18,6)$: $D = 36 > 0, f_{xx} = 2 > 0 \\implies$ <strong>lokális minimum</strong>, $f(18,6) = \\mathbf{-108}$.' }
      ]
    }
  ]
};

// ============================================================
// 3. 2026 NAGY GYAKORLÓ FELADATSOR (1–8. FEJEZET — ÖSSZES 57 FELADAT SORBAN!)
// ============================================================
window.APP_DATA.PACK_2026.gyak_2026 = {
  id: 'gyak_2026',
  badge: 'GYAK',
  date: 'SZE Győr · 2026-os Gyakorló Feladatsor',
  title: '2026 Nagy Gyakorló Feladatsor (1–8. fejezet)',
  subtitle: 'A teljes 2026-os gyakorló feladatsor minden egyes feladata pontos sorrendben (57 kidolgozott feladat). Válassz fejezetet felül, vagy menj végig sorban az összesen — bármelyik feladatnál kattints az „Új számokkal” gombra!',
  chapters: [
    // ---------- CH 1: SOROZATOK (12) ----------
    {
      id: 'ch1', num: '1. fejezet', short: '1. Sorozatok (12)', title: '1. Sorozatok határértéke (a–l)',
      exercises: [
        {
          id: 'g26_1a', num: '1(a)', genKind: 'seq_radical', title: 'Gyökös különbség konjugálttal',
          prompt: 'Határozza meg a határértéket! $$a_n = \\sqrt{9n^2 + 4n + 7} - 3n, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim a_n$', val: 2 / 3 }],
          viz: { kind: 'sequence', fn: n => Math.sqrt(9 * n * n + 4 * n + 7) - 3 * n, limit: 2 / 3, epsBand: 0.08, nStart: 1, nEnd: 24 },
          steps: [
            { title: '1. Konjugálttal bővítés ($\\infty - \\infty$)', body: '$$a_n = \\frac{(9n^2+4n+7) - 9n^2}{\\sqrt{9n^2+4n+7} + 3n} = \\frac{4n + 7}{\\sqrt{9n^2+4n+7} + 3n}.$$' },
            { title: '2. Osztás $n$-nel', body: '$$\\frac{4 + 7/n}{\\sqrt{9 + 4/n + 7/n^2} + 3} \\longrightarrow \\frac{4}{3+3} = \\mathbf{\\frac{2}{3}}.$$' }
          ]
        },
        {
          id: 'g26_1b', num: '1(b)', genKind: 'seq_radical', title: 'Két gyök különbsége',
          prompt: 'Határozza meg a határértéket! $$b_n = \\sqrt{4n^2 + 7n + 1} - \\sqrt{4n^2 - n + 3}, \\qquad \\lim_{n\\to\\infty} b_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim b_n$', val: 2 }],
          viz: { kind: 'sequence', fn: n => Math.sqrt(4 * n * n + 7 * n + 1) - Math.sqrt(4 * n * n - n + 3), limit: 2, epsBand: 0.1, nStart: 1, nEnd: 24 },
          steps: [
            { title: '1. Konjugálttal bővítés', body: '$$b_n = \\frac{(4n^2+7n+1) - (4n^2-n+3)}{\\sqrt{4n^2+7n+1} + \\sqrt{4n^2-n+3}} = \\frac{8n - 2}{\\sqrt{4n^2+7n+1} + \\sqrt{4n^2-n+3}}.$$' },
            { title: '2. Osztás $n$-nel', body: '$\\frac{8 - 2/n}{\\sqrt{4+\\dots} + \\sqrt{4-\\dots}} \\to \\frac{8}{2+2} = \\mathbf{2}$.' }
          ]
        },
        {
          id: 'g26_1c', num: '1(c)', genKind: 'seq_poly_rat', title: 'Harmadfokú polinom-tört',
          prompt: 'Határozza meg a határértéket! $$c_n = \\frac{5n^3 - 2n + 1}{2n^3 + 7n^2 - 4}, \\qquad \\lim_{n\\to\\infty} c_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim c_n$', val: 5 / 2 }],
          viz: { kind: 'sequence', fn: n => (5 * n * n * n - 2 * n + 1) / (2 * n * n * n + 7 * n * n - 4), limit: 2.5, epsBand: 0.25, nStart: 1, nEnd: 26 },
          steps: [{ title: '1. Osztás $n^3$-nel', body: '$c_n = \\frac{5 - 2/n^2 + 1/n^3}{2 + 7/n - 4/n^3} \\longrightarrow \\mathbf{\\frac{5}{2}}$.' }]
        },
        {
          id: 'g26_1d', num: '1(d)', genKind: 'seq_sqrt_rat', title: 'Gyökös tört ($\\sqrt{n^2+\\dots}$)',
          prompt: 'Határozza meg a határértéket! $$d_n = \\frac{\\sqrt{n^2 + 3n + 2}}{2n - 1}, \\qquad \\lim_{n\\to\\infty} d_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim d_n$', val: 0.5 }],
          viz: { kind: 'sequence', fn: n => Math.sqrt(n * n + 3 * n + 2) / (2 * n - 1), limit: 0.5, epsBand: 0.08, nStart: 1, nEnd: 26 },
          steps: [{ title: '1. $n$ kiemelése a gyökből ($n>0$)', body: '$d_n = \\frac{n\\sqrt{1 + 3/n + 2/n^2}}{n(2 - 1/n)} \\longrightarrow \\frac{\\sqrt{1}}{2} = \\mathbf{\\frac{1}{2}}$.' }]
        },
        {
          id: 'g26_1e', num: '1(e)', genKind: 'seq_pow_zero', title: 'Hatványalak ($0 < q < 1 \\implies 0$)',
          prompt: 'Határozza meg a határértéket! $$e_n = \\left(\\frac{2n - 2}{3n + 4}\\right)^{2n + 1}, \\qquad \\lim_{n\\to\\infty} e_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim e_n$', val: 0 }],
          viz: { kind: 'sequence', fn: n => Math.pow((2 * n - 2) / (3 * n + 4), 2 * n + 1), limit: 0, epsBand: 0.05, nStart: 2, nEnd: 16 },
          steps: [{ title: '1. Alap határértéke $\\frac{2}{3} < 1$', body: 'Mivel $\\lim \\frac{2n-2}{3n+4} = \\frac{2}{3} \\in (0, 1)$ és $2n+1 \\to +\\infty$, ezért $\\lim e_n = (2/3)^{+\\infty} = \\mathbf{0}$.' }]
        },
        {
          id: 'g26_1f', num: '1(f)', genKind: 'seq_pow_inf', title: 'Hatványalak ($q > 1 \\implies +\\infty$)',
          prompt: 'Határozza meg a határértéket! $$e_n = \\left(\\frac{5n - 2}{3n + 4}\\right)^{3n + 1}, \\qquad \\lim_{n\\to\\infty} e_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim e_n$ (írd: `inf`)', val: Infinity }],
          steps: [{ title: '1. Alap határértéke $\\frac{5}{3} > 1$', body: 'Mivel $\\lim \\frac{5n-2}{3n+4} = \\frac{5}{3} > 1$ és $3n+1 \\to +\\infty$, ezért $\\lim e_n = (5/3)^{+\\infty} = \\mathbf{+\\infty}$.' }]
        },
        {
          id: 'g26_1g', num: '1(g)', genKind: 'seq_e_exp', title: 'Nevezetes $e$-alak ($1^\\infty$)',
          prompt: 'Határozza meg a határértéket! $$f_n = \\left(\\frac{5n + 1}{5n - 2}\\right)^{3n - 4}, \\qquad \\lim_{n\\to\\infty} f_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim f_n$ (írd: `e^(9/5)`)', val: Math.exp(9 / 5) }],
          viz: { kind: 'sequence', fn: n => Math.pow((5 * n + 1) / (5 * n - 2), 3 * n - 4), limit: Math.exp(1.8), epsBand: 0.4, nStart: 2, nEnd: 30 },
          steps: [
            { title: '1. Átírás $1 + u_n$ alakra', body: '$\\frac{5n+1}{5n-2} = 1 + \\frac{3}{5n-2}$.' },
            { title: '2. Kitevő szorzata', body: '$\\lim_{n\\to\\infty} \\frac{3(3n-4)}{5n-2} = \\frac{9}{5} \\implies \\lim f_n = \\mathbf{e^{9/5}}$.' }
          ]
        },
        {
          id: 'g26_1h', num: '1(h)', genKind: 'seq_e_exp', title: 'Negatív kitevős $e$-alak',
          prompt: 'Határozza meg a határértéket! $$g_n = \\left(1 - \\frac{4}{n + 2}\\right)^{2n}, \\qquad \\lim_{n\\to\\infty} g_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim g_n$ (írd: `e^(-8)`)', val: Math.exp(-8) }],
          steps: [{ title: '1. Kitevő alakítása', body: '$g_n = \\left[\\left(1 + \\frac{-4}{n+2}\\right)^{n+2}\\right]^{\\frac{2n}{n+2}} \\longrightarrow (e^{-4})^2 = \\mathbf{e^{-8}}$.' }]
        },
        {
          id: 'g26_1i', num: '1(i)', genKind: 'seq_e_quad', title: 'Másodfokú törtes $e$-alak',
          prompt: 'Határozza meg a határértéket! $$h_n = \\left(\\frac{2n^2 + 3}{2n^2 - 5n + 1}\\right)^n, \\qquad \\lim_{n\\to\\infty} h_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim h_n$ (írd: `e^(5/2)`)', val: Math.exp(2.5) }],
          steps: [
            { title: '1. $1 + u_n$ felírása', body: '$\\frac{2n^2+3}{2n^2-5n+1} = 1 + \\frac{5n+2}{2n^2-5n+1}$.' },
            { title: '2. $n\\cdot u_n$ határértéke', body: '$\\lim_{n\\to\\infty} \\frac{5n^2+2n}{2n^2-5n+1} = \\frac{5}{2} \\implies \\lim h_n = \\mathbf{e^{5/2}}$.' }
          ]
        },
        {
          id: 'g26_1j', num: '1(j)', genKind: 'seq_e_exp', title: 'Exponenciális tört ($5^n$ domináns)',
          prompt: 'Határozza meg a határértéket! $$a_n = \\frac{4\\cdot 2^{n+1} - 3\\cdot 5^n}{7\\cdot 5^n + 2\\cdot 3^{n+2}}, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim a_n$', val: -3 / 7 }],
          steps: [{ title: '1. Osztás $5^n$-nel', body: '$a_n = \\frac{8(2/5)^n - 3}{7 + 18(3/5)^n} \\longrightarrow \\mathbf{-\\frac{3}{7}}$.' }]
        },
        {
          id: 'g26_1k', num: '1(k)', genKind: 'seq_e_exp', title: 'Exponenciális tört ($3^{2n} = 9^n$)',
          prompt: 'Határozza meg a határértéket! $$b_n = \\frac{3^{2n+1} + 2\\cdot 4^n}{5\\cdot 3^{2n} - 7\\cdot 2^{n+1}}, \\qquad \\lim_{n\\to\\infty} b_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim b_n$', val: 3 / 5 }],
          steps: [{ title: '1. Osztás $9^n = 3^{2n}$-nel', body: '$b_n = \\frac{3 + 2(4/9)^n}{5 - 14(2/9)^n} \\longrightarrow \\mathbf{\\frac{3}{5}}$.' }]
        },
        {
          id: 'g26_1l', num: '1(l)', genKind: 'seq_e_exp', title: 'Exponenciális tört ($2^{3n}=8^n$ vs $9^n$)',
          prompt: 'Határozza meg a határértéket! $$c_n = \\frac{2^{3n} - 5\\cdot 3^{2n}}{4\\cdot 7^n + 3\\cdot 9^n}, \\qquad \\lim_{n\\to\\infty} c_n = \\;?$$',
          type: 'numbers', fields: [{ label: '$\\lim c_n$', val: -5 / 3 }],
          steps: [{ title: '1. Átírás $b^n$ alakra és osztás $9^n$-nel', body: '$2^{3n} = 8^n$, $3^{2n} = 9^n$. Osztva $9^n$-nel: $c_n = \\frac{(8/9)^n - 5}{4(7/9)^n + 3} \\longrightarrow \\mathbf{-\\frac{5}{3}}$.' }]
        }
      ]
    },

    // ---------- CH 2: MONOTONITÁS & EPSILON-N (5) ----------
    {
      id: 'ch2', num: '2. fejezet', short: '2. Monotonitás & ε–N (5)', title: '2. Monotonitás, határérték és a konvergencia sebessége (a–e)',
      exercises: [
        {
          id: 'g26_2a', num: '2(a)', genKind: 'seq_eps_n', title: 'Monotonitás és küszöbindex ($\\varepsilon = 0.01$)',
          prompt: 'Vizsgálja az $a_n = \\frac{7n - 3}{2n + 5}$ ($n \\ge 1$) sorozat monotonitását, adja meg $A$ határértékét és $N$-et $\\varepsilon = 0.01$-hez!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
            { kind: 'num', label: 'Határérték $A$', val: 7 / 2 },
            { kind: 'num', label: 'Küszöbindex $N$ (min. 1023)', minValid: 1023 }
          ],
          viz: { kind: 'sequence', fn: n => (7 * n - 3) / (2 * n + 5), limit: 3.5, epsBand: 0.2, nStart: 1, nEnd: 28 },
          steps: [
            { title: '1. Monotonitás', body: '$a_{n+1} - a_n = \\frac{41}{(2n+7)(2n+5)} > 0 \\implies$ szigorúan monoton növekvő.' },
            { title: '2. Határérték és $N$', body: '$A = \\mathbf{\\frac{7}{2}}$. $|a_n - \\frac{7}{2}| = \\frac{41}{4n+10} < 0.01 \\iff 4n + 10 > 4100 \\iff n > 1022.5 \\implies \\mathbf{N = 1023}$. (Például $a_{1023} \\approx 3.49098$, hibája $0.00902 < 0.01$ ✓.)' }
          ]
        },
        {
          id: 'g26_2b', num: '2(b)', genKind: 'seq_eps_n', title: 'Monotonitás és küszöbindex ($\\varepsilon = 0.001$)',
          prompt: 'Vizsgálja a $b_n = \\frac{3n + 4}{n - 2}$ ($n \\ge 3$) sorozat monotonitását, határértékét és $N$-et $\\varepsilon = 0.001$-hez!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás ($n\\ge 3$):', val: 'dec', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
            { kind: 'num', label: 'Határérték $A$', val: 3 },
            { kind: 'num', label: 'Küszöbindex $N$ (min. 10003)', minValid: 10003 }
          ],
          viz: { kind: 'sequence', fn: n => (3 * n + 4) / (n - 2), limit: 3, epsBand: 0.4, nStart: 3, nEnd: 30 },
          steps: [
            { title: '1. Monotonitás', body: '$b_{n+1} - b_n = \\frac{-10}{(n-1)(n-2)} < 0$ ($n\\ge 3$) $\\implies$ szigorúan monoton csökkenő.' },
            { title: '2. Határérték és $N$', body: '$A = \\mathbf{3}$. $|b_n - 3| = \\frac{10}{n-2} < 0.001 \\iff n - 2 > 10000 \\implies \\mathbf{N = 10003}$.' }
          ]
        },
        {
          id: 'g26_2c', num: '2(c)', genKind: 'seq_eps_n', title: 'Monotonitás és küszöbindex ($\\varepsilon = 0.005$)',
          prompt: 'Vizsgálja a $c_n = \\frac{5n - 2}{3n + 1}$ ($n \\ge 1$) sorozat monotonitását, határértékét és $N$-et $\\varepsilon = 0.005$-hez!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
            { kind: 'num', label: 'Határérték $A$', val: 5 / 3 },
            { kind: 'num', label: 'Küszöbindex $N$ (min. 245)', minValid: 245 }
          ],
          viz: { kind: 'sequence', fn: n => (5 * n - 2) / (3 * n + 1), limit: 5 / 3, epsBand: 0.12, nStart: 1, nEnd: 26 },
          steps: [
            { title: '1. Monotonitás', body: '$c_{n+1} - c_n = \\frac{(5n+3)(3n+1)-(5n-2)(3n+4)}{(3n+4)(3n+1)} = \\frac{11}{(3n+4)(3n+1)} > 0 \\implies$ szigorúan monoton növekvő.' },
            { title: '2. Határérték és $N$', body: '$A = \\mathbf{\\frac{5}{3}}$. $|c_n - \\frac{5}{3}| = \\frac{11}{9n+3} < 0.005 \\iff 9n+3 > 2200 \\iff n > \\frac{2197}{9} \\approx 244.11 \\implies \\mathbf{N = 245}$.' }
          ]
        },
        {
          id: 'g26_2d', num: '2(d)', genKind: 'seq_eps_n', title: 'Monotonitás és küszöbindex ($\\varepsilon = 0.01$)',
          prompt: 'Vizsgálja a $d_n = \\frac{4n + 1}{2n - 3}$ ($n \\ge 2$) sorozat monotonitását, határértékét és $N$-et $\\varepsilon = 0.01$-hez!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás ($n\\ge 2$):', val: 'dec', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
            { kind: 'num', label: 'Határérték $A$', val: 2 },
            { kind: 'num', label: 'Küszöbindex $N$ (min. 352)', minValid: 352 }
          ],
          viz: { kind: 'sequence', fn: n => (4 * n + 1) / (2 * n - 3), limit: 2, epsBand: 0.3, nStart: 2, nEnd: 28 },
          steps: [
            { title: '1. Monotonitás', body: '$d_{n+1} - d_n = \\frac{-14}{(2n-1)(2n-3)}$. Mivel $n\\ge 2$-re $2n-3 \\ge 1 > 0$ és $2n-1 \\ge 3 > 0$, a nevező pozitív, így $d_{n+1}-d_n < 0$: <strong>szigorúan monoton csökkenő</strong> ($d_2 = 9 > d_3 = 4.33 > \\dots$).' },
            { title: '2. Határérték és $N$', body: '$A = \\mathbf{2}$. $|d_n - 2| = \\frac{7}{2n-3} < 0.01 \\iff 2n-3 > 700 \\iff n > 351.5 \\implies \\mathbf{N = 352}$.' }
          ]
        },
        {
          id: 'g26_2e', num: '2(e)', genKind: 'seq_eps_n', title: 'Monotonitás és küszöbindex ($\\varepsilon = 0.001$)',
          prompt: 'Vizsgálja az $e_n = \\frac{6n - 5}{3n + 2}$ ($n \\ge 1$) sorozat monotonitását, határértékét és $N$-et $\\varepsilon = 0.001$-hez!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
            { kind: 'num', label: 'Határérték $A$', val: 2 },
            { kind: 'num', label: 'Küszöbindex $N$ (min. 3000)', minValid: 3000 }
          ],
          viz: { kind: 'sequence', fn: n => (6 * n - 5) / (3 * n + 2), limit: 2, epsBand: 0.2, nStart: 1, nEnd: 28 },
          steps: [
            { title: '1. Monotonitás', body: '$e_{n+1} - e_n = \\frac{27}{(3n+5)(3n+2)} > 0 \\implies$ szigorúan monoton növekvő.' },
            { title: '2. Határérték és $N$', body: '$A = \\mathbf{2}$. $|e_n - 2| = \\frac{9}{3n+2} < 0.001 \\iff 3n+2 > 9000 \\iff n > 2999.33 \\implies \\mathbf{N = 3000}$.' }
          ]
        }
      ]
    },

    // ---------- CH 3: GRAFIKON, TRANSZFORMÁCIÓK, INVERZ (10) ----------
    {
      id: 'ch3', num: '3. fejezet', short: '3. Grafikon & Sin/Cos (10)', title: '3. Függvények grafikonja, transzformációk, sin/cos leolvasása és inverz',
      exercises: [
        {
          id: 'g26_3_1', num: '3.1', genKind: 'func_graph_limits', title: 'Grafikonvázolás határértékekből ($x=2$ aszimptota)',
          prompt: 'Egy függvényről tudjuk: $\\mathcal{D}_f = \\mathbb{R}\\setminus\\{2\\}$, $\\lim_{x\\to -\\infty} f(x) = 1$, $\\lim_{x\\to 2^-} f(x) = +\\infty$, $\\lim_{x\\to 2^+} f(x) = -\\infty$, $\\lim_{x\\to +\\infty} f(x) = 3$, $f(0) = 0$. Adja meg az aszimptotákat!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Függőleges aszimptota $x =$', val: 2 },
            { kind: 'num', label: 'Bal vízszintes aszimptota $y =$', val: 1 },
            { kind: 'num', label: 'Jobb vízszintes aszimptota $y =$', val: 3 }
          ],
          viz: { kind: 'func_1d', expr: '2 + x/sqrt(x^2+1) - 2/(x^2+1) - x/((x-2)*(x^2+1))', vAsym: [2], hAsym: [1, 3], xRange: [-6, 8], yRange: [-6, 7], points: [{ x: 0, y: 0, label: '(0,0)', color: 'ok' }] },
          steps: [
            { title: '1. Aszimptoták és lehetséges képlet', body: 'Függőleges aszimptota: $\\mathbf{x = 2}$. Vízszintes aszimptoták: $\\mathbf{y = 1}$ ($x\\to -\\infty$) és $\\mathbf{y = 3}$ ($x\\to +\\infty$).<br>Egy pontosan illeszkedő képlet (lásd az interaktív ábrán!): $$f(x) = 2 + \\frac{x}{\\sqrt{x^2+1}} - \\frac{2}{x^2+1} - \\frac{x}{(x-2)(x^2+1)}.$$' }
          ]
        },
        {
          id: 'g26_3_2', num: '3.2', genKind: 'func_graph_limits', title: 'Grafikonvázolás határértékekből ($x=-1$ aszimptota)',
          prompt: 'Adatok: $\\mathcal{D}_f = \\mathbb{R}\\setminus\\{-1\\}$, $\\lim_{x\\to -\\infty} f(x) = 0$, $\\lim_{x\\to -1^-} f(x) = -\\infty$, $\\lim_{x\\to -1^+} f(x) = +\\infty$, $\\lim_{x\\to +\\infty} f(x) = 2$, $f(0) = 1$. Adja meg az aszimptotákat!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Függőleges aszimptota $x =$', val: -1 },
            { kind: 'num', label: 'Bal vízszintes aszimptota $y =$', val: 0 },
            { kind: 'num', label: 'Jobb vízszintes aszimptota $y =$', val: 2 }
          ],
          viz: { kind: 'func_1d', expr: '1 + x/sqrt(x^2+1) - x/((x+1)*(x^2+1))', vAsym: [-1], hAsym: [0, 2], xRange: [-7, 7], yRange: [-6, 6], points: [{ x: 0, y: 1, label: '(0,1)', color: 'ok' }] },
          steps: [{ title: '1. Aszimptoták és példa képlet', body: 'Függőleges: $\\mathbf{x=-1}$; vízszintes: $\\mathbf{y=0}$ és $\\mathbf{y=2}$. Példa képlet: $f(x) = 1 + \\frac{x}{\\sqrt{x^2+1}} - \\frac{x}{(x+1)(x^2+1)}$ (mivel $f(0)=1$ ✓!).' }]
        },
        {
          id: 'g26_3_3', num: '3.3', genKind: 'func_inv_lin', title: 'Lineáris függvény és inverze két pontból',
          prompt: 'Az $f$ lineáris függvény grafikonja átmegy a $P(-1, 3)$ és $Q(2, -3)$ pontokon. Határozza meg $f(x)$ és $f^{-1}(x)$ képletét!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$f(x) =$', answerExpr: '-2*x + 1', domain: [-3, 3], placeholder: 'pl. -2x + 1' },
            { kind: 'expr', label: '$f^{-1}(x) =$', answerExpr: '(1 - x)/2', domain: [-3, 3], placeholder: 'pl. (1-x)/2' }
          ],
          viz: { kind: 'func_1d', expr: '-2*x+1', fn2: '(1-x)/2', fn3: 'x', xRange: [-4, 4], yRange: [-4, 4], points: [{ x: -1, y: 3, label: 'P(-1,3)', color: 'ok' }, { x: 2, y: -3, label: 'Q(2,-3)', color: 'ok' }] },
          steps: [
            { title: '1. $f(x)$ meghatározása', body: '$m = \\frac{-3-3}{2-(-1)} = -2$, $3 = -2(-1)+b \\implies b = 1 \\implies \\mathbf{f(x) = -2x + 1}$.' },
            { title: '2. Inverz függvény', body: '$x = -2y + 1 \\implies y = \\mathbf{\\frac{1-x}{2}}$, $\\mathcal{D}_{f^{-1}} = \\mathbb{R}$.' }
          ]
        },
        {
          id: 'g26_3_4', num: '3.4', genKind: 'func_inv_lin', title: 'Töröttvonal transzformációja: $G(x) = 2g(x-1) - 3$',
          prompt: 'A $g$ töröttvonal a $(-2, 1), (0, 3), (2, 1), (4, -1)$ csúcspontokon megy át. A $G(x) = 2g(x-1) - 3$ transzformáció hová viszi a $(0, 3)$ csúcspontot és a $(4, -1)$ végpontot?',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$(0, 3) \\mapsto$', val: [1, 3] },
            { kind: 'vec2', label: '$(4, -1) \\mapsto$', val: [5, -5] }
          ],
          viz: {
            kind: 'func_1d',
            fn: x => (x < -2 || x > 4) ? NaN : (x <= 0 ? x + 3 : -x + 3),
            fn2: x => (x < -1 || x > 5) ? NaN : 2 * (x - 1 <= 0 ? (x - 1) + 3 : -(x - 1) + 3) - 3,
            xRange: [-3, 6], yRange: [-6, 5],
            points: [{ x: 0, y: 3, label: 'g(0)=3', color: 'warn' }, { x: 1, y: 3, label: 'G(1)=3', color: 'ok' }, { x: 5, y: -5, label: 'G(5)=-5', color: 'ok' }]
          },
          steps: [
            { title: '1. Transzformáció szabálya', body: '$(x, y) \\mapsto (x + 1,\\; 2y - 3)$: 1 egységgel jobbra, függőlegesen 2× nyújtás, majd 3 egységgel lefelé.' },
            { title: '2. Csúcspontok képei', body: '$(-2,1) \\mapsto (-1,-1)$, $(0,3) \\mapsto \\mathbf{(1, 3)}$, $(2,1) \\mapsto (3,-1)$, $(4,-1) \\mapsto \\mathbf{(5, -5)}$.' }
          ]
        },
        {
          id: 'g26_3_5', num: '3.5', genKind: 'sine_transform', title: 'Szinusz-transzformált szélsőhelyekből',
          prompt: 'Egy szinuszfüggvény lineáris transzformáltjának maximumhelyei $x = 1 + 4k$ (érték $5$), minimumhelyei $x = 3 + 4k$ (érték $-1$). Adja meg a periódusát, amplitúdóját, középvonalát és egy lehetséges képletét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Periódus $T$', val: 4 },
            { kind: 'num', label: 'Amplitúdó $A$', val: 3 },
            { kind: 'num', label: 'Középvonal $D$', val: 2 },
            { kind: 'expr', label: 'Képlet $f(x) =$', answerExpr: '2 + 3*sin(pi/2*x)', domain: [-2, 6], placeholder: 'pl. 2 + 3*sin(pi/2*x)' }
          ],
          viz: { kind: 'func_1d', expr: '2 + 3*sin(pi/2*x)', hAsym: [2], xRange: [0, 6], yRange: [-2.5, 6.5], points: [{ x: 1, y: 5, label: 'max(1,5)', color: 'ok' }, { x: 3, y: -1, label: 'min(3,-1)', color: 'err' }] },
          steps: [
            { title: '1. Paraméterek', body: '$A = \\frac{5 - (-1)}{2} = \\mathbf{3}$, $D = \\frac{5 + (-1)}{2} = \\mathbf{2}$, $T = \\mathbf{4} \\implies \\omega = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$.' },
            { title: '2. Képlet', body: '$f(x) = 2 + 3\\cos\\left(\\frac{\\pi}{2}(x-1)\\right) = \\mathbf{2 + 3\\sin\\left(\\frac{\\pi}{2}x\\right)}$. (Ellenőrzés: $f(1)=2+3=5$, $f(3)=2-3=-1$ ✓!)' }
          ]
        },
        {
          id: 'g26_3_5b', num: '3.5(b)', genKind: 'sine_transform', title: 'Szinusz leolvasása ábráról (ZH A 3. mintapélda)',
          prompt: 'Az ábrán a szinuszfüggvény lineáris transzformációjával keletkező $f$ függvény egy periódusa látható. Olvasd le az ábráról, mi $f(x)$ képlete!' + renderTrigGraphSVG({ fn: x => -6 * Math.sin((Math.PI / 2) * x) + 3, xStart: -2, xEnd: 2, yMin: -3, yMax: 9 }),
          type: 'expr', answerExpr: '-6*sin(pi/2*x) + 3', domain: [-2, 2],
          placeholder: 'pl. -6*sin(pi/2*x) + 3',
          hint: 'Bármely ekvivalens `sin` vagy `cos` alak elfogadott! Az „↻ Új számokkal” gombbal végtelen új szinusz/koszinusz ábrát generálhatsz!',
          viz: { kind: 'func_1d', expr: '-6*sin(pi/2*x)+3', hAsym: [3], xRange: [-2.5, 2.5], yRange: [-5, 11] },
          steps: [
            { title: '1. Amplitúdó, középvonal, periódus', body: '$f_{\\max}=9, f_{\\min}=-3 \\implies A = \\frac{9-(-3)}{2} = 6$, $D = \\frac{9+(-3)}{2} = 3$, $T = 2 - (-2) = 4 \\implies \\omega = \\frac{\\pi}{2}$.' },
            { title: '2. Előjel és képlet', body: 'Az origóban $f(0)=3$ és lefelé metszi a középvonalat $\\implies f(x) = \\mathbf{-6\\sin\\left(\\frac{\\pi}{2}x\\right) + 3}$.' }
          ]
        },
        {
          id: 'g26_3_5c', num: '3.5(c)', genKind: 'sine_transform', title: 'Koszinusz leolvasása ábráról (ZH mintapélda)',
          prompt: 'Az ábrán a koszinuszfüggvény lineáris transzformációjával keletkező $f$ függvény egy periódusa látható. Olvasd le az ábráról, mi $f(x)$ képlete!' + renderTrigGraphSVG({ fn: x => 4 * Math.cos((Math.PI / 3) * x) + 1, xStart: -3, xEnd: 3, yMin: -3, yMax: 5 }),
          type: 'expr', answerExpr: '4*cos(pi/3*x) + 1', domain: [-3, 3],
          placeholder: 'pl. 4*cos(pi/3*x) + 1',
          hint: 'Bármely ekvivalens `cos(...)` vagy eltolt `sin(...)` alak elfogadott! Próbáld ki az „↻ Új számokkal” gombot is!',
          viz: { kind: 'func_1d', expr: '4*cos(pi/3*x)+1', hAsym: [1], xRange: [-3.5, 3.5], yRange: [-4.5, 6.5] },
          steps: [
            { title: '1. Amplitúdó, középvonal és periódus', body: '$f_{\\max}=5, f_{\\min}=-3 \\implies A = \\frac{5-(-3)}{2} = \\mathbf{4}$, $D = \\frac{5+(-3)}{2} = \\mathbf{1}$, $T = 3 - (-3) = 6 \\implies \\omega = \\frac{2\\pi}{6} = \\mathbf{\\frac{\\pi}{3}}$.' },
            { title: '2. Koszinusz-alak felismerése', body: 'Az $x=0$ helyen maximuma van ($f(0)=5$), a két végpontban ($\\pm 3$) minimuma ($-3$) $\\implies$ tiszta pozitív koszinusz: $$f(x) = \\mathbf{4\\cos\\left(\\frac{\\pi}{3}x\\right) + 1}.$$' }
          ]
        },
        {
          id: 'g26_3_6a', num: '3.6(a)', genKind: 'func_damped', title: 'Csillapított rezgés: $f(x) = e^{-2x}\\cos(3x) + 2$',
          prompt: 'Vizsgálja az $$f(x) = e^{-2x}\\cos(3x) + 2$$ függvényt! Adja meg a vízszintes aszimptotát ($x\\to +\\infty$), az $f(0)$ értéket és a felső burkológörbét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Vízszintes aszimptota $y =$', val: 2 },
            { kind: 'num', label: '$f(0) =$', val: 3 },
            { kind: 'expr', label: 'Felső burkoló $g_1(x) =$', answerExpr: '2 + exp(-2*x)', domain: [-0.5, 2], placeholder: 'pl. 2 + e^(-2x)' }
          ],
          viz: { kind: 'func_1d', expr: 'exp(-2*x)*cos(3*x)+2', envelopes: ['2+exp(-2*x)', '2-exp(-2*x)'], hAsym: [2], xRange: [-1.2, 3], yRange: [-5, 10] },
          steps: [{ title: '1. Burkolók és aszimptota', body: 'Burkológörbék: $\\mathbf{y = 2 \\pm e^{-2x}}$, periódus $T = \\frac{2\\pi}{3}$. $x\\to +\\infty$ esetén $e^{-2x}\\to 0 \\implies \\mathbf{y = 2}$ aszimptota; $f(0) = 1\\cdot 1 + 2 = \\mathbf{3}$.' }]
        },
        {
          id: 'g26_3_6b', num: '3.6(b)', genKind: 'func_damped', title: 'Erősödő rezgés: $g(x) = 2 - e^x\\sin(2x)$',
          prompt: 'Vizsgálja a $$g(x) = 2 - e^x\\sin(2x)$$ függvényt! Adja meg a vízszintes aszimptotát ($x\\to -\\infty$), a $g(0)$ értéket és a felső burkológörbét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Vízszintes aszimptota ($x\\to -\\infty$) $y =$', val: 2 },
            { kind: 'num', label: '$g(0) =$', val: 2 },
            { kind: 'expr', label: 'Felső burkoló $g_1(x) =$', answerExpr: '2 + exp(x)', domain: [-2, 1], placeholder: 'pl. 2 + e^x' }
          ],
          viz: { kind: 'func_1d', expr: '2 - exp(x)*sin(2*x)', envelopes: ['2+exp(x)', '2-exp(x)'], hAsym: [2], xRange: [-3.5, 2.5], yRange: [-10, 14] },
          steps: [{ title: '1. Burkolók és bal oldali aszimptota', body: 'Burkológörbék: $\\mathbf{y = 2 \\pm e^x}$, periódus $T = \\pi$. $x\\to -\\infty$ esetén $e^x\\to 0 \\implies \\mathbf{y = 2}$ aszimptota; $g(0) = \\mathbf{2}$.' }]
        },
        {
          id: 'g26_3_6c', num: '3.6(c)', genKind: 'func_damped', title: 'Csillapított rezgés: $h(x) = e^{-x}\\sin(4x) - 1$',
          prompt: 'Vizsgálja a $$h(x) = e^{-x}\\sin(4x) - 1$$ függvényt! Adja meg a vízszintes aszimptotát ($x\\to +\\infty$), a $h(0)$ értéket és a felső burkológörbét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Vízszintes aszimptota ($x\\to +\\infty$) $y =$', val: -1 },
            { kind: 'num', label: '$h(0) =$', val: -1 },
            { kind: 'expr', label: 'Felső burkoló $g_1(x) =$', answerExpr: '-1 + exp(-x)', domain: [-1, 3], placeholder: 'pl. -1 + e^(-x)' }
          ],
          viz: { kind: 'func_1d', expr: 'exp(-x)*sin(4*x)-1', envelopes: ['-1+exp(-x)', '-1-exp(-x)'], hAsym: [-1], xRange: [-1.5, 4], yRange: [-5, 4] },
          steps: [{ title: '1. Burkolók és aszimptota', body: 'Burkológörbék: $\\mathbf{y = -1 \\pm e^{-x}}$, periódus $T = \\frac{\\pi}{2}$. Aszimptota: $\\mathbf{y = -1}$ ($x\\to +\\infty$); $h(0) = \\mathbf{-1}$.' }]
        }
      ]
    },

    // ---------- CH 4: TAYLOR-POLINOMOK (6) ----------
    {
      id: 'ch4', num: '4. fejezet', short: '4. Taylor-polinom (6)', title: '4. Taylor-polinom és garantált hibabecslés (a–f)',
      exercises: [
        {
          id: 'g26_4a', num: '4(a)', genKind: 'taylor', title: 'Taylor $T_2$: $f(x) = \\sqrt{x+5}$, $x_0 = 0$',
          prompt: 'Határozza meg $f(x) = \\sqrt{x + 5}$ másodrendű Taylor-polinomját $x_0 = 0$ körül, számítsa ki $T_2(0.2)$-t, és adjon garantált felső becslést $|R_2(0.2)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_2(x) =$', answerExpr: 'sqrt(5) + x/(2*sqrt(5)) - x^2/(40*sqrt(5))', domain: [-1, 1], placeholder: 'pl. sqrt(5) + x/(2*sqrt(5)) - x^2/(40*sqrt(5))' },
            { kind: 'num', label: '$T_2(0.2) =$', val: Math.sqrt(5) + 0.099 / Math.sqrt(5), tol: 1e-4 },
            { kind: 'num', label: 'Felső becslés $|R_2(0.2)| \\le$', upperBound: true, exactErr: Math.abs(Math.sqrt(5.2) - (Math.sqrt(5) + 0.099 / Math.sqrt(5))), maxAllowed: 0.001 }
          ],
          viz: { kind: 'func_1d', expr: 'sqrt(x+5)', fn2: 'sqrt(5)+x/(2*sqrt(5))-x^2/(40*sqrt(5))', fn2Dashed: true, xRange: [-4, 4], yRange: [0.5, 3.5] },
          steps: [
            { title: '1. Deriváltak $x_0 = 0$-ban', body: '$f(0)=\\sqrt{5}$, $f\'(0) = \\frac{1}{2\\sqrt{5}}$, $f\'\'(0) = -\\frac{1}{20\\sqrt{5}}$, $f\'\'\'(x) = \\frac{3}{8(x+5)^{5/2}}$.' },
            { title: '2. $T_2(x)$ és $T_2(0.2)$', body: '$T_2(x) = \\mathbf{\\sqrt{5} + \\frac{x}{2\\sqrt{5}} - \\frac{x^2}{40\\sqrt{5}}}$. $T_2(0.2) = \\sqrt{5} + \\frac{0.099}{\\sqrt{5}} \\approx \\mathbf{2.280342}$.' },
            { title: '3. Lagrange-hibabecslés', body: '$[0, 0.2]$-n $|f\'\'\'(\\xi)| \\le \\frac{3}{8\\cdot 5^{5/2}} \\implies |R_2(0.2)| \\le \\frac{3}{48\\cdot 5^{5/2}}(0.2)^3 \\approx \\mathbf{8.94\\cdot 10^{-6}}$.' }
          ]
        },
        {
          id: 'g26_4b', num: '4(b)', genKind: 'taylor', title: 'Taylor $T_2$: $f(x) = \\sqrt{4-x}$, $x_0 = 0$',
          prompt: 'Határozza meg $f(x) = \\sqrt{4 - x}$ másodrendű Taylor-polinomját $x_0 = 0$ körül, számítsa ki $T_2(0.1)$-et, és adjon garantált felső becslést $|R_2(0.1)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_2(x) =$', answerExpr: '2 - x/4 - x^2/64', domain: [-1, 1], placeholder: 'pl. 2 - x/4 - x^2/64' },
            { kind: 'num', label: '$T_2(0.1) =$', val: 1.97484375, tol: 1e-5 },
            { kind: 'num', label: 'Felső becslés $|R_2(0.1)| \\le$', upperBound: true, exactErr: Math.abs(Math.sqrt(3.9) - 1.97484375), maxAllowed: 0.001 }
          ],
          viz: { kind: 'func_1d', expr: 'sqrt(4-x)', fn2: '2 - x/4 - x^2/64', fn2Dashed: true, xRange: [-3, 3.8], yRange: [0, 3] },
          steps: [
            { title: '1. Deriváltak és $T_2(x)$', body: '$f(0)=2, f\'(0)=-\\frac{1}{4}, f\'\'(0)=-\\frac{1}{32} \\implies T_2(x) = \\mathbf{2 - \\frac{x}{4} - \\frac{x^2}{64}}$. $T_2(0.1) = \\mathbf{1.97484375}$.' },
            { title: '2. Garantált felső becslés', body: '$|f\'\'\'(\\xi)| = \\frac{3}{8(4-\\xi)^{5/2}} \\le \\frac{3}{8(3.9)^{5/2}} \\implies |R_2(0.1)| \\le \\frac{3(0.1)^3}{48(3.9)^{5/2}} \\approx \\mathbf{2.08\\cdot 10^{-6}}$.' }
          ]
        },
        {
          id: 'g26_4c', num: '4(c)', genKind: 'taylor', title: 'Taylor $T_3$: $f(x) = \\ln x$, $x_0 = 1$',
          prompt: 'Határozza meg $f(x) = \\ln x$ harmadrendű Taylor-polinomját $x_0 = 1$ körül, számítsa ki $T_3(1.2)$-t, és adjon garantált felső becslést $|R_3(1.2)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_3(x) =$', answerExpr: '(x-1) - (x-1)^2/2 + (x-1)^3/3', domain: [0.5, 2], placeholder: 'pl. (x-1)-(x-1)^2/2+(x-1)^3/3' },
            { kind: 'num', label: '$T_3(1.2) =$', val: 137 / 750, tol: 1e-4 },
            { kind: 'num', label: 'Felső becslés $|R_3(1.2)| \\le$', upperBound: true, exactErr: Math.abs(Math.log(1.2) - 137 / 750), maxAllowed: 0.005 }
          ],
          viz: { kind: 'func_1d', expr: 'ln(x)', fn2: '(x-1)-(x-1)^2/2+(x-1)^3/3', fn2Dashed: true, xRange: [0.2, 2.5], yRange: [-1.5, 1.2] },
          steps: [
            { title: '1. Deriváltak $x_0 = 1$-ben', body: '$f(1)=0, f\'(1)=1, f\'\'(1)=-1, f\'\'\'(1)=2 \\implies T_3(x) = \\mathbf{(x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3}}$.' },
            { title: '2. Érték és hibabecslés', body: '$T_3(1.2) = 0.2 - 0.02 + \\frac{0.008}{3} = \\mathbf{\\frac{137}{750}}$. $[1, 1.2]$-n $|f^{(4)}(\\xi)| = \\frac{6}{\\xi^4} \\le 6 \\implies |R_3(1.2)| \\le \\frac{6}{24}(0.2)^4 = \\mathbf{0.0004}$.' }
          ]
        },
        {
          id: 'g26_4d', num: '4(d)', genKind: 'taylor', title: 'Taylor $T_3$: $f(x) = e^x$, $x_0 = 0$',
          prompt: 'Határozza meg $f(x) = e^x$ harmadrendű Taylor-polinomját $x_0 = 0$ körül, számítsa ki $T_3(0.3)$-at, és adjon garantált felső becslést $|R_3(0.3)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_3(x) =$', answerExpr: '1 + x + x^2/2 + x^3/6', domain: [-1.5, 1.5], placeholder: 'pl. 1 + x + x^2/2 + x^3/6' },
            { kind: 'num', label: '$T_3(0.3) =$', val: 1.3495, tol: 1e-4 },
            { kind: 'num', label: 'Felső becslés $|R_3(0.3)| \\le$', upperBound: true, exactErr: Math.abs(Math.exp(0.3) - 1.3495), maxAllowed: 0.005 }
          ],
          viz: { kind: 'func_1d', expr: 'exp(x)', fn2: '1+x+x^2/2+x^3/6', fn2Dashed: true, xRange: [-2, 2.5], yRange: [-0.5, 8] },
          steps: [
            { title: '1. $T_3(x)$ és $T_3(0.3)$', body: '$f^{(k)}(0) = 1 \\implies T_3(x) = \\mathbf{1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}}$, $T_3(0.3) = \\mathbf{1.3495}$.' },
            { title: '2. Hibabecslés', body: '$[0, 0.3]$-n $e^\\xi \\le e^{0.3} (< 2) \\implies |R_3(0.3)| \\le \\frac{e^{0.3}}{24}(0.3)^4 \\approx \\mathbf{0.000456}$.' }
          ]
        },
        {
          id: 'g26_4e', num: '4(e)', genKind: 'taylor', title: 'Taylor $T_2$: $f(x) = \\sqrt{2x+1}$, $x_0 = 0$',
          prompt: 'Határozza meg $f(x) = \\sqrt{2x + 1}$ másodrendű Taylor-polinomját $x_0 = 0$ körül, számítsa ki $T_2(0.1)$-et, és adjon garantált felső becslést $|R_2(0.1)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_2(x) =$', answerExpr: '1 + x - x^2/2', domain: [-0.4, 1], placeholder: 'pl. 1 + x - x^2/2' },
            { kind: 'num', label: '$T_2(0.1) =$', val: 1.095, tol: 1e-4 },
            { kind: 'num', label: 'Felső becslés $|R_2(0.1)| \\le$', upperBound: true, exactErr: Math.abs(Math.sqrt(1.2) - 1.095), maxAllowed: 0.005 }
          ],
          viz: { kind: 'func_1d', expr: 'sqrt(2*x+1)', fn2: '1+x-x^2/2', fn2Dashed: true, xRange: [-0.45, 2], yRange: [0, 2.4] },
          steps: [
            { title: '1. Deriváltak és $T_2(x)$', body: '$f(0)=1, f\'(0)=1, f\'\'(0)=-1 \\implies T_2(x) = \\mathbf{1 + x - \\frac{x^2}{2}}$, $T_2(0.1) = \\mathbf{1.095}$.' },
            { title: '2. Garantált felső becslés', body: '$f\'\'\'(x) = 3(2x+1)^{-5/2} \\le 3$ a $[0, 0.1]$-en $\\implies |R_2(0.1)| \\le \\frac{3}{6}(0.1)^3 = \\mathbf{0.0005}$.' }
          ]
        },
        {
          id: 'g26_4f', num: '4(f)', genKind: 'taylor', title: 'Taylor $T_3$: $f(x) = \\ln(2+x)$, $x_0 = 0$',
          prompt: 'Határozza meg $f(x) = \\ln(2 + x)$ harmadrendű Taylor-polinomját $x_0 = 0$ körül, számítsa ki $T_3(0.2)$-t, és adjon garantált felső becslést $|R_3(0.2)|$-re!',
          type: 'multipart',
          parts: [
            { kind: 'expr', label: '$T_3(x) =$', answerExpr: 'ln(2) + x/2 - x^2/8 + x^3/24', domain: [-1, 1.5], placeholder: 'pl. ln(2) + x/2 - x^2/8 + x^3/24' },
            { kind: 'num', label: '$T_3(0.2) =$', val: Math.log(2) + 0.095 + 0.008 / 24, tol: 1e-4 },
            { kind: 'num', label: 'Felső becslés $|R_3(0.2)| \\le$', upperBound: true, exactErr: Math.abs(Math.log(2.2) - (Math.log(2) + 0.095 + 0.008 / 24)), maxAllowed: 0.001 }
          ],
          viz: { kind: 'func_1d', expr: 'ln(2+x)', fn2: 'ln(2)+x/2-x^2/8+x^3/24', fn2Dashed: true, xRange: [-1.7, 2.5], yRange: [-1.2, 1.8] },
          steps: [
            { title: '1. Deriváltak $x_0=0$-ban', body: '$f(0)=\\ln 2, f\'(0)=\\frac{1}{2}, f\'\'(0)=-\\frac{1}{4}, f\'\'\'(0)=\\frac{1}{4} \\implies T_3(x) = \\mathbf{\\ln 2 + \\frac{x}{2} - \\frac{x^2}{8} + \\frac{x^3}{24}}$.' },
            { title: '2. Garantált felső becslés', body: '$|f^{(4)}(\\xi)| = \\frac{6}{(2+\\xi)^4} \\le \\frac{6}{16} = \\frac{3}{8} \\implies |R_3(0.2)| \\le \\frac{3/8}{24}(0.2)^4 = \\mathbf{0.000025}$.' }
          ]
        }
      ]
    },

    // ---------- CH 5: TELJES FÜGGVÉNYVIZSGÁLAT (8) ----------
    {
      id: 'ch5', num: '5. fejezet', short: '5. Függvényvizsgálat (8)', title: '5. Egyváltozós függvények teljes vizsgálata (a–h)',
      exercises: [
        {
          id: 'g26_5a', num: '5(a)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $f(x) = x e^{-x^2}$',
          prompt: 'Végezzen teljes függvényvizsgálatot az $$f(x) = x e^{-x^2}$$ függvényen! Adja meg a globális minimumhelyet, maximumhelyet és a pozitív inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Glob. minimumhely', val: -1 / Math.SQRT2 },
            { kind: 'num', label: 'Glob. maximumhely', val: 1 / Math.SQRT2 },
            { kind: 'num', label: 'Pozitív inflexiós hely', val: Math.sqrt(1.5) }
          ],
          viz: { kind: 'func_1d', expr: 'x*exp(-x^2)', hAsym: [0], xRange: [-3, 3], yRange: [-0.6, 0.6], points: [{ x: -1 / Math.SQRT2, y: -Math.exp(-0.5) / Math.SQRT2, label: 'min', color: 'err' }, { x: 1 / Math.SQRT2, y: Math.exp(-0.5) / Math.SQRT2, label: 'max', color: 'ok' }] },
          steps: [
            { title: '1. Első derivált és szélsőértékek', body: '$f\'(x) = (1 - 2x^2)e^{-x^2} = 0 \\implies x = \\pm\\frac{1}{\\sqrt{2}}$. Glob. min: $(-1/\\sqrt{2}, -1/\\sqrt{2e})$, glob. max: $(1/\\sqrt{2}, 1/\\sqrt{2e})$.' },
            { title: '2. Második derivált és 3 inflexió', body: '$f\'\'(x) = 2x(2x^2 - 3)e^{-x^2} = 0 \\implies x = 0$ és $x = \\pm\\sqrt{3/2}$. $\\mathcal{R}_f = [-1/\\sqrt{2e}, 1/\\sqrt{2e}]$.' }
          ]
        },
        {
          id: 'g26_5b', num: '5(b)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $g(x) = x e^{-2x}$',
          prompt: 'Végezzen teljes vizsgálatot a $$g(x) = x e^{-2x}$$ függvényen! Adja meg a globális maximumhelyet, a maximumértéket és az inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Glob. maximumhely $x_{\\max}$', val: 0.5 },
            { kind: 'num', label: 'Maximumérték $g(1/2)$', val: 1 / (2 * Math.E), placeholder: 'pl. 1/(2*e)' },
            { kind: 'num', label: 'Inflexiós hely $x_I$', val: 1 }
          ],
          viz: { kind: 'func_1d', expr: 'x*exp(-2*x)', hAsym: [0], xRange: [-1, 3.5], yRange: [-1.5, 0.5], points: [{ x: 0.5, y: 1 / (2 * Math.E), label: 'max(0.5)', color: 'ok' }, { x: 1, y: Math.exp(-2), label: 'inf(1)', color: 'warn' }] },
          steps: [
            { title: '1. Első derivált', body: '$g\'(x) = (1-2x)e^{-2x} = 0 \\implies x = \\mathbf{\\frac{1}{2}}$ (glob. max: $\\frac{1}{2e}$). $\\lim_{x\\to -\\infty} g = -\\infty$, $\\lim_{x\\to +\\infty} g = 0$.' },
            { title: '2. Második derivált', body: '$g\'\'(x) = 4(x-1)e^{-2x} = 0 \\implies x = \\mathbf{1}$ (konkáv $(-\\infty,1)$, konvex $(1,\\infty)$). $\\mathcal{R}_g = (-\\infty, \\frac{1}{2e}]$.' }
          ]
        },
        {
          id: 'g26_5c', num: '5(c)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $h(x) = x - \\ln(x+2)$',
          prompt: 'Végezzen teljes vizsgálatot a $$h(x) = x - \\ln(x + 2)$$ függvényen! Adja meg a globális minimumhelyet, minimumértéket és konvexitását!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Globális minimumhely', val: -1 },
            { kind: 'num', label: 'Globális minimumérték', val: -1 },
            { kind: 'select', label: 'Konvexitás $\\mathcal{D}_h = (-2, \\infty)$-n:', val: 'convex', options: [{ v: 'convex', t: 'Mindenütt szigorúan konvex (h\'\' > 0)' }, { v: 'concave', t: 'Mindenütt konkáv' }] }
          ],
          viz: { kind: 'func_1d', expr: 'x - ln(x+2)', vAsym: [-2], xRange: [-1.95, 4], yRange: [-1.5, 4], points: [{ x: -1, y: -1, label: 'min(-1,-1)', color: 'ok' }] },
          steps: [
            { title: '1. $\\mathcal{D}_h$ és első derivált', body: '$\\mathcal{D}_h = (-2, \\infty)$, mindkét végpontnál $+\\infty$-be tart. $h\'(x) = 1 - \\frac{1}{x+2} = \\frac{x+1}{x+2} = 0 \\implies \\mathbf{x = -1}$, $h(-1) = \\mathbf{-1}$ (glob. min).' },
            { title: '2. Második derivált', body: '$h\'\'(x) = \\frac{1}{(x+2)^2} > 0 \\implies$ mindenütt szigorúan konvex, nincs inflexió, $\\mathcal{R}_h = [-1, \\infty)$.' }
          ]
        },
        {
          id: 'g26_5d', num: '5(d)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $p(x) = 2x + e^{-2x}$',
          prompt: 'Végezzen teljes vizsgálatot a $$p(x) = 2x + e^{-2x}$$ függvényen! Adja meg a globális minimumhelyet, minimumértéket és konvexitását!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Globális minimumhely', val: 0 },
            { kind: 'num', label: 'Globális minimumérték', val: 1 },
            { kind: 'select', label: 'Konvexitás $\\mathbb{R}$-en:', val: 'convex', options: [{ v: 'convex', t: 'Mindenütt szigorúan konvex (p\'\' > 0)' }, { v: 'concave', t: 'Mindenütt konkáv' }] }
          ],
          viz: { kind: 'func_1d', expr: '2*x + exp(-2*x)', xRange: [-1.5, 3], yRange: [0, 8], points: [{ x: 0, y: 1, label: 'min(0,1)', color: 'ok' }] },
          steps: [
            { title: '1. Deriváltak', body: '$p\'(x) = 2(1 - e^{-2x}) = 0 \\implies \\mathbf{x = 0}$, $p(0) = \\mathbf{1}$ (globális minimum, $\\lim_{x\\to\\pm\\infty} p = +\\infty$).' },
            { title: '2. Konvexitás', body: '$p\'\'(x) = 4e^{-2x} > 0 \\implies$ mindenütt konvex, $\\mathcal{R}_p = [1, \\infty)$.' }
          ]
        },
        {
          id: 'g26_5e', num: '5(e)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $q(x) = x^2 e^{-x}$',
          prompt: 'Végezzen teljes vizsgálatot a $$q(x) = x^2 e^{-x}$$ függvényen! Adja meg a globális minimumhelyet, lokális maximumhelyet és a kisebbik inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Glob. minimumhely', val: 0 },
            { kind: 'num', label: 'Lok. maximumhely', val: 2 },
            { kind: 'num', label: 'Kisebb inflexiós hely ($2 - \\sqrt{2}$)', val: 2 - Math.SQRT2, placeholder: 'pl. 2 - sqrt(2)' }
          ],
          viz: { kind: 'func_1d', expr: 'x^2*exp(-x)', hAsym: [0], xRange: [-1.2, 6.5], yRange: [-0.2, 2.5], points: [{ x: 0, y: 0, label: 'min(0,0)', color: 'ok' }, { x: 2, y: 4 * Math.exp(-2), label: 'max(2,4/e²)', color: 'warn' }] },
          steps: [
            { title: '1. Első derivált', body: '$q\'(x) = x(2-x)e^{-x} = 0 \\implies x=0$ (glob. min $0$) és $x=2$ (lok. max $4e^{-2}$). $\\mathcal{R}_q = [0, \\infty)$.' },
            { title: '2. Második derivált', body: '$q\'\'(x) = (x^2 - 4x + 2)e^{-x} = 0 \\implies x = \\mathbf{2 \\pm \\sqrt{2}}$. Konkáv $(2-\\sqrt{2}, 2+\\sqrt{2})$-n, kívül konvex.' }
          ]
        },
        {
          id: 'g26_5f', num: '5(f)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $r(x) = \\frac{x}{x^2+1}$',
          prompt: 'Végezzen teljes vizsgálatot az $$r(x) = \\frac{x}{x^2 + 1}$$ függvényen! Adja meg a globális minimumhelyet, maximumhelyet és a pozitív inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Glob. minimumhely', val: -1 },
            { kind: 'num', label: 'Glob. maximumhely', val: 1 },
            { kind: 'num', label: 'Pozitív inflexiós hely', val: Math.sqrt(3), placeholder: 'pl. sqrt(3)' }
          ],
          viz: { kind: 'func_1d', expr: 'x/(x^2+1)', hAsym: [0], xRange: [-4.5, 4.5], yRange: [-0.7, 0.7], points: [{ x: -1, y: -0.5, label: 'min(-1,-0.5)', color: 'err' }, { x: 1, y: 0.5, label: 'max(1,0.5)', color: 'ok' }] },
          steps: [
            { title: '1. Első derivált', body: '$r\'(x) = \\frac{1 - x^2}{(x^2+1)^2} = 0 \\implies x = -1$ (glob. min $-1/2$), $x = 1$ (glob. max $1/2$). $\\mathcal{R}_r = [-1/2, 1/2]$.' },
            { title: '2. Második derivált', body: '$r\'\'(x) = \\frac{2x(x^2-3)}{(x^2+1)^3} = 0 \\implies x = 0, \\pm\\mathbf{\\sqrt{3}}$.' }
          ]
        },
        {
          id: 'g26_5g', num: '5(g)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $s(x) = \\ln(x^2+1) - x$',
          prompt: 'Végezzen teljes vizsgálatot az $$s(x) = \\ln(x^2 + 1) - x$$ függvényen! Adja meg a monotonitását és a pozitív inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'select', label: 'Monotonitás $\\mathbb{R}$-en:', val: 'dec', options: [{ v: 'dec', t: 'Mindenütt szigorúan csökken (nincs szélsőérték!)' }, { v: 'inc', t: 'Mindenütt nő' }, { v: 'both', t: 'Van lokális szélsőértéke' }] },
            { kind: 'num', label: 'Pozitív inflexiós hely $x_I > 0$', val: 1 }
          ],
          viz: { kind: 'func_1d', expr: 'ln(x^2+1)-x', xRange: [-3, 4], yRange: [-3, 5], points: [{ x: -1, y: Math.log(2) + 1, label: 'inf(-1)', color: 'warn' }, { x: 1, y: Math.log(2) - 1, label: 'inf(1)', color: 'warn' }] },
          steps: [
            { title: '1. Első derivált ($x=1$-ben stacionárius, de NEM szélsőérték!)', body: '$s\'(x) = \\frac{2x}{x^2+1} - 1 = -\\frac{(x-1)^2}{x^2+1} \\le 0$. Csak $x=1$-ben nulla, előjelet nem vált $\\implies$ <strong>szigorúan csökken $\\mathbb{R}$-en</strong>, nincs szélsőérték!' },
            { title: '2. Inflexiós pontok', body: '$s\'\'(x) = \\frac{2(1-x^2)}{(x^2+1)^2} = 0 \\implies x = \\pm\\mathbf{1}$. Konvex $(-1,1)$-en, konkáv kívül.' }
          ]
        },
        {
          id: 'g26_5h', num: '5(h)', genKind: 'full_analysis', title: 'Teljes vizsgálat: $t(x) = \\frac{x^2-1}{x^2+1}$',
          prompt: 'Végezzen teljes vizsgálatot a $$t(x) = \\frac{x^2 - 1}{x^2 + 1}$$ függvényen! Adja meg a vízszintes aszimptotát, a globális minimumértéket és a pozitív inflexiós helyet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Vízszintes aszimptota $y =$', val: 1 },
            { kind: 'num', label: 'Globális minimumérték $t(0)$', val: -1 },
            { kind: 'num', label: 'Pozitív inflexiós hely', val: 1 / Math.sqrt(3), placeholder: 'pl. 1/sqrt(3)' }
          ],
          viz: { kind: 'func_1d', expr: '(x^2-1)/(x^2+1)', hAsym: [1], xRange: [-4, 4], yRange: [-1.3, 1.3], points: [{ x: 0, y: -1, label: 'min(0,-1)', color: 'ok' }, { x: 1 / Math.sqrt(3), y: -0.5, label: 'inf', color: 'warn' }] },
          steps: [
            { title: '1. Első derivált', body: '$t\'(x) = \\frac{4x}{(x^2+1)^2} = 0 \\implies x=0$, glob. min $t(0) = \\mathbf{-1}$, aszimptota $\\mathbf{y=1}$, $\\mathcal{R}_t = [-1, 1)$.' },
            { title: '2. Második derivált', body: '$t\'\'(x) = \\frac{4(1-3x^2)}{(x^2+1)^3} = 0 \\implies x = \\pm\\mathbf{\\frac{1}{\\sqrt{3}}}$, $t(\\pm 1/\\sqrt{3}) = -\\frac{1}{2}$.' }
          ]
        }
      ]
    },

    // ---------- CH 6: KÉTVÁLTOZÓS GRADIENS (6 — MIND 3D!) ----------
    {
      id: 'ch6', num: '6. fejezet', short: '6. 2D Gradiens 3D (6)', title: '6. Kétváltozós függvények: értelmezési tartomány és gradiens (a–f, 3D!)',
      exercises: [
        {
          id: 'g26_6a', num: '6(a)', genKind: 'grad_2d', title: '$f(x,y) = \\ln(x^2+y^2-9)$, $P(4, 0)$ (3D!)',
          prompt: 'Adott az $f(x,y) = \\ln(x^2 + y^2 - 9)$ függvény és a $P(4, 0)$ pont. Határozza meg $\\nabla f(4,0)$-t és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla f(4, 0) =$', val: [8 / 7, 0] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [1, 0] }
          ],
          viz: { kind: 'surface_3d', expr: 'ln(x^2+y^2-9)', domainCheck: (x, y) => x * x + y * y > 9.25, xRange: [-5.5, 5.5], yRange: [-5.5, 5.5], zCap: 4, pointP: [4, 0], grad: [8 / 7, 0] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$x^2+y^2 > 9$ (3 sugarú kör külseje); $16 > 9$ (belső pont). $\\nabla f(4,0) = \\mathbf{(8/7,\\; 0)}$. Legnagyobb növekedés: $\\mathbf{(1, 0)}$, csökkenés: $(-1, 0)$.' }]
        },
        {
          id: 'g26_6b', num: '6(b)', genKind: 'grad_2d', title: '$g(x,y) = \\ln(16-x^2-y^2)$, $P(1, 2)$ (3D!)',
          prompt: 'Adott a $g(x,y) = \\ln(16 - x^2 - y^2)$ függvény és a $P(1, 2)$ pont. Határozza meg $\\nabla g(1,2)$-t és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla g(1, 2) =$', val: [-2 / 11, -4 / 11] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [-1, -2] }
          ],
          viz: { kind: 'surface_3d', expr: 'ln(16-x^2-y^2)', domainCheck: (x, y) => x * x + y * y < 15.7, xRange: [-4.2, 4.2], yRange: [-4.2, 4.2], zCap: 4, pointP: [1, 2], grad: [-2 / 11, -4 / 11] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$x^2+y^2 < 16$ (4 sugarú nyílt körlap); $1+4=5<16$ (belső pont). $\\nabla g(1,2) = \\mathbf{(-2/11,\\; -4/11)}$. Legnagyobb növekedés: $\\mathbf{(-1/\\sqrt{5}, -2/\\sqrt{5})}$.' }]
        },
        {
          id: 'g26_6c', num: '6(c)', genKind: 'grad_2d', title: '$h(x,y) = \\sqrt{2x-y+4}$, $P(1, 1)$ (3D!)',
          prompt: 'Adott a $h(x,y) = \\sqrt{2x - y + 4}$ függvény és a $P(1, 1)$ pont. Határozza meg $\\nabla h(1,1)$-et és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla h(1, 1) =$', val: [1 / Math.sqrt(5), -1 / (2 * Math.sqrt(5))] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [2, -1] }
          ],
          viz: { kind: 'surface_3d', expr: 'sqrt(2*x-y+4)', domainCheck: (x, y) => 2 * x - y + 4 >= 0.05, xRange: [-3, 4], yRange: [-3, 4], zCap: 5, pointP: [1, 1], grad: [1 / Math.sqrt(5), -1 / (2 * Math.sqrt(5))] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$2x-y+4 \\ge 0$ (zárt félsík); $P(1,1)$-ben $5>0$ (belső pont). $h_x = \\frac{1}{\\sqrt{2x-y+4}}, h_y = -\\frac{1}{2\\sqrt{2x-y+4}} \\implies \\nabla h(1,1) = \\mathbf{(1/\\sqrt{5},\\; -1/(2\\sqrt{5}))}$. Legnagyobb növekedés: $\\mathbf{(2/\\sqrt{5}, -1/\\sqrt{5})}$.' }]
        },
        {
          id: 'g26_6d', num: '6(d)', genKind: 'grad_2d_rat', title: '$p(x,y) = \\frac{1}{x^2+y-1}$, $P(1, 1)$ (3D!)',
          prompt: 'Adott a $p(x,y) = \\frac{1}{x^2 + y - 1}$ függvény és a $P(1, 1)$ pont. Határozza meg $\\nabla p(1,1)$-et és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla p(1, 1) =$', val: [-2, -1] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [-2, -1] }
          ],
          viz: { kind: 'surface_3d', expr: '1/(x^2+y-1)', domainCheck: (x, y) => Math.abs(x * x + y - 1) > 0.28, xRange: [-2.5, 3], yRange: [-1.5, 3.5], zCap: 6, pointP: [1, 1], grad: [-2, -1] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$y \\neq 1 - x^2$; $P(1,1)$-ben nevező $1 \\neq 0$. $p_x = \\frac{-2x}{(x^2+y-1)^2} = -2$, $p_y = \\frac{-1}{(x^2+y-1)^2} = -1 \\implies \\nabla p(1,1) = \\mathbf{(-2, -1)}$. Legnagyobb növekedés: $\\mathbf{(-2/\\sqrt{5}, -1/\\sqrt{5})}$.' }]
        },
        {
          id: 'g26_6e', num: '6(e)', genKind: 'grad_2d', title: '$q(x,y) = \\ln(x+y-1)$, $P(2, 1)$ (3D!)',
          prompt: 'Adott a $q(x,y) = \\ln(x + y - 1)$ függvény és a $P(2, 1)$ pont. Határozza meg $\\nabla q(2,1)$-et és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla q(2, 1) =$', val: [0.5, 0.5] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [1, 1] }
          ],
          viz: { kind: 'surface_3d', expr: 'ln(x+y-1)', domainCheck: (x, y) => x + y > 1.15, xRange: [-1, 5], yRange: [-1, 4], zCap: 4, pointP: [2, 1], grad: [0.5, 0.5] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$x+y > 1$ (nyílt félsík); $P(2,1)$-ben $2>0$. $\\nabla q(2,1) = \\mathbf{(1/2,\\; 1/2)}$. Legnagyobb növekedés: $\\mathbf{(1/\\sqrt{2}, 1/\\sqrt{2})}$.' }]
        },
        {
          id: 'g26_6f', num: '6(f)', genKind: 'grad_2d', title: '$r(x,y) = \\sqrt{9-x^2-y^2}$, $P(1, 1)$ (3D félgömb!)',
          prompt: 'Adott az $r(x,y) = \\sqrt{9 - x^2 - y^2}$ függvény és a $P(1, 1)$ pont. Határozza meg $\\nabla r(1,1)$-et és a legnagyobb növekedés irányát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: '$\\nabla r(1, 1) =$', val: [-1 / Math.sqrt(7), -1 / Math.sqrt(7)] },
            { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [-1, -1] }
          ],
          viz: { kind: 'surface_3d', expr: 'sqrt(9-x^2-y^2)', domainCheck: (x, y) => x * x + y * y <= 8.95, xRange: [-3.2, 3.2], yRange: [-3.2, 3.2], zCap: 4, pointP: [1, 1], grad: [-1 / Math.sqrt(7), -1 / Math.sqrt(7)] },
          steps: [{ title: '1. Tartomány és gradiens', body: '$x^2+y^2 \\le 9$ (3 sugarú zárt körlap); $1+1=2<9$ (belső pont). $\\nabla r(1,1) = \\mathbf{(-1/\\sqrt{7},\\; -1/\\sqrt{7})}$. Legnagyobb növekedés az origó (félgömb teteje!) felé: $\\mathbf{(-1/\\sqrt{2}, -1/\\sqrt{2})}$.' }]
        }
      ]
    },

    // ---------- CH 7: KÉTVÁLTOZÓS SZÉLSŐÉRTÉK (7 — MIND 3D!) ----------
    {
      id: 'ch7', num: '7. fejezet', short: '7. 2D Szélsőérték 3D (7)', title: '7. Kétváltozós függvények szélsőértékei (a–g, 3D!)',
      exercises: [
        {
          id: 'g26_7a', num: '7(a)', genKind: 'extrema_2d', title: '$f(x,y) = (x^2+y^2)e^{-y}$ (3D!)',
          prompt: 'Határozza meg az $f(x,y) = (x^2 + y^2)e^{-y}$ függvény lokális minimumhelyét és nyeregpontját!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Lokális minimumhely', val: [0, 0] },
            { kind: 'vec2', label: 'Nyeregpont', val: [0, 2] }
          ],
          viz: { kind: 'surface_3d', expr: '(x^2+y^2)*exp(-y)', xRange: [-2.2, 2.2], yRange: [-0.8, 3.5], zCap: 8, critPoints: [{ x: 0, y: 0, kind: 'min', label: 'MIN(0,0)' }, { x: 0, y: 2, kind: 'saddle', label: 'NYEREG(0,2)' }] },
          steps: [{ title: '1. Kritikus pontok és Hesse', body: '$f_x = 2xe^{-y}=0 \\implies x=0$, $f_y = (2y-y^2)e^{-y}=0 \\implies y\\in\\{0,2\\}$.<br>• $(0,0)$: $D=4>0, f_{xx}=2>0 \\implies$ <strong>lok. min</strong> ($0$).<br>• $(0,2)$: $D=-4e^{-4}<0 \\implies$ <strong>nyeregpont</strong> ($4e^{-2}$).' }]
        },
        {
          id: 'g26_7b', num: '7(b)', genKind: 'extrema_2d_quad', title: '$g(x,y) = x^2+y^2-4x+2y+1$ (3D paraboloid!)',
          prompt: 'Határozza meg a $g(x,y) = x^2 + y^2 - 4x + 2y + 1$ függvény globális minimumhelyét és minimumértékét!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Globális minimumhely', val: [2, -1] },
            { kind: 'num', label: 'Minimumérték', val: -4 }
          ],
          viz: { kind: 'surface_3d', expr: 'x^2+y^2-4*x+2*y+1', xRange: [-1, 5], yRange: [-4, 2], zCap: 20, critPoints: [{ x: 2, y: -1, kind: 'min', label: 'MIN(2,-1)' }] },
          steps: [{ title: '1. Stacionárius pont és teljes négyzet', body: '$g_x=2x-4=0, g_y=2y+2=0 \\implies \\mathbf{(2,-1)}$. $g(x,y)=(x-2)^2+(y+1)^2-4 \\implies$ globális minimum $\\mathbf{-4}$ ($D=4>0, g_{xx}=2>0$).' }]
        },
        {
          id: 'g26_7c', num: '7(c)', genKind: 'extrema_2d', title: '$h(x,y) = x^3+y^3-3xy$ (3D!)',
          prompt: 'Határozza meg a $h(x,y) = x^3 + y^3 - 3xy$ függvény nyeregpontját és lokális minimumhelyét!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Nyeregpont', val: [0, 0] },
            { kind: 'vec2', label: 'Lokális minimumhely', val: [1, 1] }
          ],
          viz: { kind: 'surface_3d', expr: 'x^3+y^3-3*x*y', xRange: [-1.5, 2.2], yRange: [-1.5, 2.2], zCap: 6, critPoints: [{ x: 0, y: 0, kind: 'saddle', label: 'NYEREG(0,0)' }, { x: 1, y: 1, kind: 'min', label: 'MIN(1,1)' }] },
          steps: [{ title: '1. Kritikus pontok és Hesse', body: '$y=x^2, x=y^2 \\implies x^4-x=0 \\implies (0,0)$ és $(1,1)$. $D=36xy-9$: $(0,0)$ <strong>nyereg</strong> ($D=-9$), $(1,1)$ <strong>lok. min</strong> ($D=27, h_{xx}=6, h=-1$).' }]
        },
        {
          id: 'g26_7d', num: '7(d)', genKind: 'extrema_2d_quad', title: '$p(x,y) = x^2+xy+y^2-2x-4y$ (3D!)',
          prompt: 'Határozza meg a $p(x,y) = x^2 + xy + y^2 - 2x - 4y$ függvény globális minimumhelyét és minimumértékét!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Globális minimumhely', val: [0, 2] },
            { kind: 'num', label: 'Minimumérték', val: -4 }
          ],
          viz: { kind: 'surface_3d', expr: 'x^2+x*y+y^2-2*x-4*y', xRange: [-3, 3], yRange: [-1, 5], zCap: 20, critPoints: [{ x: 0, y: 2, kind: 'min', label: 'MIN(0,2)' }] },
          steps: [{ title: '1. Egyenletrendszer és Hesse', body: '$2x+y=2$ és $x+2y=4 \\implies \\mathbf{(0, 2)}$. $p_{xx}=2, p_{xy}=1, p_{yy}=2 \\implies D = 3 > 0, p_{xx}>0 \\implies$ globális minimum, $p(0,2) = \\mathbf{-4}$.' }]
        },
        {
          id: 'g26_7e', num: '7(e)', genKind: 'extrema_2d', title: '$q(x,y) = x^2y + y^3 - 3y$ (4 kritikus pont, 3D!)',
          prompt: 'Határozza meg a $q(x,y) = x^2 y + y^3 - 3y$ függvény lokális minimumhelyét, lokális maximumhelyét és pozitív $x$-ű nyeregpontját!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Lokális minimumhely', val: [0, 1] },
            { kind: 'vec2', label: 'Lokális maximumhely', val: [0, -1] },
            { kind: 'vec2', label: 'Pozitív $x$-ű nyeregpont', val: [Math.sqrt(3), 0] }
          ],
          viz: { kind: 'surface_3d', expr: 'x^2*y+y^3-3*y', xRange: [-2.4, 2.4], yRange: [-2, 2], zCap: 8, critPoints: [{ x: 0, y: 1, kind: 'min', label: 'MIN(0,1)' }, { x: 0, y: -1, kind: 'max', label: 'MAX(0,-1)' }, { x: Math.sqrt(3), y: 0, kind: 'saddle', label: 'NYEREG' }] },
          steps: [{ title: '1. Négy stacionárius pont', body: '$q_x = 2xy = 0 \\implies x=0$ (ekkor $3y^2-3=0 \\implies (0,\\pm 1)$) vagy $y=0$ (ekkor $x^2-3=0 \\implies (\\pm\\sqrt{3}, 0)$).' }, { title: '2. Hesse-mátrix ($D = 12y^2 - 4x^2$)', body: '• $(0,1)$: $D=12>0, q_{xx}=2>0 \\implies$ <strong>lok. min</strong> ($-2$).<br>• $(0,-1)$: $D=12>0, q_{xx}=-2<0 \\implies$ <strong>lok. max</strong> ($+2$).<br>• $(\\pm\\sqrt{3}, 0)$: $D=-12<0 \\implies$ <strong>nyeregpontok</strong> ($0$).' }]
        },
        {
          id: 'g26_7f', num: '7(f)', genKind: 'extrema_2d', title: '$r(x,y) = x^4+y^4-2x^2-2y^2$ (9 kritikus pont, 3D!)',
          prompt: 'Határozza meg az $r(x,y) = x^4 + y^4 - 2x^2 - 2y^2$ függvény lokális maximumhelyét, az első síknegyedbeli globális minimumhelyét, és az összes nyeregpont számát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Lokális maximumhely', val: [0, 0] },
            { kind: 'vec2', label: 'I. síknegyedbeli glob. minimum', val: [1, 1] },
            { kind: 'num', label: 'Nyeregpontok száma (db)', val: 4 }
          ],
          viz: { kind: 'surface_3d', expr: 'x^4+y^4-2*x^2-2*y^2', xRange: [-1.8, 1.8], yRange: [-1.8, 1.8], zCap: 6, critPoints: [{ x: 0, y: 0, kind: 'max', label: 'MAX(0,0)' }, { x: 1, y: 1, kind: 'min', label: 'MIN(1,1)' }, { x: -1, y: -1, kind: 'min', label: 'MIN(-1,-1)' }, { x: 1, y: 0, kind: 'saddle', label: 'NYEREG' }] },
          steps: [{ title: '1. 9 kritikus pont ($x, y \\in \\{-1, 0, 1\\}$)', body: '$r_x = 4x(x^2-1)=0, r_y = 4y(y^2-1)=0$. $r_{xx}=12x^2-4, r_{xy}=0, r_{yy}=12y^2-4$.<br>• $(\\pm 1, \\pm 1)$ (4 db): $D=64>0, r_{xx}=8>0 \\implies$ <strong>globális minimum</strong> ($-2$).<br>• $(0,0)$ (1 db): $D=16>0, r_{xx}=-4<0 \\implies$ <strong>lokális maximum</strong> ($0$).<br>• $(0, \\pm 1), (\\pm 1, 0)$ (<strong>4 db</strong>): $D=-32<0 \\implies$ <strong>nyeregpontok</strong> ($-1$).' }]
        },
        {
          id: 'g26_7g', num: '7(g)', genKind: 'extrema_2d', title: '$s(x,y) = x^3+y^3-3x-3y$ (3D!)',
          prompt: 'Határozza meg az $s(x,y) = x^3 + y^3 - 3x - 3y$ függvény lokális minimumhelyét, lokális maximumhelyét és az $(1, -1)$ pont típusát!',
          type: 'multipart',
          parts: [
            { kind: 'vec2', label: 'Lokális minimumhely', val: [1, 1] },
            { kind: 'vec2', label: 'Lokális maximumhely', val: [-1, -1] },
            { kind: 'select', label: 'Az $(1, -1)$ pont típusa:', val: 'saddle', options: [{ v: 'saddle', t: 'Nyeregpont (D < 0)' }, { v: 'min', t: 'Lokális minimum' }, { v: 'max', t: 'Lokális maximum' }] }
          ],
          viz: { kind: 'surface_3d', expr: 'x^3+y^3-3*x-3*y', xRange: [-2, 2], yRange: [-2, 2], zCap: 10, critPoints: [{ x: 1, y: 1, kind: 'min', label: 'MIN(1,1)' }, { x: -1, y: -1, kind: 'max', label: 'MAX(-1,-1)' }, { x: 1, y: -1, kind: 'saddle', label: 'NYEREG' }] },
          steps: [{ title: '1. 4 kritikus pont és Hesse ($D = 36xy$)', body: '$s_x = 3(x^2-1)=0, s_y=3(y^2-1)=0 \\implies (\\pm 1, \\pm 1)$.<br>• $(1,1)$: $D=36>0, s_{xx}=6>0 \\implies$ <strong>lok. min</strong> ($-4$).<br>• $(-1,-1)$: $D=36>0, s_{xx}=-6<0 \\implies$ <strong>lok. max</strong> ($+4$).<br>• $(1,-1)$ és $(-1,1)$: $D=-36<0 \\implies$ <strong>nyeregpontok</strong> ($0$).' }]
        }
      ]
    },

    // ---------- CH 8: OPTIMALIZÁLÁS (5) ----------
    {
      id: 'ch8', num: '8. fejezet', short: '8. Optimalizálás (5)', title: '8. Optimalizálási szöveges feladatok (1–5)',
      exercises: [
        {
          id: 'g26_8_1', num: '8.1', genKind: 'optimization', title: 'Hirdetési plakát ($24\\text{ dm}^2$ hasznos terület)',
          prompt: 'Egy téglalap alakú plakát hasznos területe $24\\text{ dm}^2$. Bal/jobb/felső margó $1\\text{ dm}$, alsó margó $2\\text{ dm}$. Adja meg a minimális összterülethez tartozó <strong>teljes</strong> plakátméreteket és a minimális területet!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Teljes szélesség (dm)', val: 6 },
            { kind: 'num', label: 'Teljes magasság (dm)', val: 9 },
            { kind: 'num', label: 'Minimális teljes terület ($\\text{dm}^2$)', val: 54 }
          ],
          viz: { kind: 'func_1d', expr: '(x+2)*(24/x+3)', xRange: [1, 10], yRange: [48, 85], points: [{ x: 4, y: 54, label: 'min (x=4, T=54)', color: 'ok' }] },
          steps: [{ title: '1. Célfüggvény és minimum', body: '$xy=24$, $T(x)=(x+2)(24/x+3)=30+3x+48/x$.<br>$T\'(x)=3-48/x^2=0 \\implies x=4, y=6$. Teljes méretek: $4+2=\\mathbf{6\\text{ dm}}$ és $6+3=\\mathbf{9\\text{ dm}}$, $T_{\\min}=\\mathbf{54\\text{ dm}^2}$. ($T\'\'=96/x^3>0$, végeken $+\\infty$.)' }]
        },
        {
          id: 'g26_8_2', num: '8.2', genKind: 'optimization', title: 'Fénykép keretezése ($30\\text{ cm}^2$)',
          prompt: 'Egy $30\\text{ cm}^2$-es fénykép két függőleges oldalán $2\\text{ cm}$, felül $1\\text{ cm}$, alul $3\\text{ cm}$ a keret. Milyen <strong>képméretek</strong> ($x, y$) esetén minimális az együttes terület, és mennyi $T_{\\min}$?',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Kép szélessége $x$ (cm)', val: Math.sqrt(30), placeholder: 'pl. sqrt(30)' },
            { kind: 'num', label: 'Kép magassága $y$ (cm)', val: Math.sqrt(30), placeholder: 'pl. sqrt(30)' },
            { kind: 'num', label: 'Minimális teljes terület ($\\text{cm}^2$)', val: 46 + 8 * Math.sqrt(30), placeholder: 'pl. 46 + 8*sqrt(30)' }
          ],
          viz: { kind: 'func_1d', expr: '(x+4)*(30/x+4)', xRange: [1.5, 12], yRange: [85, 135], points: [{ x: Math.sqrt(30), y: 46 + 8 * Math.sqrt(30), label: 'min', color: 'ok' }] },
          steps: [{ title: '1. Célfüggvény és minimum', body: '$T(x) = (x+4)(30/x+4) = 46 + 4x + 120/x$.<br>$T\'(x) = 4 - 120/x^2 = 0 \\implies x = y = \\mathbf{\\sqrt{30}\\text{ cm}}$, $T_{\\min} = \\mathbf{46 + 8\\sqrt{30}\\text{ cm}^2}$.' }]
        },
        {
          id: 'g26_8_3', num: '8.3', genKind: 'optimization', title: 'Fal menti kert bekerítése ($100\\text{ m}^2$)',
          prompt: 'Egy $100\\text{ m}^2$-es téglalap alakú kert egyik oldalán fal van, a másik három oldalon kerítés készül. Adja meg a fal menti oldal ($x$), a rá merőleges oldal ($y$) és a minimális kerítéshossz ($K_{\\min}$) értékét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Fal menti oldal $x$ (m)', val: 10 * Math.SQRT2, placeholder: 'pl. 10*sqrt(2)' },
            { kind: 'num', label: 'Merőleges oldal $y$ (m)', val: 5 * Math.SQRT2, placeholder: 'pl. 5*sqrt(2)' },
            { kind: 'num', label: 'Minimális kerítés $K_{\\min}$ (m)', val: 20 * Math.SQRT2, placeholder: 'pl. 20*sqrt(2)' }
          ],
          viz: { kind: 'func_1d', expr: '100/x + 2*x', xRange: [2, 16], yRange: [25, 65], points: [{ x: 5 * Math.SQRT2, y: 20 * Math.SQRT2, label: 'min(y=5√2)', color: 'ok' }] },
          steps: [{ title: '1. Célfüggvény ($K = x + 2y$)', body: '$xy = 100 \\implies K(y) = \\frac{100}{y} + 2y$. $K\'(y) = 2 - \\frac{100}{y^2} = 0 \\implies y = \\mathbf{5\\sqrt{2}\\text{ m}}$, $x = \\mathbf{10\\sqrt{2}\\text{ m}}$, $K_{\\min} = \\mathbf{20\\sqrt{2}\\text{ m}}$.' }]
        },
        {
          id: 'g26_8_4', num: '8.4', genKind: 'opt_box', title: 'Minimális felszínű zárt doboz ($2\\text{ dm}^3$)',
          prompt: 'Egy zárt, négyzet alapú doboz térfogata $2\\text{ dm}^3$. Adja meg a minimális felszínhez tartozó alapélt ($a$) és a minimális felszínt ($A_{\\min}$)!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Alapél $a = h$ (dm)', val: Math.cbrt(2), placeholder: 'pl. cbrt(2)' },
            { kind: 'num', label: 'Minimális felszín $A_{\\min}$ ($\\text{dm}^2$)', val: 6 * Math.cbrt(4), placeholder: 'pl. 6*cbrt(4)' }
          ],
          viz: { kind: 'func_1d', expr: '2*x^2 + 8/x', xRange: [0.4, 3.2], yRange: [8, 26], points: [{ x: Math.cbrt(2), y: 6 * Math.cbrt(4), label: 'kocka min', color: 'ok' }] },
          steps: [{ title: '1. Felszín és minimum', body: '$h = 2/a^2 \\implies A(a) = 2a^2 + 8/a$. $A\'(a) = 4a - 8/a^2 = 0 \\implies a = h = \\mathbf{\\sqrt[3]{2}\\text{ dm}}$ (kocka!), $A_{\\min} = \\mathbf{6\\sqrt[3]{4}\\text{ dm}^2}$.' }]
        },
        {
          id: 'g26_8_5', num: '8.5', genKind: 'optimization', title: 'Poszter margókkal ($600\\text{ cm}^2$)',
          prompt: 'Egy poszter nyomtatott része $600\\text{ cm}^2$. Bal és jobb oldalon $2\\text{ cm}$, felül és alul $3\\text{ cm}$ a margó. Adja meg a <strong>teljes</strong> poszter optimális szélességét, magasságát és minimális összterületét!',
          type: 'multipart',
          parts: [
            { kind: 'num', label: 'Teljes szélesség (cm)', val: 24 },
            { kind: 'num', label: 'Teljes magasság (cm)', val: 36 },
            { kind: 'num', label: 'Minimális összterület ($\\text{cm}^2$)', val: 864 }
          ],
          viz: { kind: 'func_1d', expr: '(x+4)*(600/x+6)', xRange: [8, 42], yRange: [830, 1080], points: [{ x: 20, y: 864, label: 'min (x=20, T=864)', color: 'ok' }] },
          steps: [{ title: '1. Célfüggvény és minimum', body: '$T(x)=(x+4)(600/x+6)=624+6x+2400/x$. $T\'(x)=6-2400/x^2=0 \\implies x=20, y=30$. Teljes poszter: $\\mathbf{24\\text{ cm} \\times 36\\text{ cm}}$, $T_{\\min} = \\mathbf{864\\text{ cm}^2}$.' }]
        }
      ]
    }
  ]
};
