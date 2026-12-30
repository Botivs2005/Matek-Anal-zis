// ============================================================
// VALÓDI SZE GYŐR ZH-K ÉS VIZSGAFELADATSOROK (A feltöltött ZIP-ből!)
// GKNB_MSTM062 Matematikai analízis (2023–2026)
// ============================================================

window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.ZH_SETS = [
  {
    id: 'zh1_2023',
    badge: 'ZH1',
    title: '1. Zárthelyi (2023. október 10.)',
    subtitle: 'Valódi SZE Győr 1. ZH sorozatok témaköréből (monotonitás, gyökös/exponenciális/e-határérték, küszöbindex, rekurzió, mértani sor).',
    exercises: [
      {
        id: 'zh1_1', num: 1, title: 'Sorozat monotonitása',
        prompt: 'Határozza meg az $$a_n = \\frac{4n + 19}{3n + 12} \\quad (n = 0, 1, 2, \\dots)$$ sorozat monotonitását!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás:', val: 'dec', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }, { v: 'none', t: 'Nem monoton' }] },
          { kind: 'num', label: 'A $a_{n+1} - a_n$ számlálója (közös nevezőn)', val: -9 }
        ],
        viz: { kind: 'sequence', fn: n => (4 * n + 19) / (3 * n + 12), limit: 4 / 3, epsBand: 0.08, nStart: 0, nEnd: 20 },
        steps: [
          { title: '1. Első tagok kiszámítása sejtéshez', body: '$a_0 = \\frac{19}{12} \\approx 1.583$, $a_1 = \\frac{23}{15} \\approx 1.533$, $a_2 = \\frac{27}{18} = 1.5$. Sejtés: szigorúan monoton csökken!' },
          { title: '2. Bizonyítás $a_{n+1} - a_n$ segítségével', body: '$$a_{n+1} - a_n = \\frac{4n+23}{3n+15} - \\frac{4n+19}{3n+12} = \\frac{(4n+23)(3n+12) - (4n+19)(3n+15)}{(3n+15)(3n+12)} = \\frac{-9}{(3n+15)(3n+12)} < 0.$$', why: 'Mivel $n\\ge 0$, a nevező pozitív, a számláló $-9 < 0$, így minden $n\\ge 0$-ra $a_{n+1} < a_n$, tehát <strong>szigorúan monoton csökkenő</strong>.' }
        ]
      },
      {
        id: 'zh1_2', num: 2, title: 'Gyöktört és exponenciális határérték',
        prompt: 'Számítsa ki az alábbi határértékeket:<br>a) $\\lim_{n\\to\\infty} \\frac{\\sqrt[3]{4n^5 + 8n^6 + 11}}{\\sqrt{9n^3 + 25n^4 - 10n}}$<br>b) $\\lim_{n\\to\\infty} \\frac{15\\cdot 2^{4n+2} - 30\\cdot 17^{n-2}}{5\\cdot 4^{2n+3} + 15^{n-2}}$',
        type: 'numbers',
        fields: [
          { label: 'a) határérték', val: 2 / 5 },
          { label: 'b) határérték (írd: `-inf`)', val: -Infinity }
        ],
        steps: [
          { title: '1. a) A domináns $n^2$ kiemelése', body: 'Számláló: $\\sqrt[3]{n^6(8 + 4/n + 11/n^6)} = n^2\\sqrt[3]{8 + \\dots}$.<br>Nevező: $\\sqrt{n^4(25 + 9/n - 10/n^3)} = n^2\\sqrt{25 + \\dots}$.<br>Az $n^2$ kiesik: $\\frac{\\sqrt[3]{8}}{\\sqrt{25}} = \\mathbf{\\frac{2}{5}}$.', why: 'Vigyázz: nem mindig az első tag a legnagyobb fokú! A számlálóban $8n^6$, a nevezőben $25n^4$ a főtag!' },
          { title: '2. b) Átírás $b^n$ alakra', body: '$2^{4n+2} = 4\\cdot 16^n$, $4^{2n+3} = 64\\cdot 16^n$. Így $$\\frac{60\\cdot 16^n - \\frac{30}{289}\\cdot 17^n}{320\\cdot 16^n + \\frac{1}{225}\\cdot 15^n}.$$ A számlálóban $17^n$ a legnagyobb alap, a nevezőben csak $16^n$! Kiemelve $17^n$-t és $16^n$-t: $\\left(\\frac{17}{16}\\right)^n \\cdot \\frac{60(16/17)^n - 30/289}{320 + \\dots} \\to (+\\infty)\\cdot\\text{(negatív)} = \\mathbf{-\\infty}$!' }
        ]
      },
      {
        id: 'zh1_3', num: 3, title: 'Gyökös különbség és e-alak',
        prompt: 'Számítsa ki:<br>a) $\\lim_{n\\to\\infty} (\\sqrt{4n^2+8n} - \\sqrt{4n^2+5})$<br>b) $\\lim_{n\\to\\infty} \\left(\\frac{n+7}{n+4}\\right)^{5n+7}$',
        type: 'numbers',
        fields: [
          { label: 'a) határérték', val: 2 },
          { label: 'b) határérték (írd: `e^15`)', val: Math.exp(15) }
        ],
        steps: [
          { title: '1. a) Konjugálttal bővítés', body: '$\\frac{(4n^2+8n)-(4n^2+5)}{\\sqrt{4n^2+8n}+\\sqrt{4n^2+5}} = \\frac{8n-5}{\\sqrt{4n^2+8n}+\\sqrt{4n^2+5}} \\xrightarrow{\\div n} \\frac{8}{2+2} = \\mathbf{2}$.' },
          { title: '2. b) $e$-alak kialakítása', body: '$\\frac{n+7}{n+4} = 1 + \\frac{3}{n+4}$. Kitevővel szorozva: $\\frac{3(5n+7)}{n+4} \\to 15 \\implies \\mathbf{e^{15}}$.' }
        ]
      },
      {
        id: 'zh1_4', num: 4, title: 'Küszöbindex ε = 1/1000-hez',
        prompt: 'Állapítsa meg az $a_n = \\frac{5n+7}{3n-1}$ sorozat határértékét, majd adjon meg olyan $N$ küszöbindexet, hogy $|a_n - A| < \\frac{1}{1000}$ teljesüljön $\\forall n \\ge N$ esetén!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Határérték $A$', val: 5 / 3, placeholder: 'pl. 5/3' },
          { kind: 'num', label: 'Küszöbindex $N$', minValid: 2890, placeholder: 'pl. 2890' }
        ],
        steps: [
          { title: '1. Határérték', body: '$A = \\lim_{n\\to\\infty} \\frac{5n+7}{3n-1} = \\mathbf{\\frac{5}{3}}$.' },
          { title: '2. Hiba és egyenlőtlenség', body: '$|a_n - \\frac{5}{3}| = \\left|\\frac{15n+21 - (15n-5)}{3(3n-1)}\\right| = \\frac{26}{9n-3} < \\frac{1}{1000} \\iff 9n - 3 > 26000 \\iff n > \\frac{26003}{9} \\approx 2889.22 \\implies \\mathbf{N = 2890}$.' }
        ]
      }
    ]
  },
  {
    id: 'zh2_2023',
    badge: 'ZH2',
    title: '2. Zárthelyi (2023. november 27.)',
    subtitle: 'Valódi SZE Győr 2. ZH: érintő + linearizáció, Taylor-polinomok, monotonitás, konvexitás, területszámítás és integrálás.',
    exercises: [
      {
        id: 'zh2_1', num: 1, title: 'Érintő és közelítés $f(4.1)$-re',
        prompt: 'Írja fel az $f(x) = (4x - 2)\\ln(2x - 7)$ függvény érintőjét az $x_0 = 4$ pontban, és adjon közelítést $f(4.1)$ értékére!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: 'Érintő $y =$', answerExpr: '28*(x - 4)', domain: [3.6, 5], placeholder: 'pl. 28*(x-4)' },
          { kind: 'num', label: '$f(4.1) \\approx$', val: 2.8 }
        ],
        viz: { kind: 'func_1d', expr: '(4*x-2)*ln(2*x-7)', fn2: '28*(x-4)', fn2Dashed: true, xRange: [3.6, 4.8], yRange: [-15, 25], points: [{ x: 4, y: 0, label: '(4, 0)', color: 'ok' }] },
        steps: [
          { title: '1. Függvényérték $x_0 = 4$-ben', body: '$f(4) = 14\\cdot \\ln(1) = \\mathbf{0}$.' },
          { title: '2. Derivált szorzat- és láncszabállyal', body: '$f\'(x) = 4\\ln(2x-7) + (4x-2)\\cdot\\frac{2}{2x-7}$.<br>$x=4$-ben: $f\'(4) = 4\\cdot 0 + 14\\cdot\\frac{2}{1} = \\mathbf{28}$.' },
          { title: '3. Érintő és közelítés', body: '$y = 0 + 28(x - 4) = \\mathbf{28x - 112}$.<br>$f(4.1) \\approx 28\\cdot 0.1 = \\mathbf{2.8}$.' }
        ]
      },
      {
        id: 'zh2_2', num: 2, title: 'Harmadfokú Taylor-polinom ($48/x$)',
        prompt: 'Írja fel az $f(x) = \\frac{48}{x}$ függvény harmadfokú Taylor-polinomját az $x_0 = 2$ pontban!',
        type: 'expr',
        answerExpr: '24 - 12*(x-2) + 6*(x-2)^2 - 3*(x-2)^3',
        domain: [1.2, 3.2],
        viz: { kind: 'func_1d', expr: '48/x', fn2: '24 - 12*(x-2) + 6*(x-2)^2 - 3*(x-2)^3', fn2Dashed: true, xRange: [0.8, 3.8], yRange: [0, 55], points: [{ x: 2, y: 24, label: '(2,24)', color: 'ok' }] },
        steps: [
          { title: '1. Deriváltak kiszámítása', body: '$f(x) = 48x^{-1} \\implies f(2)=24$<br>$f\'(x) = -48x^{-2} \\implies f\'(2) = -12$<br>$f\'\'(x) = 96x^{-3} \\implies f\'\'(2) = 12$<br>$f\'\'\'(x) = -288x^{-4} \\implies f\'\'\'(2) = -18$.' },
          { title: '2. Behelyettesítés a Taylor-képletbe', body: '$$T_3(x) = 24 - 12(x-2) + \\frac{12}{2!}(x-2)^2 + \\frac{-18}{3!}(x-2)^3 = \\mathbf{24 - 12(x-2) + 6(x-2)^2 - 3(x-2)^3}.$$' }
        ]
      },
      {
        id: 'zh2_3', num: 3, title: 'Monotonitás és konvexitás',
        prompt: 'a) Adja meg $f(x) = x + \\frac{25}{x}$ lokális minimumhelyét ($x>0$)!<br>b) Adja meg $g(x) = x^5 - 10x^2$ inflexiós helyét ($x \\neq 0$)!',
        type: 'numbers',
        fields: [
          { label: 'a) Lok. minimumhely ($x>0$)', val: 5 },
          { label: 'b) Inflexiós hely ($x\\neq 0$)', val: 1 }
        ],
        viz: { kind: 'func_1d', expr: 'x^5 - 10*x^2', xRange: [-1.5, 2.4], yRange: [-15, 20], points: [{ x: 1, y: -9, label: 'inf(1,-9)', color: 'warn' }] },
        steps: [
          { title: '1. a) $f\'(x) = 0$ megoldása', body: '$f\'(x) = 1 - \\frac{25}{x^2} = 0 \\implies x^2 = 25 \\implies x = \\pm 5$. Pozitív ágon $(0,5)$-ön csökken, $(5,\\infty)$-n nő $\\implies x_{\\min} = \\mathbf{5}$.' },
          { title: '2. b) $g\'\'(x) = 0$ megoldása', body: '$g\'(x) = 5x^4 - 20x$, $g\'\'(x) = 20x^3 - 20 = 20(x^3 - 1) = 0 \\implies \\mathbf{x = 1}$ (előjelet vált $-\\to +$, valódi inflexió!).' }
        ]
      },
      {
        id: 'zh2_4', num: 4, title: 'Helyettesítéses és kétszeres parciális integrálás',
        prompt: 'Határozza meg:<br>a) $\\int \\frac{x^2}{\\sqrt{x^3+1}}\\,dx$<br>b) $\\int 10x^2\\cos(x)\\,dx$',
        type: 'multipart',
        parts: [
          { kind: 'antideriv', label: 'a) Primitív függvény', answerExpr: '(2/3)*sqrt(x^3+1)', domain: [0.2, 2.2], placeholder: 'pl. 2/3*sqrt(x^3+1)' },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: '10*(x^2*sin(x) + 2*x*cos(x) - 2*sin(x))', domain: [-2, 2], placeholder: 'pl. 10*(x^2*sin(x)+2x*cos(x)-2*sin(x))' }
        ],
        steps: [
          { title: '1. a) $u = x^3 + 1$ helyettesítés', body: '$du = 3x^2\\,dx \\implies x^2\\,dx = \\frac{1}{3}du$. $$\\frac{1}{3}\\int u^{-1/2}\\,du = \\frac{1}{3}\\cdot 2\\sqrt{u} + C = \\mathbf{\\frac{2}{3}\\sqrt{x^3+1} + C}.$$' },
          { title: '2. b) Kétszeres parciális integrálás', body: '1. kör ($v = 10x^2, u\' = \\cos x$): $10x^2\\sin x - \\int 20x\\sin x\\,dx$.<br>2. kör ($v = 20x, u\' = \\sin x \\implies u = -\\cos x$): $\\int 20x\\sin x\\,dx = -20x\\cos x + 20\\sin x$.<br>Kivonva az elsőből: $$\\mathbf{10x^2\\sin x + 20x\\cos x - 20\\sin x + C}.$$', why: 'MINDIG ellenőrizd parciális integrálás után deriválással: $(10x^2\\sin x)\' + (20x\\cos x)\' - (20\\sin x)\' = 20x\\sin x + 10x^2\\cos x + 20\\cos x - 20x\\sin x - 20\\cos x = 10x^2\\cos x$ ✓!' }
        ]
      }
    ]
  }
];

// ============================================================
// VALÓDI SZE GYŐR VIZSGAFELADATSOROK (2023–2026)
// ============================================================
window.APP_DATA.PAST_EXAMS = [
  // -------------------- VIZSGA 1 (2025.12.19.) --------------------
  {
    id: 'vizsga_2025_12_19',
    title: 'Vizsga 1 — 2025. december 19.',
    date: 'SZE Győr · 2025.12.19.',
    subtitle: 'Teljes valódi vizsgafeladatsor (vizsga1.pdf): sorozatok, érintő, Taylor, f(x)=x·e^(-x²), integrálok, 2-változós gradiens & szélsőérték, plakát-optimalizálás.',
    problems: [
      {
        id: 'v1_1', num: 1, pts: 12, title: 'Sorozatok határértéke (csapdás gyöktört & exponenciális)',
        prompt: 'a) $a_n = \\frac{\\sqrt{16n^4 + 5n^8 + 2}}{\\sqrt[3]{27n^{12} - 5n^2 + 1}}, \\quad \\lim_{n\\to\\infty} a_n = ?$<br>b) $b_n = \\left(\\frac{2n^2 - 3}{2n + 1}\\right)^{5n + 6}, \\quad \\lim_{n\\to\\infty} b_n = ?$',
        type: 'numbers',
        fields: [
          { label: 'a) $\\lim a_n$', val: Math.sqrt(5) / 3 },
          { label: 'b) $\\lim b_n$ (`inf`)', val: Infinity }
        ],
        hint: 'a)-hoz írd: `sqrt(5)/3`, b)-hez `inf`!',
        steps: [
          { title: '1. a) Figyelj a tagok sorrendjére! (Klasszikus SZE-csapda)', body: 'A számlálóban NEM a $16n^4$, hanem a $5n^8$ a legmagasabb fokú tag! $\\sqrt{5n^8} = \\sqrt{5}\\,n^4$.<br>A nevezőben $27n^{12}$ a főtag: $\\sqrt[3]{27n^{12}} = 3n^4$.', why: 'Ha kapkodásból a $16n^4$-et nézed, rossz fokszámot kapsz! Mindig keresd meg a legnagyobb kitevőt.' },
          { title: '2. a) Kiemelés és egyszerűsítés $n^4$-nel', body: '$$a_n = \\frac{n^4\\sqrt{\\frac{16}{n^4} + 5 + \\frac{2}{n^8}}}{n^4\\sqrt[3]{27 - \\frac{5}{n^{10}} + \\frac{1}{n^{12}}}} \\longrightarrow \\mathbf{\\frac{\\sqrt{5}}{3}}.$$' },
          { title: '3. b) Először az ALAP határértékét nézd meg!', body: 'A zárójel belseje: $\\frac{2n^2 - 3}{2n + 1} \\approx n \\to +\\infty$ (NEM $1$-hez tart!).<br>Egy $+\\infty$-be tartó alapot emelünk $+\\infty$-be tartó kitevőre: $$\\lim_{n\\to\\infty} b_n = (\\infty)^\\infty = \\mathbf{+\\infty}.$$', why: 'Ne hagyd becsapni magad a zárójeles hatvány alakkal: ez nem $1^\\infty$ határozatlan alak!' }
        ]
      },
      {
        id: 'v1_2', num: 2, pts: 14, title: 'Monotonitás, határérték és ε–N küszöbindex',
        prompt: 'Állapítsa meg az $a_n = \\frac{8n - 4}{2n + 5}$ sorozat monotonitását $n \\ge 1$ esetén! Határozza meg $A$ határértékét, és adjon olyan $N$-et, hogy $\\forall n \\ge N: |a_n - A| < \\frac{1}{100}$!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
          { kind: 'num', label: 'Határérték $A$', val: 4 },
          { kind: 'num', label: 'Küszöbindex $N$', minValid: 1198, placeholder: 'pl. 1198' }
        ],
        viz: { kind: 'sequence', fn: n => (8 * n - 4) / (2 * n + 5), limit: 4, epsBand: 0.25, nStart: 1, nEnd: 30 },
        steps: [
          { title: '1. Monotonitás ($a_{n+1} - a_n$)', body: '$$a_{n+1} - a_n = \\frac{8n+4}{2n+7} - \\frac{8n-4}{2n+5} = \\frac{(16n^2+48n+20)-(16n^2+48n-28)}{(2n+7)(2n+5)} = \\frac{48}{(2n+7)(2n+5)} > 0.$$ Tehát $n\\ge 1$-re <strong>szigorúan monoton növekvő</strong>.' },
          { title: '2. Határérték és $|a_n - A|$', body: '$A = \\frac{8}{2} = \\mathbf{4}$. $|a_n - 4| = \\left|\\frac{8n-4 - 8n - 20}{2n+5}\\right| = \\frac{24}{2n+5}$.' },
          { title: '3. Küszöbindex', body: '$\\frac{24}{2n+5} < \\frac{1}{100} \\iff 2n + 5 > 2400 \\iff 2n > 2395 \\iff n > 1197.5 \\implies \\mathbf{N = 1198}$.' }
        ]
      },
      {
        id: 'v1_3', num: 3, pts: 10, title: 'Adott egyenessel párhuzamos érintők',
        prompt: 'Van-e az $f(x) = \\frac{8}{x + 1}$ függvény grafikonjának olyan érintője, amely párhuzamos az $y = -2x + 5$ egyenessel? Ha létezik, adja meg a két érintési pontot és a két érintő egyenletét!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Kisebb érintési pont $x_1$', val: -3 },
          { kind: 'num', label: 'Nagyobb érintési pont $x_2$', val: 1 },
          { kind: 'expr', label: '$x_2=1$-beli érintő $y =$', answerExpr: '-2*x + 6', domain: [-2, 4], placeholder: 'pl. -2x+6' }
        ],
        viz: { kind: 'func_1d', expr: '8/(x+1)', fn2: '-2*x+6', fn3: '-2*x-10', vAsym: [-1], hAsym: [0], xRange: [-6, 5], yRange: [-12, 12], points: [{ x: 1, y: 4, label: '(1,4)', color: 'ok' }, { x: -3, y: -4, label: '(-3,-4)', color: 'ok' }] },
        steps: [
          { title: '1. Párhuzamosság feltétele: $f\'(x_0) = -2$', body: 'Két egyenes akkor párhuzamos, ha meredekségük egyenlő ($m = -2$). Deriváljuk $f(x) = 8(x+1)^{-1}$-et: $$f\'(x) = -\\frac{8}{(x+1)^2}.$$ Egyenlővé téve $-2$-vel: $$-\\frac{8}{(x+1)^2} = -2 \\iff (x+1)^2 = 4 \\iff x + 1 = \\pm 2.$$' },
          { title: '2. A két érintési pont és érintőegyenlet', body: '• $x_2 = 1 \\implies f(1) = 4 \\implies y = 4 - 2(x - 1) = \\mathbf{-2x + 6}$.<br>• $x_1 = -3 \\implies f(-3) = -4 \\implies y = -4 - 2(x + 3) = \\mathbf{-2x - 10}$.', why: 'Sokan elfelejtik a negatív gyököt ($x+1 = -2$)! Egy hiperbolának szinte mindig KÉT párhuzamos érintője van.' }
        ]
      },
      {
        id: 'v1_4', num: 4, pts: 10, title: 'Taylor-polinom és garantált hiba ($\\sqrt{x^2+4}$)',
        prompt: 'Közelítse az $f(x) = \\sqrt{x^2 + 4}$ függvényt $x_0 = 0$ körül másodrendű Taylor-polinommal, számítsa ki $T_2(0.1)$-et, és adjon garantált felső becslést a hibára az $x = 0.1$ pontban!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_2(x) =$', answerExpr: '2 + x^2/4', domain: [-1, 1], placeholder: 'pl. 2 + x^2/4' },
          { kind: 'num', label: '$T_2(0.1) =$', val: 2.0025, tol: 1e-5 },
          { kind: 'num', label: 'Felső becslés $|R_2(0.1)| \\le$', upperBound: true, exactErr: Math.abs(Math.sqrt(4.01) - 2.0025), maxAllowed: 0.0001, placeholder: 'pl. 0.00000625' }
        ],
        viz: { kind: 'func_1d', expr: 'sqrt(x^2+4)', fn2: '2 + x^2/4', fn2Dashed: true, xRange: [-3, 3], yRange: [1.5, 4.5], points: [{ x: 0, y: 2, label: '(0,2)', color: 'ok' }] },
        steps: [
          { title: '1. Deriváltak $x_0 = 0$-ban', body: '$f(0) = 2$.<br>$f\'(x) = \\frac{x}{\\sqrt{x^2+4}} \\implies f\'(0) = 0$.<br>$f\'\'(x) = \\frac{4}{(x^2+4)^{3/2}} \\implies f\'\'(0) = \\frac{4}{8} = \\frac{1}{2}$.<br>$f\'\'\'(x) = \\frac{-12x}{(x^2+4)^{5/2}}$.' },
          { title: '2. Másodrendű Taylor-polinom', body: '$$T_2(x) = 2 + 0\\cdot x + \\frac{1/2}{2!}x^2 = \\mathbf{2 + \\frac{x^2}{4}}.$$ $T_2(0.1) = 2 + \\frac{0.01}{4} = \\mathbf{2.0025}$.' },
          { title: '3. Garantált felső becslés $x=0.1$-ben', body: 'A $[0, 0.1]$ intervallumon a számláló $|{-12\\xi}| \\le 1.2$, a nevező $(\\xi^2+4)^{5/2} \\ge 4^{5/2} = 32$.<br>Így $|f\'\'\'(\\xi)| \\le \\frac{1.2}{32} = 0.0375$, és $$|R_2(0.1)| \\le \\frac{0.0375}{6}\\cdot (0.1)^3 = \\mathbf{6.25 \\cdot 10^{-6}}.$$' }
        ]
      },
      {
        id: 'v1_5', num: 5, pts: 16, title: 'Teljes függvényvizsgálat: $f(x) = x\\cdot e^{-x^2}$',
        prompt: 'Végezzen teljes függvényvizsgálatot az $$f(x) = x\\cdot e^{-x^2}$$ függvényen! Adja meg a globális minimum- és maximumhelyet, valamint a pozitív inflexiós helyet!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Glob. minimumhely', val: -1 / Math.SQRT2, placeholder: 'pl. -1/sqrt(2)' },
          { kind: 'num', label: 'Glob. maximumhely', val: 1 / Math.SQRT2, placeholder: 'pl. 1/sqrt(2)' },
          { kind: 'num', label: 'Pozitív inflexiós hely', val: Math.sqrt(1.5), placeholder: 'pl. sqrt(3/2)' }
        ],
        viz: {
          kind: 'func_1d', expr: 'x*exp(-x^2)', hAsym: [0], xRange: [-3, 3], yRange: [-0.6, 0.6],
          points: [
            { x: -1 / Math.SQRT2, y: -Math.exp(-0.5) / Math.SQRT2, label: 'min(-1/√2)', color: 'err' },
            { x: 1 / Math.SQRT2, y: Math.exp(-0.5) / Math.SQRT2, label: 'max(1/√2)', color: 'ok' },
            { x: Math.sqrt(1.5), y: Math.sqrt(1.5) * Math.exp(-1.5), label: 'inf(√(3/2))', color: 'warn' }
          ]
        },
        steps: [
          { title: '1. Értelmezési tartomány és határértékek', body: '$\\mathcal{D}_f = \\mathbb{R}$, páratlan függvény ($f(-x) = -f(x)$). $\\lim_{x\\to\\pm\\infty} x e^{-x^2} = 0$ (vízszintes aszimptota $y=0$).' },
          { title: '2. Első derivált és globális szélsőértékek', body: '$f\'(x) = (1 - 2x^2)e^{-x^2} = 0 \\implies x = \\pm\\frac{1}{\\sqrt{2}}$.<br>• Glob. minimum: $x = -\\frac{1}{\\sqrt{2}}$, $f = -\\frac{1}{\\sqrt{2e}}$<br>• Glob. maximum: $x = \\frac{1}{\\sqrt{2}}$, $f = \\frac{1}{\\sqrt{2e}}$<br>• Értékkészlet: $\\mathcal{R}_f = \\left[-\\frac{1}{\\sqrt{2e}},\\; \\frac{1}{\\sqrt{2e}}\\right]$.' },
          { title: '3. Második derivált és 3 inflexiós pont', body: '$f\'\'(x) = 2x(2x^2 - 3)e^{-x^2} = 0 \\implies x = 0$ és $x = \\pm\\sqrt{\\frac{3}{2}}$.' }
        ]
      },
      {
        id: 'v1_6', num: 6, pts: 14, title: 'Integrálok (helyettesítés és határozott parciális)',
        prompt: 'Határozza meg az alábbi integrálokat!<br>a) $\\int \\frac{10x^4}{(2x^5 - 3)^3}\\,dx$ $\\qquad$ b) $\\int_0^\\pi (2x + 1)\\cos(3x)\\,dx$',
        type: 'multipart',
        parts: [
          { kind: 'antideriv', label: 'a) Primitív függvény', answerExpr: '-1/(2*(2*x^5-3)^2)', domain: [1.2, 2.2], placeholder: 'pl. -1/(2*(2x^5-3)^2)' },
          { kind: 'num', label: 'b) Határozott integrál', val: -4 / 9, placeholder: 'pl. -4/9' }
        ],
        steps: [
          { title: '1. a) $u = 2x^5 - 3$ helyettesítés', body: 'Észrevesszük, hogy $u\' = 10x^4$ PONTOSAN a számláló! Így $$\\int u^{-3}\\,du = \\frac{u^{-2}}{-2} + C = \\mathbf{-\\frac{1}{2(2x^5-3)^2} + C}.$$' },
          { title: '2. b) Parciális integrálás $[0, \\pi]$-n', body: '$v = 2x+1 \\implies v\' = 2$; $u\' = \\cos(3x) \\implies u = \\frac{1}{3}\\sin(3x)$.<br>$$\\left[\\frac{2x+1}{3}\\sin(3x)\\right]_0^\\pi - \\frac{2}{3}\\int_0^\\pi \\sin(3x)\\,dx = (0 - 0) - \\frac{2}{3}\\left[-\\frac{1}{3}\\cos(3x)\\right]_0^\\pi = \\frac{2}{9}(\\cos 3\\pi - \\cos 0) = \\frac{2}{9}(-1 - 1) = \\mathbf{-\\frac{4}{9}}.$$' }
        ]
      },
      {
        id: 'v1_7', num: 7, pts: 10, title: 'Kétváltozós értelmezési tartomány és gradiens (3D!)',
        prompt: 'Adott az $f(x,y) = \\ln(x^2 + y^2 - 16)$ függvény és a $P(3, 4)$ pont. Határozza meg $\\nabla f(3,4)$-et és a <strong>legnagyobb csökkenés</strong> irányát!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: '$\\nabla f(3, 4) =$', val: [2 / 3, 8 / 9] },
          { kind: 'dir2', label: 'Legnagyobb csökkenés iránya $v_{\\min} =$', val: [-3, -4] }
        ],
        viz: {
          kind: 'surface_3d', expr: 'ln(x^2+y^2-16)', domainCheck: (x, y) => x * x + y * y > 16.3,
          xRange: [-6, 6], yRange: [-6, 6], zCap: 5,
          pointP: [3, 4], grad: [2 / 3, 8 / 9],
          caption3D: '3D felület z = ln(x²+y²-16) (4 sugarú kör külseje!) · Piros nyíl: -∇f (legnagyobb csökkenés)'
        },
        steps: [
          { title: '1. Értelmezési tartomány és $P$ pont', body: '$x^2+y^2 > 16$ (4 sugarú kör külseje). $P(3,4)$-ben $9+16-16=9 > 0$ (belső pont!).' },
          { title: '2. Gradiens $P(3,4)$-ben', body: '$f_x = \\frac{2x}{x^2+y^2-16} \\implies f_x(3,4) = \\frac{6}{9} = \\mathbf{\\frac{2}{3}}$, $f_y(3,4) = \\mathbf{\\frac{8}{9}}$.' },
          { title: '3. Csökkenési irányok és legmeredekebb csökkenés', body: 'Csökken, ha $\\langle\\nabla f, v\\rangle < 0 \\iff 3v_1 + 4v_2 < 0$.<br>Legnagyobb csökkenés iránya: $-\\nabla f(3,4) \\parallel (-3, -4)$, normálva $\\mathbf{(-3/5,\\; -4/5)}$.' }
        ]
      },
      {
        id: 'v1_8', num: 8, pts: 12, title: 'Kétváltozós szélsőérték: $f(x,y) = (x^2+y^2)e^{-y}$ (3D!)',
        prompt: 'Határozza meg, hol és milyen szélsőértéke van az $f(x,y) = (x^2 + y^2)e^{-y}$ függvénynek!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'Lokális minimumhely', val: [0, 0] },
          { kind: 'vec2', label: 'Nyeregpont', val: [0, 2] }
        ],
        viz: {
          kind: 'surface_3d', expr: '(x^2+y^2)*exp(-y)', xRange: [-2.2, 2.2], yRange: [-0.8, 3.6], zCap: 8,
          critPoints: [{ x: 0, y: 0, kind: 'min', label: 'MIN(0,0)' }, { x: 0, y: 2, kind: 'saddle', label: 'NYEREG(0,2)' }]
        },
        steps: [
          { title: '1. Kritikus pontok', body: '$f_x = 2xe^{-y} = 0 \\implies x = 0$.<br>$f_y = (2y - x^2 - y^2)e^{-y} = 0 \\xrightarrow{x=0} y(2-y)=0 \\implies y=0$ vagy $y=2$. Pontok: $(0,0)$ és $(0,2)$.' },
          { title: '2. Hesse-mátrix és osztályozás', body: '$f_{xx} = 2e^{-y},\\; f_{xy} = -2xe^{-y},\\; f_{yy} = (x^2+y^2-4y+2)e^{-y}$.<br>• $(0,0)$-ban: $f_{xx}=2, f_{xy}=0, f_{yy}=2 \\implies D = 4 > 0, f_{xx}>0 \\implies$ <strong>lokális (és globális!) minimum</strong> ($f=0$).<br>• $(0,2)$-ben: $f_{xx}=2e^{-2}, f_{xy}=0, f_{yy}=-2e^{-2} \\implies D = -4e^{-4} < 0 \\implies$ <strong>nyeregpont</strong> ($f=4e^{-2}$).' }
        ]
      },
      {
        id: 'v1_9', num: 9, pts: 14, title: 'Plakát optimalizálás ($20\\text{ m}^2$ hasznos terület)',
        prompt: 'Egy $20\\text{ m}^2$ hasznos területű téglalap alakú plakát oldalsó és felső élén $10\\text{ cm}$, alul $20\\text{ cm}$ a margó. Milyen <strong>teljes</strong> plakátméretek (méterben!) esetén minimális az összterület?',
        type: 'numbers',
        fields: [
          { label: 'Teljes szélesség (m)', val: Math.sqrt(40 / 3) + 0.2 },
          { label: 'Teljes magasság (m)', val: Math.sqrt(30) + 0.3 }
        ],
        hint: 'Vigyázz a mértékegységre! $10\\text{ cm} = 0.1\\text{ m}$. Beírhatod `sqrt(40/3)+0.2` alakban is!',
        viz: { kind: 'func_1d', expr: '(x+0.2)*(20/x+0.3)', xRange: [1, 9], yRange: [21, 28], points: [{ x: Math.sqrt(40 / 3), y: (Math.sqrt(40 / 3) + 0.2) * (Math.sqrt(30) + 0.3), label: 'min', color: 'ok' }] },
        steps: [
          { title: '1. Mértékegységek átváltása méterre!', body: 'Oldalsó margók: $0.1 + 0.1 = 0.2\\text{ m}$; felső + alsó: $0.1 + 0.2 = 0.3\\text{ m}$.<br>Hasznos terület: $xy = 20 \\implies y = 20/x$.' },
          { title: '2. Célfüggvény és minimum', body: '$T(x) = (x+0.2)(20/x + 0.3) = 20.06 + 0.3x + \\frac{4}{x}$.<br>$T\'(x) = 0.3 - \\frac{4}{x^2} = 0 \\implies x^2 = \\frac{40}{3} \\implies x = \\sqrt{\\frac{40}{3}} \\approx 3.651\\text{ m}$, $y = \\sqrt{30} \\approx 5.477\\text{ m}$.<br>Teljes méretek: $\\mathbf{3.851\\text{ m} \\times 5.777\\text{ m}}$! ($T\'\'(x) = 8/x^3 > 0$ és végeken $\\to +\\infty \\implies$ glob. minimum!)' }
        ]
      }
    ]
  },

  // -------------------- VIZSGA 2 (2026.01.08.) --------------------
  {
    id: 'vizsga_2026_01_08',
    title: 'Vizsga 2 — 2026. január 8.',
    date: 'SZE Győr · 2026.01.08.',
    subtitle: 'Teljes valódi vizsgafeladatsor (vizsga2.pdf): konjugálás, n² kitevős e-alak, pólusos monotonitás, √(x-3) Taylor, x-ln(x+2), improprius integrál, 1/(x²+y-2).',
    problems: [
      {
        id: 'v2_1', num: 1, pts: 12, title: 'Sorozatok határértéke (konjugálás & $n^2$ kitevő)',
        prompt: 'a) $a_n = \\sqrt{4n^2 + 1} - 2n, \\quad \\lim_{n\\to\\infty} a_n = ?$<br>b) $b_n = \\left(\\frac{2n - 3}{2n + 1}\\right)^{5n^2 + 6}, \\quad \\lim_{n\\to\\infty} b_n = ?$',
        type: 'numbers',
        fields: [{ label: 'a) $\\lim a_n$', val: 0 }, { label: 'b) $\\lim b_n$', val: 0 }],
        steps: [
          { title: '1. a) Konjugálttal bővítés', body: '$a_n = \\frac{(4n^2+1) - 4n^2}{\\sqrt{4n^2+1}+2n} = \\frac{1}{\\sqrt{4n^2+1}+2n} \\to \\frac{1}{\\infty} = \\mathbf{0}$.' },
          { title: '2. b) $e$-alaknál a kitevő $-\\infty$-be megy!', body: '$\\frac{2n-3}{2n+1} = 1 - \\frac{4}{2n+1}$. A nevezetes $e$-alak kitevője: $u_n v_n = \\frac{-4(5n^2+6)}{2n+1} \\to -\\infty$.<br>Ezért $\\lim b_n = e^{-\\infty} = \\mathbf{0}$!', why: 'Jegyezd meg: $e^{-\\infty} = 0$, míg $e^{+\\infty} = +\\infty$!' }
        ]
      },
      {
        id: 'v2_2', num: 2, pts: 14, title: 'Pólusos sorozat monotonitása és ε–N (1/1000)',
        prompt: 'Vizsgálja meg $a_n = \\frac{2n - 1}{n - 2}$ monotonitását ($n\\ge 3$-tól; figyelj: $n=2$-nél nincs értelmezve!), határozza meg $A$-t és $N$-et $\\varepsilon = \\frac{1}{1000}$-hez!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás ($n\\ge 3$):', val: 'dec', options: [{ v: 'inc', t: 'Szigorúan növekvő' }, { v: 'dec', t: 'Szigorúan csökkenő' }] },
          { kind: 'num', label: 'Határérték $A$', val: 2 },
          { kind: 'num', label: 'Küszöbindex $N$', minValid: 3003, placeholder: 'pl. 3003' }
        ],
        viz: { kind: 'sequence', fn: n => (2 * n - 1) / (n - 2), limit: 2, epsBand: 0.25, nStart: 3, nEnd: 30 },
        steps: [
          { title: '1. Monotonitás ($n=2$ pólus!)', body: '$a_1 = -1$, $a_2$ nem értelmezett, $a_3 = 5, a_4 = 3.5, \\dots$.<br>$a_{n+1} - a_n = \\frac{2n+1}{n-1} - \\frac{2n-1}{n-2} = \\frac{-3}{(n-1)(n-2)} < 0$ minden $n\\ge 3$-ra $\\implies$ <strong>szigorúan csökkenő</strong> ($n\\ge 3$).' },
          { title: '2. Határérték és küszöbindex', body: '$A = \\mathbf{2}$. $|a_n - 2| = \\frac{3}{n-2} < \\frac{1}{1000} \\iff n - 2 > 3000 \\iff n > 3002 \\implies \\mathbf{N = 3003}$.' }
        ]
      },
      {
        id: 'v2_3', num: 3, pts: 10, title: 'Taylor-polinom és hiba: $f(x) = \\sqrt{x-3}$, $x_0=4$',
        prompt: 'Közelítse $f(x) = \\sqrt{x - 3}$-at $x_0 = 4$ körül másodrendű Taylor-polinommal, számítsa ki $T_2(4.21)$-et és adjon garantált felső becslést a hibára $x = 4.21$-ben!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_2(x) =$', answerExpr: '1 + (x-4)/2 - (x-4)^2/8', domain: [3.4, 5], placeholder: 'pl. 1+(x-4)/2-(x-4)^2/8' },
          { kind: 'num', label: '$T_2(4.21)$', val: 1.0994875, tol: 1e-4 },
          { kind: 'num', label: 'Felső becslés $|R_2(4.21)| \\le$', upperBound: true, exactErr: 0.0005125, maxAllowed: 0.002, placeholder: 'pl. 0.00058' }
        ],
        viz: { kind: 'func_1d', expr: 'sqrt(x-3)', fn2: '1 + (x-4)/2 - (x-4)^2/8', fn2Dashed: true, xRange: [3.05, 5.5], yRange: [0, 1.8], points: [{ x: 4, y: 1, label: '(4,1)', color: 'ok' }, { x: 4.21, y: 1.1, label: '4.21', color: 'warn' }] },
        steps: [
          { title: '1. Deriváltak $x_0=4$-ben', body: '$f(4)=1$, $f\'(x)=\\frac{1}{2\\sqrt{x-3}} \\implies f\'(4)=\\frac{1}{2}$, $f\'\'(x)=-\\frac{1}{4(x-3)^{3/2}} \\implies f\'\'(4)=-\\frac{1}{4}$, $f\'\'\'(x)=\\frac{3}{8(x-3)^{5/2}}$.' },
          { title: '2. $T_2(x)$ és értéke $4.21$-ben', body: '$T_2(x) = \\mathbf{1 + \\frac{1}{2}(x-4) - \\frac{1}{8}(x-4)^2}$.<br>$T_2(4.21) = 1 + 0.105 - \\frac{0.0441}{8} = \\mathbf{1.0994875}$ (a pontos érték $\\sqrt{1.21} = 1.1$!).' },
          { title: '3. Garantált Lagrange-hiba', body: 'Az $[4, 4.21]$ intervallumon $|f\'\'\'(\\xi)| \\le \\frac{3}{8\\cdot 1^{5/2}} = \\frac{3}{8}$.<br>$$|R_2(4.21)| \\le \\frac{3/8}{6}(0.21)^3 = \\frac{0.009261}{16} \\approx \\mathbf{0.000579}.$$' }
        ]
      },
      {
        id: 'v2_4', num: 4, pts: 16, title: 'Teljes függvényvizsgálat: $f(x) = x - \\ln(x + 2)$',
        prompt: 'Végezzen teljes függvényvizsgálatot az $f(x) = x - \\ln(x + 2)$ függvényen! Adja meg a globális minimumhelyet és -értéket!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Glob. minimumhely $x_{\\min}$', val: -1 },
          { kind: 'num', label: 'Glob. minimumérték $f(x_{\\min})$', val: -1 },
          { kind: 'select', label: 'Konvexitás $\\mathcal{D}_f$-en:', val: 'convex', options: [{ v: 'convex', t: 'Mindenütt szigorúan konvex (nincs inflexió)' }, { v: 'concave', t: 'Mindenütt konkáv' }, { v: 'both', t: 'Van inflexiós pontja' }] }
        ],
        viz: { kind: 'func_1d', expr: 'x - ln(x+2)', vAsym: [-2], xRange: [-1.95, 5], yRange: [-1.5, 4], points: [{ x: -1, y: -1, label: 'glob.min(-1,-1)', color: 'ok' }] },
        steps: [
          { title: '1. Értelmezési tartomány és határértékek', body: '$x+2 > 0 \\implies \\mathcal{D}_f = (-2, +\\infty)$.<br>$\\lim_{x\\to -2^+} f(x) = -2 - (-\\infty) = +\\infty$ (függőleges aszimptota $x=-2$); $\\lim_{x\\to +\\infty} f(x) = +\\infty$.' },
          { title: '2. Monotonitás, szélsőérték és konvexitás', body: '$f\'(x) = 1 - \\frac{1}{x+2} = \\frac{x+1}{x+2} = 0 \\implies x = \\mathbf{-1}$. $(-2,-1)$-en csökken, $(-1,\\infty)$-n nő $\\implies$ globális minimum $f(-1) = \\mathbf{-1}$, $\\mathcal{R}_f = [-1, \\infty)$.<br>$f\'\'(x) = \\frac{1}{(x+2)^2} > 0$ mindenütt $\\implies$ mindenütt <strong>szigorúan konvex</strong>!' }
        ]
      },
      {
        id: 'v2_5', num: 5, pts: 14, title: 'Improprius parciális & gyökös helyettesítéses integrál',
        prompt: 'a) $\\int_0^\\infty x e^{-2x}\\,dx = ?$<br>b) $\\int x^2 \\sqrt{3x^3 - 4}\\,dx = ?$',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'a) Improprius integrál', val: 0.25 },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: '(2/27)*(3*x^3-4)^(3/2)', domain: [1.3, 2.3], placeholder: 'pl. 2/27*(3x^3-4)^(3/2)' }
        ],
        steps: [
          { title: '1. a) Parciális integrálás + határérték $R\\to\\infty$', body: '$v=x, u\'=e^{-2x} \\implies u=-\\frac{1}{2}e^{-2x}$.<br>$\\int x e^{-2x}dx = -\\frac{x}{2}e^{-2x} + \\frac{1}{2}\\int e^{-2x}dx = -\\left(\\frac{x}{2} + \\frac{1}{4}\\right)e^{-2x}$.<br>Határok behelyettesítve ($\\lim_{R\\to\\infty} R e^{-2R} = 0$): $0 - \\left(-\\frac{1}{4}\\right) = \\mathbf{\\frac{1}{4}}$.' },
          { title: '2. b) $u = 3x^3 - 4$ helyettesítés', body: '$du = 9x^2\\,dx \\implies x^2\\,dx = \\frac{1}{9}du$. $$\\frac{1}{9}\\int u^{1/2}\\,du = \\frac{1}{9}\\cdot\\frac{2}{3}u^{3/2} + C = \\mathbf{\\frac{2}{27}(3x^3-4)^{3/2} + C}.$$' }
        ]
      },
      {
        id: 'v2_6', num: 6, pts: 22, title: 'Kétváltozós gradiens és szélsőérték-vizsgálat (3D!)',
        prompt: 'Tekintsük az $f(x,y) = \\frac{1}{x^2 + y - 2}$ függvényt!<br>a) Határozza meg $\\nabla f(2, -1)$-et és a legnagyobb növekedés irányát!<br>b) Hány stacionárius pontja (szélsőértéke) van $f$-nek?',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'a) $\\nabla f(2, -1) =$', val: [-4, -1] },
          { kind: 'dir2', label: 'a) Legnagyobb növekedés iránya', val: [-4, -1] },
          { kind: 'num', label: 'b) Stacionárius pontok száma', val: 0 }
        ],
        viz: {
          kind: 'surface_3d', expr: '1/(x^2 + y - 2)', domainCheck: (x, y) => Math.abs(x * x + y - 2) > 0.25,
          xRange: [-2.5, 3.2], yRange: [-3, 3], zCap: 5,
          pointP: [2, -1], grad: [-4, -1],
          caption3D: '3D felület z = 1/(x²+y-2) · A y = 2-x² parabola mentén pólus van, szélsőérték NINCS!'
        },
        steps: [
          { title: '1. a) Értelmezési tartomány és gradiens', body: '$\\mathcal{D}_f = \\{(x,y): y \\neq 2 - x^2\\}$. $P(2,-1)$-ben a nevező $4-1-2=1\\neq 0$.<br>$f_x = \\frac{-2x}{(x^2+y-2)^2} \\implies f_x(2,-1) = \\mathbf{-4}$, $f_y = \\frac{-1}{(x^2+y-2)^2} \\implies f_y(2,-1) = \\mathbf{-1}$.<br>Legnagyobb növekedés iránya: $\\mathbf{(-4, -1)/\\sqrt{17}}$.' },
          { title: '2. b) Szélsőértékek vizsgálata (trükkös 8. vizsgafeladat!)', body: 'A $f_y(x,y) = \\frac{-1}{(x^2+y-2)^2} = 0$ egyenletnek <strong>NINCS megoldása</strong> (a számláló $-1 \\neq 0$)! Tehát $f$-nek <strong>0 stacionárius pontja</strong> van, így sem lokális, sem globális szélsőértéke nincs!' }
        ]
      }
    ]
  },

  // -------------------- VIZSGA 3 (2026.01.16.) --------------------
  {
    id: 'vizsga_2026_01_16',
    title: 'Vizsga 3 — 2026. január 16.',
    date: 'SZE Győr · 2026.01.16.',
    subtitle: 'Teljes valódi vizsgafeladatsor (vizsga3.pdf): exponenciális tört, szinusz-képlet, ln(x) Taylor, xe^(-2x), x·ln(x) integrál, x³+y³-3xy.',
    problems: [
      {
        id: 'v3_1', num: 1, pts: 12, title: 'Exponenciális tört és hatványsorozat',
        prompt: 'a) $a_n = \\frac{5\\cdot 2^{3n+1} - 6\\cdot 3^{2n+1}}{4\\cdot 7^{n+2} + 3\\cdot 9^{n-2} + 2}, \\quad \\lim a_n = ?$<br>b) $b_n = \\left(\\frac{2n - 3}{n + 1}\\right)^{3n - 1}, \\quad \\lim b_n = ?$',
        type: 'numbers',
        fields: [{ label: 'a) $\\lim a_n$', val: -486 }, { label: 'b) $\\lim b_n$ (`inf`)', val: Infinity }],
        steps: [
          { title: '1. a) Minden tag átírása $b^n$ alakra', body: '$5\\cdot 2^{3n+1} = 10\\cdot 8^n$, $6\\cdot 3^{2n+1} = 18\\cdot 9^n$, $3\\cdot 9^{n-2} = \\frac{3}{81}\\cdot 9^n = \\frac{1}{27}\\cdot 9^n$.<br>Osztva $9^n$-nel: $\\lim a_n = \\frac{-18}{1/27} = -18 \\cdot 27 = \\mathbf{-486}$!' },
          { title: '2. b) Az alap határértéke $2 > 1$', body: '$\\frac{2n-3}{n+1} \\to 2 > 1$, a kitevő $\\to +\\infty \\implies 2^\\infty = \\mathbf{+\\infty}$.' }
        ]
      },
      {
        id: 'v3_2', num: 2, pts: 14, title: 'Monotonitás és küszöbindex',
        prompt: 'Vizsgálja meg $a_n = \\frac{6n+1}{2n+5}\\;(n\\ge 1)$ monotonitását, határértékét, és adjon $N$-et $\\varepsilon = 0.01$-hez!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan növekvő' }, { v: 'dec', t: 'Szigorúan csökkenő' }] },
          { kind: 'num', label: 'Határérték $A$', val: 3 },
          { kind: 'num', label: 'Küszöbindex $N$', minValid: 698, placeholder: 'pl. 698' }
        ],
        steps: [
          { title: '1. Monotonitás', body: '$a_{n+1} - a_n = \\frac{6n+7}{2n+7} - \\frac{6n+1}{2n+5} = \\frac{28}{(2n+7)(2n+5)} > 0 \\implies$ szigorúan növekvő.' },
          { title: '2. Határérték és küszöbindex', body: '$A = \\mathbf{3}$. $|a_n - 3| = \\frac{14}{2n+5} < 0.01 \\iff 2n+5 > 1400 \\iff n > 697.5 \\implies \\mathbf{N = 698}$.' }
        ]
      },
      {
        id: 'v3_3', num: 3, pts: 10, title: 'Szinusz lineáris transzformációja (3. feladat)',
        prompt: 'A szinuszfüggvény lineáris transzformációjával kapott $f$ egy periódusa az $[5, 6]$ intervallumon látható: $x=5$-ben a középvonalat felfelé metszi, maximuma $11$, minimuma $-1$. Mi $f(x)$ képlete?',
        type: 'expr',
        answerExpr: '6*sin(2*pi*x) + 5',
        domain: [5, 6],
        viz: { kind: 'func_1d', expr: '6*sin(2*pi*x) + 5', hAsym: [5], xRange: [4.8, 6.2], yRange: [-2, 12], points: [{ x: 5.25, y: 11, label: 'max=11', color: 'ok' }, { x: 5.75, y: -1, label: 'min=-1', color: 'err' }] },
        steps: [
          { title: '1. Amplitúdó, középvonal és periódus', body: '$A = \\frac{11-(-1)}{2} = 6$, $D = \\frac{11+(-1)}{2} = 5$, $T = 6 - 5 = 1 \\implies \\omega = \\frac{2\\pi}{1} = 2\\pi$.' },
          { title: '2. Képlet', body: '$f(x) = 6\\sin(2\\pi(x - 5)) + 5 = \\mathbf{6\\sin(2\\pi x) + 5}$ (mivel $\\sin(\\alpha - 10\\pi) = \\sin\\alpha$).' }
        ]
      },
      {
        id: 'v3_4', num: 4, pts: 10, title: 'Taylor-polinom és hiba: $f(x) = \\ln x$, $x_0 = 1$',
        prompt: 'Közelítse $f(x) = \\ln x$-et $x_0 = 1$ körül harmadrendű Taylor-polinommal, számítsa ki $T_3(2)$-t, és adjon garantált felső becslést $|R_3(2)|$-re!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_3(x) =$', answerExpr: '(x-1) - (x-1)^2/2 + (x-1)^3/3', domain: [0.5, 2.2], placeholder: 'pl. (x-1)-(x-1)^2/2+(x-1)^3/3' },
          { kind: 'num', label: '$T_3(2)$', val: 5 / 6, placeholder: 'pl. 5/6' },
          { kind: 'num', label: 'Garantált becslés $|R_3(2)| \\le$', upperBound: true, exactErr: Math.abs(Math.LN2 - 5 / 6), maxAllowed: 0.35, placeholder: 'pl. 0.25' }
        ],
        viz: { kind: 'func_1d', expr: 'ln(x)', fn2: '(x-1)-(x-1)^2/2+(x-1)^3/3', fn2Dashed: true, xRange: [0.2, 2.5], yRange: [-1.8, 1.4], points: [{ x: 1, y: 0, label: 'x₀=1', color: 'ok' }, { x: 2, y: Math.LN2, label: 'ln(2)', color: 'warn' }] },
        steps: [
          { title: '1. Deriváltak $x_0=1$-ben', body: '$f(1)=0, f\'(1)=1, f\'\'(1)=-1, f\'\'\'(1)=2$, $f^{(4)}(x) = -6/x^4$.' },
          { title: '2. $T_3(x)$ és $T_3(2)$', body: '$T_3(x) = \\mathbf{(x-1) - \\frac{(x-1)^2}{2} + \\frac{(x-1)^3}{3}}$. $T_3(2) = 1 - \\frac{1}{2} + \\frac{1}{3} = \\mathbf{\\frac{5}{6}} \\approx 0.8333$.' },
          { title: '3. Lagrange felső becslés $[1, 2]$-n', body: '$|f^{(4)}(\\xi)| = \\frac{6}{\\xi^4} \\le 6 \\implies |R_3(2)| \\le \\frac{6}{4!}\\cdot 1^4 = \\mathbf{\\frac{1}{4}} = 0.25$. (Valódi hiba $\\approx 0.1402 < 0.25$ ✓.)' }
        ]
      },
      {
        id: 'v3_5', num: 5, pts: 14, title: 'Integrálok (határozott parciális & helyettesítés)',
        prompt: 'a) $\\int_1^e x\\ln(x)\\,dx = ?$<br>b) $\\int 4x\\cos(3x^2 + 1)\\,dx = ?$',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'a) Határozott integrál', val: (Math.E * Math.E + 1) / 4, placeholder: 'pl. (e^2+1)/4' },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: '(2/3)*sin(3*x^2 + 1)', domain: [0, 1.5], placeholder: 'pl. 2/3*sin(3x^2+1)' }
        ],
        steps: [
          { title: '1. a) Parciális ($v = \\ln x, u\' = x$)', body: '$\\left[\\frac{x^2}{2}\\ln x\\right]_1^e - \\int_1^e \\frac{x}{2}\\,dx = \\frac{e^2}{2} - \\left[\\frac{x^2}{4}\\right]_1^e = \\frac{e^2}{2} - \\frac{e^2 - 1}{4} = \\mathbf{\\frac{e^2 + 1}{4}}$.' },
          { title: '2. b) $u = 3x^2 + 1$ helyettesítés', body: '$du = 6x\\,dx \\implies 4x\\,dx = \\frac{2}{3}du \\implies \\mathbf{\\frac{2}{3}\\sin(3x^2+1) + C}$.' }
        ]
      },
      {
        id: 'v3_6', num: 6, pts: 22, title: 'Kétváltozós gradiens & szélsőérték ($x^3+y^3-3xy$) (3D!)',
        prompt: 'a) $f(x,y) = \\ln(4 - x^2 - y^2)$ esetén mi a <strong>legnagyobb csökkenés</strong> iránya $P(-1, 1)$-ből?<br>b) $h(x,y) = x^3 + y^3 - 3xy$ lokális minimumhelye és nyeregpontja?',
        type: 'multipart',
        parts: [
          { kind: 'dir2', label: 'a) Legnagyobb csökkenés iránya', val: [-1, 1] },
          { kind: 'vec2', label: 'b) Nyeregpont', val: [0, 0] },
          { kind: 'vec2', label: 'b) Lokális minimumhely', val: [1, 1] }
        ],
        viz: {
          kind: 'surface_3d', expr: 'x^3 + y^3 - 3*x*y', xRange: [-1.4, 2.0], yRange: [-1.4, 2.0], zCap: 6,
          critPoints: [{ x: 0, y: 0, kind: 'saddle', label: 'NYEREG(0,0)' }, { x: 1, y: 1, kind: 'min', label: 'MIN(1,1)' }]
        },
        steps: [
          { title: '1. a) Gradiens $(-1, 1)$-ben', body: '$f_x = \\frac{-2x}{4-x^2-y^2} \\implies f_x(-1,1) = \\frac{2}{2} = 1$; $f_y(-1,1) = \\frac{-2}{2} = -1$.<br>Legnagyobb csökkenés: $-\\nabla f = \\mathbf{(-1, 1)}$, normálva $(-1/\\sqrt{2}, 1/\\sqrt{2})$.' },
          { title: '2. b) $h(x,y) = x^3+y^3-3xy$ kritikus pontjai és Hesse-mátrix', body: '$h_x = 3x^2 - 3y = 0 \\implies y = x^2$; $h_y = 3y^2 - 3x = 0 \\implies x^4 - x = 0 \\implies x\\in\\{0, 1\\}$.<br>$D = 36xy - 9$. $(0,0)$-ban $D=-9<0$ (<strong>nyeregpont</strong>); $(1,1)$-ben $D=27>0, h_{xx}=6>0$ (<strong>lokális minimum</strong>, $h(1,1)=-1$).' }
        ]
      }
    ]
  },

  // -------------------- VIZSGA 4 (2026.01.21. — vizsga4.pdf, 8 feladat!) --------------------
  {
    id: 'vizsga_2026_01_21',
    title: 'Vizsga 4 — 2026. január 21.',
    date: 'SZE Győr · 2026.01.21.',
    subtitle: 'Legfrissebb valódi 2026-os vizsgasor (vizsga4.pdf): gyökös & n²-es sorozat, ε–N, grafikonvázolás, Taylor √(3-x) + garantált hiba, 2x+e^(-2x), improprius & parciális integrál, 3D gradiens és 3D szélsőérték!',
    problems: [
      {
        id: 'v26_4_1', num: 1, pts: 10, genKind: 'seq_radical', title: 'Sorozatok határértéke (konjugált & $n^2$-es kitevő)',
        prompt: 'a) $a_n = \\sqrt{n^2 + n + 1} - n, \\quad \\lim_{n\\to\\infty} a_n = ?$<br>b) $b_n = \\left(\\frac{3n + 2}{3n + 1}\\right)^{n^2}, \\quad \\lim_{n\\to\\infty} b_n = ?$',
        type: 'numbers',
        fields: [{ label: 'a) $\\lim a_n$', val: 0.5 }, { label: 'b) $\\lim b_n$ (`inf`)', val: Infinity }],
        viz: { kind: 'sequence', fn: n => Math.sqrt(n * n + n + 1) - n, limit: 0.5, epsBand: 0.08, nStart: 1, nEnd: 24 },
        steps: [
          { title: '1. a) Konjugálttal bővítés', body: '$a_n = \\frac{n+1}{\\sqrt{n^2+n+1}+n} \\xrightarrow{\\div n} \\frac{1}{1+1} = \\mathbf{\\frac{1}{2}}$.' },
          { title: '2. b) Vigyázz az $n^2$ kitevőre!', body: '$\\frac{3n+2}{3n+1} = 1 + \\frac{1}{3n+1}$. A kitevővel szorozva: $u_n\\cdot v_n = \\frac{n^2}{3n+1} \\to +\\infty \\implies b_n \\to e^{+\\infty} = \\mathbf{+\\infty}$!', why: 'Ha csak $n$ lenne a kitevő, $e^{1/3}$ lenne, de $n^2$ miatt a kitevő túlnövi a nevezőt!' }
        ]
      },
      {
        id: 'v26_4_2', num: 2, pts: 10, genKind: 'seq_eps_n', title: 'Monotonitás, határérték és $\\varepsilon$–$N$ küszöbindex',
        prompt: 'Állapítsa meg az $a_n = \\frac{2n + 1}{n + 2}$ sorozat monotonitását $n \\ge 1$ esetén, határozza meg $A$ határértékét, és adjon $N$-et $\\varepsilon = 0.01$-hez!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás:', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }] },
          { kind: 'num', label: 'Határérték $A$', val: 2 },
          { kind: 'num', label: 'Küszöbindex $N$ (min. 299)', minValid: 299 }
        ],
        viz: { kind: 'sequence', fn: n => (2 * n + 1) / (n + 2), limit: 2, epsBand: 0.15, nStart: 1, nEnd: 28 },
        steps: [
          { title: '1. Monotonitás', body: '$a_{n+1} - a_n = \\frac{2n+3}{n+3} - \\frac{2n+1}{n+2} = \\frac{3}{(n+3)(n+2)} > 0 \\implies$ szigorúan monoton növekvő.' },
          { title: '2. Határérték és küszöbindex', body: '$A = \\mathbf{2}$. $|a_n - 2| = \\frac{3}{n+2} < 0.01 \\iff n+2 > 300 \\iff n > 298 \\implies \\mathbf{N = 299}$.' }
        ]
      },
      {
        id: 'v26_4_3', num: 3, pts: 8, genKind: 'func_graph_limits', title: 'Grafikonvázolás határértékekből',
        prompt: 'Vázolja az $f$ függvény grafikonját: $\\mathcal{D}_f = \\mathbb{R}\\setminus\\{2\\}$, $\\lim_{x\\to -\\infty} f(x) = 3$, $\\lim_{x\\to 2^-} f(x) = -\\infty$, $\\lim_{x\\to 2^+} f(x) = 0$, $\\lim_{x\\to +\\infty} f(x) = 1$. Adja meg az aszimptotákat!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Függőleges aszimptota (balról) $x =$', val: 2 },
          { kind: 'num', label: 'Bal vízszintes aszimptota $y =$', val: 3 },
          { kind: 'num', label: 'Jobb vízszintes aszimptota $y =$', val: 1 }
        ],
        viz: { kind: 'func_1d', fn: x => x < 2 ? 3 + 1 / (x - 2) : 1 - Math.exp(-(x - 2)), vAsym: [2], hAsym: [1, 3], xRange: [-5, 7], yRange: [-6, 5], points: [{ x: 2, y: 0, label: 'jobb határ (2,0)', color: 'warn' }] },
        steps: [{ title: '1. Aszimptoták és viselkedés $x=2$-nél', body: 'Balról ($x\\to 2^-$) $-\\infty$-be megy (függőleges aszimptota $\\mathbf{x=2}$), jobbról ($x\\to 2^+$) a véges $0$-hoz tart (üres karika $(2,0)$-ban!). Vízszintes aszimptoták: balra $\\mathbf{y=3}$, jobbra $\\mathbf{y=1}$.' }]
      },
      {
        id: 'v26_4_4', num: 4, pts: 10, genKind: 'taylor', title: 'Taylor $T_2$ és garantált hiba: $f(x) = \\sqrt{3-x}$, $x_0 = -1$',
        prompt: 'Közelítse az $f(x) = \\sqrt{3 - x}$ függvényt $x_0 = -1$ körül másodrendű Taylor-polinommal, számítsa ki $T_2(2)$-t, és adjon garantált felső becslést a hibára az $x = 2$ pontban!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_2(x) =$', answerExpr: '2 - (x+1)/4 - (x+1)^2/64', domain: [-2, 2], placeholder: 'pl. 2 - (x+1)/4 - (x+1)^2/64' },
          { kind: 'num', label: '$T_2(2) =$', val: 71 / 64, tol: 1e-4 },
          { kind: 'num', label: 'Felső becslés $|R_2(2)| \\le$', upperBound: true, exactErr: 7 / 64, maxAllowed: 2.5, placeholder: 'pl. 27/16' }
        ],
        viz: { kind: 'func_1d', expr: 'sqrt(3-x)', fn2: '2-(x+1)/4-(x+1)^2/64', fn2Dashed: true, xRange: [-3, 2.9], yRange: [0, 3], points: [{ x: -1, y: 2, label: 'x₀=-1', color: 'ok' }, { x: 2, y: 1, label: 'x=2', color: 'warn' }] },
        steps: [
          { title: '1. Deriváltak $x_0 = -1$-ben', body: '$f(-1)=2, f\'(-1)=-\\frac{1}{4}, f\'\'(-1)=-\\frac{1}{32} \\implies T_2(x) = \\mathbf{2 - \\frac{x+1}{4} - \\frac{(x+1)^2}{64}}$.' },
          { title: '2. $T_2(2)$ és garantált hibabecslés', body: '$T_2(2) = 2 - \\frac{3}{4} - \\frac{9}{64} = \\mathbf{\\frac{71}{64}} \\approx 1.1094$ (pontos: $\\sqrt{1}=1$).<br>$[-1, 2]$-n $3-\\xi \\ge 1 \\implies |f\'\'\'(\\xi)| = \\frac{3}{8(3-\\xi)^{5/2}} \\le \\frac{3}{8} \\implies |R_2(2)| \\le \\frac{3/8}{6}\\cdot 3^3 = \\mathbf{\\frac{27}{16} = 1.6875}$.' }
        ]
      },
      {
        id: 'v26_4_5', num: 5, pts: 14, genKind: 'full_analysis', title: 'Teljes függvényvizsgálat: $f(x) = 2x + e^{-2x}$',
        prompt: 'Végezzen teljes függvényvizsgálatot az $$f(x) = 2x + e^{-2x}$$ függvényen! Adja meg a globális minimumhelyet, minimumértéket és konvexitását!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Globális minimumhely', val: 0 },
          { kind: 'num', label: 'Globális minimumérték', val: 1 },
          { kind: 'select', label: 'Konvexitás $\\mathbb{R}$-en:', val: 'convex', options: [{ v: 'convex', t: 'Mindenütt szigorúan konvex (f\'\' > 0)' }, { v: 'concave', t: 'Mindenütt konkáv' }] }
        ],
        viz: { kind: 'func_1d', expr: '2*x+exp(-2*x)', xRange: [-1.5, 3], yRange: [0, 8], points: [{ x: 0, y: 1, label: 'min(0,1)', color: 'ok' }] },
        steps: [
          { title: '1. Első derivált', body: '$f\'(x) = 2 - 2e^{-2x} = 0 \\implies x = \\mathbf{0}$, $f(0) = \\mathbf{1}$ (globális minimum, $\\lim_{x\\to\\pm\\infty} f = +\\infty$).' },
          { title: '2. Konvexitás és értékkészlet', body: '$f\'\'(x) = 4e^{-2x} > 0 \\implies$ mindenütt szigorúan konvex, $\\mathcal{R}_f = [1, \\infty)$.' }
        ]
      },
      {
        id: 'v26_4_6', num: 6, pts: 12, genKind: 'int_parts_ln', title: 'Improprius és parciális integrál',
        prompt: 'Határozza meg az alábbi integrálokat!<br>a) $\\int_{-\\infty}^0 x e^x\\,dx = ?$ $\\qquad$ b) $\\int x^2 \\ln x\\,dx = ?$',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'a) Improprius integrál', val: -1 },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: 'x^3/3*ln(x) - x^3/9', domain: [0.5, 3], placeholder: 'pl. x^3/3*ln(x) - x^3/9' }
        ],
        steps: [
          { title: '1. a) Parciális + határérték $a\\to -\\infty$', body: '$\\lim_{a\\to -\\infty}[(x-1)e^x]_a^0 = (-1) - 0 = \\mathbf{-1}$ (mert $\\lim_{a\\to -\\infty} a e^a = 0$).' },
          { title: '2. b) Parciális integrálás ($f=\\ln x, g\'=x^2$)', body: '$\\mathbf{\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C}$.' }
        ]
      },
      {
        id: 'v26_4_7', num: 7, pts: 10, genKind: 'grad_2d', title: 'Kétváltozós tartomány és gradiens: $\\sqrt{2x+4y+1}$ (3D!)',
        prompt: 'Adott az $f(x,y) = \\sqrt{2x + 4y + 1}$ függvény és a $P(2, -1)$ pont. Határozza meg $\\nabla f(2, -1)$-et és a <strong>legnagyobb növekedés</strong> irányát!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: '$\\nabla f(2, -1) =$', val: [1, 2] },
          { kind: 'dir2', label: 'Legnagyobb növekedés iránya', val: [1, 2] }
        ],
        viz: { kind: 'surface_3d', expr: 'sqrt(2*x+4*y+1)', domainCheck: (x, y) => 2 * x + 4 * y + 1 >= 0.05, xRange: [-1, 5], yRange: [-2.5, 2], zCap: 5, pointP: [2, -1], grad: [1, 2] },
        steps: [
          { title: '1. Értelmezési tartomány és $P$', body: '$2x+4y+1 \\ge 0$ (zárt félsík). $P(2,-1)$-ben $4-4+1 = 1 > 0$ (belső pont!).' },
          { title: '2. Gradiens', body: '$f_x = \\frac{1}{\\sqrt{2x+4y+1}} = \\mathbf{1}$, $f_y = \\frac{2}{\\sqrt{2x+4y+1}} = \\mathbf{2}$. Nő: $v_1+2v_2>0$. Legnagyobb növekedés: $\\mathbf{(1/\\sqrt{5}, 2/\\sqrt{5})}$.' }
        ]
      },
      {
        id: 'v26_4_8', num: 8, pts: 12, genKind: 'extrema_2d', title: 'Kétváltozós szélsőérték (3D!)',
        prompt: 'Határozza meg az $$f(x, y) = 2y^3 - 6xy + 3x^2 - 30y - 42x + 1$$ függvény lokális minimumhelyét és nyeregpontját!',
        hint: 'Az eredeti 2026.01.21-es PDF-ben nyomdahibából kétszer szerepelt a $-30y$ tag — itt a javított, szép egész gyökű alakkal számolunk!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'Lokális minimumhely', val: [11, 4] },
          { kind: 'vec2', label: 'Nyeregpont', val: [4, -3] }
        ],
        viz: { kind: 'surface_3d', expr: '2*y^3 - 6*x*y + 3*x^2 - 30*y - 42*x + 1', xRange: [1, 14], yRange: [-5, 6], zCap: 900, critPoints: [{ x: 11, y: 4, kind: 'min', label: 'MIN(11,4)' }, { x: 4, y: -3, kind: 'saddle', label: 'NYEREG(4,-3)' }] },
        steps: [
          { title: '1. Stacionárius pontok', body: '$f_x = 6x-6y-42=0 \\implies x=y+7$. $f_y = 6y^2-6x-30=0 \\implies 6(y^2-y-12)=0 \\implies y=4$ vagy $y=-3$. Pontok: $(11,4)$ és $(4,-3)$.' },
          { title: '2. Hesse-mátrix', body: '$f_{xx}=6, f_{xy}=-6, f_{yy}=12y \\implies D = 72y - 36$.<br>• $(11,4)$: $D=252>0, f_{xx}=6>0 \\implies$ <strong>lokális minimum</strong>!<br>• $(4,-3)$: $D=-252<0 \\implies$ <strong>nyeregpont</strong>!' }
        ]
      }
    ]
  },

  // -------------------- VIZSGA 5 (2023.12.20. — Kvantorok + Torta!) --------------------
  {
    id: 'vizsga_2023_12_20',
    title: 'Vizsga 5 — 2023. december 20. (Kvantorok & Optimalizálás)',
    date: 'SZE Győr · 2023.12.20.',
    subtitle: 'Valódi vizsgasor (vizsga2_20231220.pdf): kvantoros sorozat-jellemzés, érintő külső pontból, teljes vizsgálat (x²-1)/x³, t=∛x helyettesítés, 2-változós szélsőérték.',
    problems: [
      {
        id: 'v4_1', num: 1, pts: 5, title: 'Kvantoros sorozat-jellemzés (1. elméleti kérdés)',
        prompt: 'Jellemezze az alábbi feltételnek eleget tevő $a_n$ sorozatokat! $$\\exists A\\;\\forall \\varepsilon > 0\\;\\forall N\\;\\forall n \\ge N:\\; |a_n - A| < \\varepsilon$$',
        type: 'mcq',
        options: [
          'Konstans sorozatok ($a_n = A$ minden $n$-re)',
          'Minden konvergens sorozat',
          'Minden korlátos sorozat',
          'Ilyen sorozat nem létezik'
        ],
        correct: 0,
        steps: [
          { title: '1. Figyeld meg a 3. kvantort: $\\forall N$ (NEM $\\exists N$!)', body: 'Mivel MINDEN $N$-re teljesül (pl. $N = 1$-re is!), ezért MINDEN $n\\ge 1$-re és MINDEN $\\varepsilon > 0$-ra igaz, hogy $|a_n - A| < \\varepsilon$.' },
          { title: '2. Következtetés', body: 'Az egyetlen nemnegatív valós szám, amely minden pozitív $\\varepsilon$-nál kisebb, a $0$! Tehát $|a_n - A| = 0 \\implies a_n = A$ minden $n$-re, azaz <strong>konstans sorozat</strong>.' }
        ]
      },
      {
        id: 'v4_2', num: 2, pts: 12, title: 'Gyöktört és másodfokú $e$-alak',
        prompt: 'a) $a_n = \\frac{(6n^2 + 3n + 2)^3}{\\sqrt{16n^{12} + 5n^7 - 1}}, \\quad \\lim a_n = ?$<br>b) $b_n = \\left(\\frac{3n^2 + 5}{3n^2 + 7}\\right)^{6n^2}, \\quad \\lim b_n = ?$',
        type: 'numbers',
        fields: [{ label: 'a) $\\lim a_n$', val: 54 }, { label: 'b) $\\lim b_n$ (`e^(-4)`)', val: Math.exp(-4) }],
        steps: [
          { title: '1. a) Főtagok összehasonlítása ($n^6$)', body: 'Számláló főtagja: $(6n^2)^3 = 216n^6$. Nevező főtagja: $\\sqrt{16n^{12}} = 4n^6$.<br>Hányadosuk: $\\frac{216}{4} = \\mathbf{54}$.' },
          { title: '2. b) $e$-alak ($u_n = \\frac{-2}{3n^2+7}$)', body: '$u_n v_n = \\frac{-2\\cdot 6n^2}{3n^2+7} = \\frac{-12n^2}{3n^2+7} \\to -4 \\implies \\lim b_n = \\mathbf{e^{-4}}$.' }
        ]
      },
      {
        id: 'v4_3', num: 3, pts: 10, title: 'Külső ponton átmenő érintő ($f(x) = 1/x$)',
        prompt: 'Van-e az $f(x) = \\frac{1}{x}$ függvény grafikonjának olyan érintője, amelyik a $(0; 1)$ pontban metszi az $y$-tengelyt? Ha igen, mi az érintési pont $x_0$ koordinátája és az érintő egyenlete?',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Érintési pont $x_0$', val: 2 },
          { kind: 'expr', label: 'Érintő $y =$', answerExpr: '-x/4 + 1', domain: [-1, 5], placeholder: 'pl. -1/4*x + 1' }
        ],
        viz: { kind: 'func_1d', expr: '1/x', fn2: '-x/4 + 1', fn2Dashed: true, vAsym: [0], hAsym: [0], xRange: [-1, 5], yRange: [-0.5, 2.5], points: [{ x: 2, y: 0.5, label: 'érintési pont (2, 1/2)', color: 'ok' }, { x: 0, y: 1, label: '(0,1)', color: 'warn' }] },
        steps: [
          { title: '1. Általános érintő egyenlete az ismeretlen $x_0$ pontban', body: '$f(x_0) = \\frac{1}{x_0}$, $f\'(x_0) = -\\frac{1}{x_0^2}$. Az érintő: $$y = \\frac{1}{x_0} - \\frac{1}{x_0^2}(x - x_0).$$' },
          { title: '2. A $(0; 1)$ pont behelyettesítése', body: '$$1 = \\frac{1}{x_0} - \\frac{1}{x_0^2}(0 - x_0) = \\frac{2}{x_0} \\implies \\mathbf{x_0 = 2}.$$ Ekkor $f(2) = \\frac{1}{2}$, $f\'(2) = -\\frac{1}{4}$, tehát az érintő: $$y = \\mathbf{-\\frac{1}{4}x + 1}.$$' }
        ]
      },
      {
        id: 'v4_4', num: 4, pts: 14, title: 'Integrálás $u$- és $t = \\sqrt[3]{x}$ helyettesítéssel',
        prompt: 'a) $\\int 36 e^{4x+3}(e^{4x+3} + 13)^7\\,dx$<br>b) Határozza meg $t = \\sqrt[3]{x}$ helyettesítéssel: $\\int \\frac{1}{18x + \\sqrt[3]{x^2}}\\,dx$',
        type: 'multipart',
        parts: [
          { kind: 'antideriv', label: 'a) Primitív függvény', answerExpr: '(9/8)*(exp(4*x+3)+13)^8', domain: [-1, 0], placeholder: 'pl. 9/8*(e^(4x+3)+13)^8' },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: '(1/6)*ln(18*cbrt(x) + 1)', domain: [0.5, 4], placeholder: 'pl. 1/6*ln(18*cbrt(x)+1)' }
        ],
        steps: [
          { title: '1. a) $u = e^{4x+3} + 13$ helyettesítés', body: '$du = 4e^{4x+3}\\,dx \\implies 36e^{4x+3}\\,dx = 9\\,du$. $$9\\int u^7\\,du = \\mathbf{\\frac{9}{8}(e^{4x+3}+13)^8 + C}.$$' },
          { title: '2. b) $t = \\sqrt[3]{x} \\iff x = t^3$ helyettesítés', body: '$dx = 3t^2\\,dt$ és $\\sqrt[3]{x^2} = t^2$. Behelyettesítve: $$\\int \\frac{3t^2}{18t^3 + t^2}\\,dt = \\int \\frac{3}{18t + 1}\\,dt = \\frac{3}{18}\\ln|18t+1| + C = \\mathbf{\\frac{1}{6}\\ln|18\\sqrt[3]{x} + 1| + C}.$$', why: 'A $t^2$ gyönyörűen kiejti egymást a számlálóban és a nevezőben!' }
        ]
      },
      {
        id: 'v4_5', num: 5, pts: 12, title: 'Kétváltozós szélsőérték (2024.01.17. vizsga 10. feladat, 3D!)',
        prompt: 'Határozza meg az $$f(x,y) = 2y^3 - 6xy - 30y + 3x^2 - 42x$$ függvény lokális minimumhelyét és nyeregpontját!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'Lokális minimumhely', val: [11, 4] },
          { kind: 'vec2', label: 'Nyeregpont', val: [4, -3] }
        ],
        viz: {
          kind: 'surface_3d',
          expr: '2*y^3 - 6*x*y - 30*y + 3*x^2 - 42*x',
          xRange: [1, 14], yRange: [-5, 6], zCap: 900,
          critPoints: [{ x: 11, y: 4, kind: 'min', label: 'MIN(11,4)' }, { x: 4, y: -3, kind: 'saddle', label: 'NYEREG(4,-3)' }]
        },
        steps: [
          { title: '1. Stacionárius pontok', body: '$f_x = 6x - 6y - 42 = 0 \\implies x = y + 7$.<br>$f_y = 6y^2 - 6x - 30 = 0 \\implies 6y^2 - 6(y+7) - 30 = 0 \\implies 6(y^2 - y - 12) = 0 \\implies (y-4)(y+3)=0$.<br>Kritikus pontok: $(11, 4)$ és $(4, -3)$.' },
          { title: '2. Hesse-mátrix osztályozás', body: '$f_{xx} = 6,\\; f_{xy} = -6,\\; f_{yy} = 12y \\implies D = 72y - 36$.<br>• $(11, 4)$: $D = 252 > 0, f_{xx} = 6 > 0 \\implies$ <strong>lokális minimum</strong>!<br>• $(4, -3)$: $D = -252 < 0 \\implies$ <strong>nyeregpont</strong>!' }
        ]
      }
    ]
  }
];
