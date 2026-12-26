// ============================================================
// SZE GYŐR GYAKORLÓ FELADATSOROK (A feltöltött ZIP mintái + 1–14. hét)
// Minden feladat részletes, AI-tutor szintű lépésről lépésre levezetéssel
// és interaktív 3D / 2D vizuális megjelenítővel!
// ============================================================

window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.PRACTICES = [
  // ==========================================================
  // GYAKORLÓ 1: Sorozatok határértéke, monotonitás és ε–N küszöbindex
  // ==========================================================
  {
    id: 'gyak1', num: '1. modul',
    title: 'Sorozatok határértéke, monotonitás és ε–N',
    topics: 'Konjugálás, exponenciális dominancia, e-alakok, monotonitás, küszöbindex, mértani sor és rekurzív sorozat (gyakorló feladatsor + 1. ZH)',
    exercises: [
      {
        id: 'gy1_1', num: 1, title: 'Gyökös különbség konjugálása (∞ − ∞)',
        prompt: 'Határozza meg az alábbi sorozat határértékét: $$a_n = \\sqrt{9n^2 + 4n + 7} - 3n, \\qquad \\lim_{n\\to\\infty} a_n = \\;?$$',
        type: 'numbers',
        fields: [{ label: '$\\lim_{n\\to\\infty} a_n$', val: 2 / 3 }],
        hint: 'Add meg pontos törtként (pl. `2/3`) vagy tizedestörtként!',
        viz: { kind: 'sequence', fn: n => Math.sqrt(9 * n * n + 4 * n + 7) - 3 * n, limit: 2 / 3, epsBand: 0.08, nStart: 1, nEnd: 25, caption: 'aₙ = √(9n²+4n+7) - 3n gyorsan közelít a 2/3 ≈ 0.667 határértékhez' },
        steps: [
          { title: '1. Felismerés — Miért nem helyettesíthetünk be rögtön?', body: 'Ha $n\\to\\infty$, akkor $\\sqrt{9n^2+4n+7}\\to +\\infty$ és $3n\\to +\\infty$, tehát $\\infty - \\infty$ határozatlan alakot kapunk. Ilyenkor a gyökös különbséget <strong>konjugálttal bővítjük</strong>!', why: 'Az $(A-B)(A+B) = A^2 - B^2$ azonosság eltünteti a négyzetgyököt a számlálóból, és a domináns $9n^2$ tagok kiejtik egymást.' },
          { title: '2. Bővítés a konjugálttal', body: '$$a_n = \\frac{(\\sqrt{9n^2+4n+7} - 3n)(\\sqrt{9n^2+4n+7} + 3n)}{\\sqrt{9n^2+4n+7} + 3n} = \\frac{(9n^2+4n+7) - 9n^2}{\\sqrt{9n^2+4n+7} + 3n} = \\frac{4n+7}{\\sqrt{9n^2+4n+7} + 3n}$$', why: 'Figyelj a zárójelezésre és hogy a $(3n)^2 = 9n^2$ pontosan kiejti a gyök alatti $9n^2$-et!' },
          { title: '3. Osztás a legmagasabb fokú taggal ($n$-nel)', body: 'Mivel $n > 0$, a gyökön belül $n^2$-nel osztunk (hiszen $\\sqrt{n^2} = n$): $$a_n = \\frac{4 + \\frac{7}{n}}{\\sqrt{9 + \\frac{4}{n} + \\frac{7}{n^2}} + 3}$$', why: 'Minden $\\frac{c}{n}$ és $\\frac{c}{n^2}$ típusú tag $0$-hoz tart, ha $n\\to\\infty$.' },
          { title: '4. Határértékre áttérés és végeredmény', body: '$$\\lim_{n\\to\\infty} a_n = \\frac{4 + 0}{\\sqrt{9 + 0 + 0} + 3} = \\frac{4}{3 + 3} = \\frac{4}{6} = \\mathbf{\\frac{2}{3}}$$', why: 'Gyors mentális ellenőrzés: $n=100$-ra $\\sqrt{90407}-300 \\approx 0.6776$, közel a $0.6667$-hez!' }
        ]
      },
      {
        id: 'gy1_2', num: 2, title: 'Két négyzetgyök különbsége',
        prompt: 'Számítsa ki a határértéket: $$b_n = \\sqrt{4n^2 + 7n + 1} - \\sqrt{4n^2 - n + 3}, \\qquad \\lim_{n\\to\\infty} b_n = \\;?$$',
        type: 'numbers',
        fields: [{ label: '$\\lim_{n\\to\\infty} b_n$', val: 2 }],
        viz: { kind: 'sequence', fn: n => Math.sqrt(4 * n * n + 7 * n + 1) - Math.sqrt(4 * n * n - n + 3), limit: 2, epsBand: 0.12, nStart: 1, nEnd: 25 },
        steps: [
          { title: '1. Konjugálttal való bővítés', body: '$$b_n = \\frac{(4n^2+7n+1) - (4n^2-n+3)}{\\sqrt{4n^2+7n+1} + \\sqrt{4n^2-n+3}} = \\frac{8n - 2}{\\sqrt{4n^2+7n+1} + \\sqrt{4n^2-n+3}}$$', why: 'Vigyázz az előjelre a második zárójel felbontásánál: $7n - (-n) = +8n$, $1 - 3 = -2$!' },
          { title: '2. Osztás $n$-nel ($n>0$)', body: '$$b_n = \\frac{8 - \\frac{2}{n}}{\\sqrt{4 + \\frac{7}{n} + \\frac{1}{n^2}} + \\sqrt{4 - \\frac{1}{n} + \\frac{3}{n^2}}}$$' },
          { title: '3. Végeredmény', body: '$$\\lim_{n\\to\\infty} b_n = \\frac{8}{\\sqrt{4} + \\sqrt{4}} = \\frac{8}{2 + 2} = \\mathbf{2}$$', why: 'Általános vizsgaszabály: $\\sqrt{an^2+bn+c}-\\sqrt{an^2+dn+e} \\to \\frac{b-d}{2\\sqrt{a}} = \\frac{7-(-1)}{2\\cdot 2} = 2$.' }
        ]
      },
      {
        id: 'gy1_3', num: 3, title: 'e-alakú sorozat ($1^\\infty$ határozatlan alak)',
        prompt: 'Határozza meg a határértéket: $$f_n = \\left(\\frac{5n + 1}{5n - 2}\\right)^{3n - 4}, \\qquad \\lim_{n\\to\\infty} f_n = \\;?$$',
        type: 'numbers',
        fields: [{ label: '$\\lim_{n\\to\\infty} f_n$', val: Math.exp(9 / 5) }],
        hint: 'Beírhatod `e^(9/5)` alakban is!',
        viz: { kind: 'sequence', fn: n => Math.pow((5 * n + 1) / (5 * n - 2), 3 * n - 4), limit: Math.exp(1.8), epsBand: 0.4, nStart: 2, nEnd: 35, caption: 'fₙ = ((5n+1)/(5n-2))^(3n-4) → e^(9/5) ≈ 6.05' },
        steps: [
          { title: '1. Alap határértékének ellenőrzése (KÖTELEZŐ első lépés!)', body: 'Nézzük meg a zárójel belsejét: $\\lim_{n\\to\\infty} \\frac{5n+1}{5n-2} = \\frac{5}{5} = 1$, a kitevő $3n-4\\to +\\infty$. Tehát ez valóban $1^\\infty$ határozatlan alak $\\implies$ az $e$-féle nevezetes határértéket használjuk!', why: 'Ha az alap NEM $1$-hez tartana (pl. $2/3$ vagy $5/3$), nem lenne $e$-alak!' },
          { title: '2. Átalakítás $1 + u_n$ alakra', body: 'Írjuk át a számlálót a nevező segítségével: $5n+1 = (5n-2) + 3$, tehát $$\\frac{5n+1}{5n-2} = 1 + \\frac{3}{5n-2}.$$ Itt $u_n = \\frac{3}{5n-2} \\to 0$.' },
          { title: '3. A nevezetes $\\lim (1 + u_n)^{1/u_n} = e$ alak kialakítása', body: 'Emeljük a belső kifejezést a nevezőre, és kompenzáljuk a kitevőt: $$f_n = \\left[\\left(1 + \\frac{3}{5n-2}\\right)^{\\frac{5n-2}{3}}\\right]^{\\frac{3(3n-4)}{5n-2}}$$', why: 'A szögletes zárójel pontosan $e$-hez tart, mert $1/u_n = \\frac{5n-2}{3} \\to \\infty$.' },
          { title: '4. Kitevő határértéke és végeredmény', body: '$$\\lim_{n\\to\\infty} \\frac{9n - 12}{5n - 2} = \\frac{9}{5} \\implies \\lim_{n\\to\\infty} f_n = \\mathbf{e^{9/5}} \\approx 6.050$$', why: 'Gyors formula: $(1 + u_n)^{v_n} \\to e^{\\lim (u_n v_n)}$ mindig működik, ha $u_n\\to 0$!' }
        ]
      },
      {
        id: 'gy1_4', num: 4, title: 'Exponenciális dominancia (alapok átírása!)',
        prompt: 'Számítsa ki a határértéket: $$c_n = \\frac{2^{3n} - 5\\cdot 3^{2n}}{4\\cdot 7^n + 3\\cdot 9^n}, \\qquad \\lim_{n\\to\\infty} c_n = \\;?$$',
        type: 'numbers',
        fields: [{ label: '$\\lim_{n\\to\\infty} c_n$', val: -5 / 3 }],
        viz: { kind: 'sequence', fn: n => (Math.pow(8, n) - 5 * Math.pow(9, n)) / (4 * Math.pow(7, n) + 3 * Math.pow(9, n)), limit: -5 / 3, epsBand: 0.12, nStart: 1, nEnd: 22 },
        steps: [
          { title: '1. Minden hatvány átírása $b^n$ alakra', body: 'Használjuk az $(a^m)^n = (a^m)^n$ hatványazonosságot:<br>• $2^{3n} = (2^3)^n = 8^n$<br>• $3^{2n} = (3^2)^n = 9^n$<br>Így: $$c_n = \\frac{8^n - 5\\cdot 9^n}{4\\cdot 7^n + 3\\cdot 9^n}$$', why: 'Csak akkor látjuk biztosan, melyik exponenciális tag dominál, ha mindegyiknek pontosan $n$ a kitevője!' },
          { title: '2. Osztás a legnagyobb alapú taggal ($9^n$-nel)', body: 'A legnagyobb alap a $9$. Osszuk el a számlálót és a nevezőt $9^n$-nel: $$c_n = \\frac{\\left(\\frac{8}{9}\\right)^n - 5}{4\\left(\\frac{7}{9}\\right)^n + 3}$$', why: 'Mivel $|8/9| < 1$ és $|7/9| < 1$, ezért $(8/9)^n \\to 0$ és $(7/9)^n \\to 0$.' },
          { title: '3. Végeredmény', body: '$$\\lim_{n\\to\\infty} c_n = \\frac{0 - 5}{4\\cdot 0 + 3} = \\mathbf{-\\frac{5}{3}}$$' }
        ]
      },
      {
        id: 'gy1_5', num: 5, title: 'Monotonitás, határérték és ε–N küszöbindex',
        prompt: 'Vizsgálja meg az $$a_n = \\frac{7n - 3}{2n + 5} \\quad (n \\ge 1)$$ sorozat monotonitását, határozza meg $A$ határértékét, majd adjon meg olyan $N$ természetes számot, amelyre $\\forall n \\ge N: |a_n - A| < 0.01$!',
        type: 'multipart',
        parts: [
          { kind: 'select', label: 'Monotonitás ($n\\ge 1$):', val: 'inc', options: [{ v: 'inc', t: 'Szigorúan monoton növekvő' }, { v: 'dec', t: 'Szigorúan monoton csökkenő' }, { v: 'none', t: 'Nem monoton' }] },
          { kind: 'num', label: 'Határérték $A$', val: 3.5, placeholder: 'pl. 7/2' },
          { kind: 'num', label: 'Küszöbindex $N$ (bármely jó egész $N\\ge N_{\\min}$)', minValid: 1023, placeholder: 'pl. 1023' }
        ],
        viz: { kind: 'sequence', fn: n => (7 * n - 3) / (2 * n + 5), limit: 3.5, epsBand: 0.3, nStart: 1, nEnd: 30, caption: 'aₙ = (7n-3)/(2n+5) szigorúan nő és alulról tart A = 3.5-hez' },
        steps: [
          { title: '1. Monotonitás vizsgálata $a_{n+1} - a_n$ segítségével', body: 'Írjuk fel $a_{n+1}$-et ($n$ helyére $n+1$-et írva!): $a_{n+1} = \\frac{7(n+1)-3}{2(n+1)+5} = \\frac{7n+4}{2n+7}$.<br>Vegyük a különbséget és hozzuk közös nevezőre: $$a_{n+1} - a_n = \\frac{7n+4}{2n+7} - \\frac{7n-3}{2n+5} = \\frac{(7n+4)(2n+5) - (7n-3)(2n+7)}{(2n+7)(2n+5)}$$ Szorozzuk ki a számlálót: $(14n^2 + 43n + 20) - (14n^2 + 43n - 21) = 41$. Tehát $$a_{n+1} - a_n = \\frac{41}{(2n+7)(2n+5)} > 0 \\quad (\\forall n\\ge 1).$$', why: 'A számlálóban a $14n^2$ és a $43n$ is kiesett! Mivel $n\\ge 1$-re a nevező pozitív és a számláló $+41 > 0$, a sorozat <strong>szigorúan monoton növekvő</strong>.' },
          { title: '2. A határérték ($A$) meghatározása', body: 'Osszuk el a számlálót és nevezőt $n$-nel: $$A = \\lim_{n\\to\\infty} \\frac{7 - \\frac{3}{n}}{2 + \\frac{5}{n}} = \\mathbf{\\frac{7}{2}} = 3.5.$$' },
          { title: '3. A hiba $|a_n - A|$ kiszámítása', body: '$$|a_n - A| = \\left|\\frac{7n-3}{2n+5} - \\frac{7}{2}\\right| = \\left|\\frac{2(7n-3) - 7(2n+5)}{2(2n+5)}\\right| = \\left|\\frac{-41}{4n+10}\\right| = \\frac{41}{4n+10}.$$', why: 'Mivel $n\\ge 1$, a nevező pozitív, az abszolút érték pedig egyszerűen eltünteti a mínusz jelet.' },
          { title: '4. A küszöbindex egyenlőtlenségének megoldása', body: '$$\\frac{41}{4n+10} < 0.01 = \\frac{1}{100} \\iff 4100 < 4n + 10 \\iff 4090 < 4n \\iff n > 1022.5.$$', why: 'Mivel $n$ természetes szám, a legkisebb jó küszöbindex $\\mathbf{N = 1023}$ (de pl. $N=1024$ vagy $N=2000$ is teljesíti a feltételt!).' },
          { title: '5. Az $N$ jelentésének számszerű ellenőrzése', body: '$n = 1023$ esetén $a_{1023} = \\frac{7158}{2051} \\approx 3.49098$, így $|a_{1023} - 3.5| \\approx 0.00902 < 0.01$ ✓. Mivel $a_n$ növekvő, minden $n \\ge 1023$-ra még közelebb lesz $3.5$-höz!' }
        ]
      },
      {
        id: 'gy1_6', num: 6, title: 'Mértani sor összege és rekurzív sorozat (1. ZH)',
        prompt: 'a) Számítsa ki az összeget: $$S = \\sum_{n=2}^{\\infty} \\frac{2^{2n+1} - 3^{n-1}}{5^{n+1}}$$ b) Legyen $a_0 = 4$ és $a_{n+1} = 3 + \\frac{1}{a_n}\\;(n\\ge 0)$. Ha tudjuk, hogy a sorozat konvergens, mennyi $\\lim_{n\\to\\infty} a_n$?',
        type: 'numbers',
        fields: [
          { label: 'a) Összeg $S$', val: 61 / 50 },
          { label: 'b) Határérték $A$', val: (3 + Math.sqrt(13)) / 2 }
        ],
        hint: 'b)-hez beírhatod: `(3+sqrt(13))/2`!',
        steps: [
          { title: '1. a) A sor szétbontása két mértani sorra', body: 'Alakítsuk át a tagokat $c\\cdot q^n$ alakra: $$\\frac{2\\cdot 4^n}{5\\cdot 5^n} - \\frac{\\frac{1}{3}\\cdot 3^n}{5\\cdot 5^n} = \\frac{2}{5}\\left(\\frac{4}{5}\\right)^n - \\frac{1}{15}\\left(\\frac{3}{5}\\right)^n.$$ Mindkét hányadosra $|q|<1$, tehát mindkét sor konvergens!' },
          { title: '2. a) Az $n=2$-től induló mértani sorok összegzése', body: 'Használjuk a $\\sum_{n=k}^\\infty q^n = \\frac{q^k}{1-q}$ formulát (figyelj: $n=2$-től indul, NEM $0$-tól!): $$S = \\frac{2}{5}\\cdot\\frac{(4/5)^2}{1 - 4/5} - \\frac{1}{15}\\cdot\\frac{(3/5)^2}{1 - 3/5} = \\frac{2}{5}\\cdot\\frac{16/25}{1/5} - \\frac{1}{15}\\cdot\\frac{9/25}{2/5} = \\frac{32}{25} - \\frac{3}{50} = \\mathbf{\\frac{61}{50}} = 1.22.$$', why: 'Klasszikus hiba $n=0$-tól összegzeni! Mindig az ELSŐ tagot tedd a számlálóba ($n=2$ behelyettesítéssel).' },
          { title: '3. b) Határértékre áttérés a rekurzióban', body: 'Legyen $\\lim_{n\\to\\infty} a_n = A$. Ekkor $\\lim_{n\\to\\infty} a_{n+1} = A$ is igaz, így $$A = 3 + \\frac{1}{A} \\implies A^2 - 3A - 1 = 0.$$' },
          { title: '4. b) Másodfokú egyenlet és a megfelelő gyök kiválasztása', body: '$$A_{1,2} = \\frac{3 \\pm \\sqrt{9 + 4}}{2} = \\frac{3 \\pm \\sqrt{13}}{2}.$$ Mivel $a_0 = 4 > 0$, teljes indukcióval minden $a_n > 3 > 0$, tehát a határérték nem lehet negatív! Ezért $$A = \\mathbf{\\frac{3 + \\sqrt{13}}{2}} \\approx 3.303.$$' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 2: Függvények, transzformációk, inverz és deriválás
  // ==========================================================
  {
    id: 'gyak2', num: '2. modul',
    title: 'Függvények, transzformációk, inverz és deriválás',
    topics: 'Lineáris inverz, szinusz-transzformált, csillapított rezgés, összetett függvények deriválása (gyakorló + ZH A)',
    exercises: [
      {
        id: 'gy2_1', num: 1, title: 'Lineáris függvény és inverzének meghatározása',
        prompt: 'Egy lineáris $f$ függvény grafikonja átmegy a $P(-1, 3)$ és $Q(2, -3)$ pontokon. Határozza meg $f(x)$ és az $f^{-1}(x)$ inverz függvény képletét!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$f(x) =$', answerExpr: '-2*x + 1', domain: [-3, 3], placeholder: 'pl. -2x+1' },
          { kind: 'expr', label: '$f^{-1}(x) =$', answerExpr: '(1 - x)/2', domain: [-3, 3], placeholder: 'pl. (1-x)/2' }
        ],
        viz: { kind: 'func_1d', expr: '-2*x + 1', fn2: '(1-x)/2', fn3: 'x', xRange: [-4, 4], yRange: [-4, 4], points: [{ x: -1, y: 3, label: 'P(-1,3)', color: 'ok' }, { x: 2, y: -3, label: 'Q(2,-3)', color: 'ok' }], caption: 'Kék: f(x) = -2x+1 · Piros: f⁻¹(x) = (1-x)/2 · Zöld szaggatott: y = x tükörtengely' },
        steps: [
          { title: '1. Meredekség és tengelymetszet kiszámítása', body: 'A lineáris függvény $f(x) = mx + b$. A két pontból a meredekség: $$m = \\frac{y_Q - y_P}{x_Q - x_P} = \\frac{-3 - 3}{2 - (-1)} = \\frac{-6}{3} = -2.$$ A $P(-1, 3)$ pont behelyettesítésével: $3 = -2(-1) + b \\implies b = 1$. Így $\\mathbf{f(x) = -2x + 1}$.' },
          { title: '2. Inverz függvény kiszámítása', body: 'Írjuk fel $y = -2x + 1$-et, majd fejezzük ki $x$-et $y$-nal: $$2x = 1 - y \\implies x = \\frac{1 - y}{2}.$$ Végül cseréljük fel a változókat: $$\\mathbf{f^{-1}(x) = \\frac{1 - x}{2}} = -\\frac{1}{2}x + \\frac{1}{2}.$$', why: 'Ellenőrzés: $f(f^{-1}(x)) = -2\\cdot\\frac{1-x}{2} + 1 = x$ ✓! Geometriailag a két egyenes egymás $y=x$-re vonatkozó tükörképe.' }
        ]
      },
      {
        id: 'gy2_2', num: 2, title: 'Szinusz lineáris transzformáltjának képlete',
        prompt: 'Egy $f$ függvény a szinuszfüggvény lineáris transzformáltja. A maximumhelyek $x = 1 + 4k$, a minimumhelyek $x = 3 + 4k\\;(k\\in\\mathbb{Z})$, a maximális érték $5$, a minimális érték $-1$. Adja meg $A$ amplitúdót, $D$ középvonalat, $T$ periódust és $f(x)$ képletét!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Amplitúdó $|A|$', val: 3 },
          { kind: 'num', label: 'Középvonal $D$', val: 2 },
          { kind: 'num', label: 'Periódus $T$', val: 4 },
          { kind: 'expr', label: '$f(x) =$', answerExpr: '2 + 3*cos((pi/2)*(x - 1))', domain: [-2, 6], placeholder: 'pl. 3*sin(pi/2*x)+2' }
        ],
        hint: 'Bármely ekvivalens szinusz vagy koszinusz alak elfogadott (pl. `3*sin(pi/2*x) + 2` vagy `3*cos(pi/2*(x-1)) + 2`)!',
        viz: { kind: 'func_1d', expr: '2 + 3*sin(pi/2*x)', hAsym: [2], xRange: [-1, 6], yRange: [-2, 6], points: [{ x: 1, y: 5, label: 'max(1,5)', color: 'ok' }, { x: 3, y: -1, label: 'min(3,-1)', color: 'err' }], caption: 'f(x) = 3·sin(πx/2) + 2 · Periódus T = 4, középvonal y = 2' },
        steps: [
          { title: '1. Amplitúdó és középvonal', body: '$$|A| = \\frac{f_{\\max} - f_{\\min}}{2} = \\frac{5 - (-1)}{2} = \\mathbf{3}, \\qquad D = \\frac{f_{\\max} + f_{\\min}}{2} = \\frac{5 + (-1)}{2} = \\mathbf{2}.$$' },
          { title: '2. Periódus és körfrekvencia ($\\omega$)', body: 'Két szomszédos maximum távolsága $T = 4$, ezért $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$.' },
          { title: '3. Fáziseltolás meghatározása', body: 'Mivel $x=1$-nél maximum van és $T/4 = 1$, $x=0$-nál a függvény a középvonalon van felfelé haladva! Tehát eltolás nélküli szinusz is jó: $$f(x) = 3\\sin\\left(\\frac{\\pi}{2}x\\right) + 2 = 3\\cos\\left(\\frac{\\pi}{2}(x - 1)\\right) + 2.$$', why: 'Ellenőrzés: $f(1) = 3\\sin(\\pi/2)+2 = 5$ ✓, $f(3) = 3\\sin(3\\pi/2)+2 = -1$ ✓!' }
        ]
      },
      {
        id: 'gy2_3', num: 3, title: 'Összetett függvények deriválása (Láncszabály & Hányadosszabály)',
        prompt: 'Határozza meg az alábbi függvények deriváltját!<br>a) $f(x) = x^3 e^{-4x}$<br>b) $g(x) = \\frac{\\cos(3x)}{x^2 + 3x}$<br>c) $h(x) = \\sin(\\ln(\\cos(2x)))$',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: 'a) $f\'(x) =$', answerExpr: '(3*x^2 - 4*x^3)*exp(-4*x)', domain: [-0.5, 1.5], placeholder: 'pl. (3x^2-4x^3)*e^(-4x)' },
          { kind: 'expr', label: 'b) $g\'(x) =$', answerExpr: '(-3*sin(3*x)*(x^2+3*x) - cos(3*x)*(2*x+3))/(x^2+3*x)^2', domain: [0.4, 1.8], placeholder: 'hányados deriváltja' },
          { kind: 'expr', label: 'c) $h\'(x) =$', answerExpr: 'cos(ln(cos(2*x))) * (-2*tan(2*x))', domain: [-0.5, 0.5], placeholder: 'láncszabály' }
        ],
        viz: { kind: 'func_1d', expr: 'x^3*exp(-4*x)', fn2: '(3*x^2-4*x^3)*exp(-4*x)', fn2Dashed: true, xRange: [-0.3, 2.5], yRange: [-0.15, 0.2], caption: 'Kék: f(x) = x³e⁻⁴ˣ · Piros szaggatott: f\'(x) = x²(3-4x)e⁻⁴ˣ' },
        steps: [
          { title: '1. a) Szorzatszabály + láncszabály', body: '$f\'(x) = (x^3)\' e^{-4x} + x^3 (e^{-4x})\' = 3x^2 e^{-4x} + x^3 \\cdot e^{-4x}\\cdot (-4) = \\mathbf{x^2(3 - 4x)e^{-4x}}$.', why: 'Ne felejtsd el az $e^{-4x}$ belső deriváltját, a $(-4)$-et!' },
          { title: '2. b) Hányadosszabály', body: '$g\'(x) = \\frac{(\\cos(3x))\'(x^2+3x) - \\cos(3x)(x^2+3x)\'}{(x^2+3x)^2} = \\mathbf{\\frac{-3\\sin(3x)(x^2+3x) - (2x+3)\\cos(3x)}{(x^2+3x)^2}}$.' },
          { title: '3. c) Háromszoros láncszabály (kívülről befelé!)', body: 'Külső $\\sin$, középső $\\ln$, belső $\\cos(2x)$: $$h\'(x) = \\cos(\\ln(\\cos(2x))) \\cdot \\frac{1}{\\cos(2x)} \\cdot (-\\sin(2x)) \\cdot 2 = \\mathbf{-2\\operatorname{tg}(2x)\\cos(\\ln(\\cos(2x)))}.$$', why: 'Láncszabálynál mindig úgy haladj, mint a hagyma hámozásakor: a legkülső függvényt deriválod változatlan belsővel, majd szorzod a belső deriváltjával!' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 3: Érintőegyenes és Taylor-polinom hibabecsléssel
  // ==========================================================
  {
    id: 'gyak3', num: '3. modul',
    title: 'Érintőegyenes, Taylor-polinom és garantált hibabecslés',
    topics: 'Érintő + linearizáció, 2. és 3. rendű Taylor-polinom, Lagrange-féle garantált felső becslés',
    exercises: [
      {
        id: 'gy3_1', num: 1, title: 'Érintőegyenes és lineáris közelítés (2. ZH minta)',
        prompt: 'Írja fel az $$f(x) = 4x\\ln(x) + \\sqrt{x + 8}$$ függvény érintőjének egyenletét az $x_0 = 1$ pontban, és adjon ez alapján közelítést $f(1.1)$ értékére!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: 'Érintő $y =$', answerExpr: '3 + (25/6)*(x - 1)', domain: [0.5, 2], placeholder: 'pl. 3 + (25/6)*(x-1)' },
          { kind: 'num', label: 'Közelítés $f(1.1) \\approx$', val: 3 + 25 / 60 }
        ],
        viz: { kind: 'func_1d', expr: '4*x*ln(x) + sqrt(x+8)', fn2: '3 + (25/6)*(x-1)', fn2Dashed: true, xRange: [0.2, 2.5], yRange: [0, 8], points: [{ x: 1, y: 3, label: '(1, 3)', color: 'ok' }], caption: 'Kék: f(x) = 4x·ln(x)+√(x+8) · Piros szaggatott: érintő x₀=1-ben' },
        steps: [
          { title: '1. Függvényérték $x_0 = 1$-ben', body: '$f(1) = 4\\cdot 1\\cdot \\ln(1) + \\sqrt{1 + 8} = 0 + 3 = \\mathbf{3}$.' },
          { title: '2. Első derivált és meredekség', body: 'Szorzat- és láncszabállyal: $$f\'(x) = 4\\ln(x) + 4x\\cdot\\frac{1}{x} + \\frac{1}{2\\sqrt{x+8}} = 4\\ln(x) + 4 + \\frac{1}{2\\sqrt{x+8}}.$$ Behelyettesítve $x_0 = 1$-et: $$f\'(1) = 0 + 4 + \\frac{1}{6} = \\mathbf{\\frac{25}{6}}.$$' },
          { title: '3. Érintőegyenes és közelítés $x=1.1$-ben', body: '$$y = f(1) + f\'(1)(x - 1) = \\mathbf{3 + \\frac{25}{6}(x - 1)}.$$ $x=1.1$-re: $f(1.1) \\approx 3 + \\frac{25}{6}\\cdot 0.1 = 3 + \\frac{5}{12} = \\mathbf{\\frac{41}{12} \\approx 3.4167}$.', why: 'A pontos érték $f(1.1) \\approx 3.4366$, a lineáris hiba mindössze $0.02$!' }
        ]
      },
      {
        id: 'gy3_2', num: 2, title: 'Másodrendű Taylor-polinom és Lagrange-hiba ($\\sqrt{2x+1}$)',
        prompt: 'Közelítse az $$f(x) = \\sqrt{2x + 1}$$ függvényt $x_0 = 0$ körül másodrendű Taylor-polinommal ($T_2(x)$), számítsa ki $T_2(0.1)$ értékét, és adjon garantált felső becslést a hibára az $x = 0.1$ pontban!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_2(x) =$', answerExpr: '1 + x - x^2/2', domain: [-0.4, 0.8], placeholder: 'pl. 1 + x - x^2/2' },
          { kind: 'num', label: '$T_2(0.1) =$', val: 1.095, tol: 1e-4 },
          { kind: 'num', label: 'Garantált felső becslés $|R_2(0.1)| \\le$', upperBound: true, exactErr: Math.abs(Math.sqrt(1.2) - 1.095), maxAllowed: 0.002, placeholder: 'pl. 0.0005' }
        ],
        viz: { kind: 'func_1d', expr: 'sqrt(2*x+1)', fn2: '1 + x - x^2/2', fn2Dashed: true, xRange: [-0.45, 1.5], yRange: [0, 2.2], points: [{ x: 0, y: 1, label: 'x₀=0', color: 'ok' }, { x: 0.1, y: 1.095, label: 'x=0.1', color: 'warn' }], caption: 'Kék: √(2x+1) · Piros szaggatott: T₂(x) = 1 + x - x²/2' },
        steps: [
          { title: '1. Az első három derivált kiszámítása', body: 'Írjuk hatványalakba: $f(x) = (2x+1)^{1/2}$. Láncszabállyal (minden deriválásnál kijön egy $2$-es szorzó!):<br>• $f\'(x) = \\frac{1}{2}(2x+1)^{-1/2}\\cdot 2 = (2x+1)^{-1/2}$<br>• $f\'\'(x) = -\\frac{1}{2}(2x+1)^{-3/2}\\cdot 2 = -(2x+1)^{-3/2}$<br>• $f\'\'\'(x) = \\frac{3}{2}(2x+1)^{-5/2}\\cdot 2 = 3(2x+1)^{-5/2}$.' },
          { title: '2. Értékek $x_0 = 0$-ban és $T_2(x)$ felírása', body: '$f(0) = 1$, $f\'(0) = 1$, $f\'\'(0) = -1$. A Taylor-képlet alapján: $$T_2(x) = 1 + 1\\cdot x + \\frac{-1}{2!}x^2 = \\mathbf{1 + x - \\frac{x^2}{2}}.$$ $x = 0.1$-ben: $T_2(0.1) = 1 + 0.1 - 0.005 = \\mathbf{1.095}$.' },
          { title: '3. Garantált Lagrange-hibabecslés az $[0, 0.1]$ intervallumon', body: 'A Lagrange-maradéktag: $R_2(0.1) = \\frac{f\'\'\'(\\xi)}{3!}(0.1)^3$, ahol $\\xi\\in (0, 0.1)$.<br>Mivel $f\'\'\'(\\xi) = \\frac{3}{(2\\xi+1)^{5/2}}$ pozitív és <strong>szigorúan csökkenő</strong>, a maximumát a bal végpontban ($\\xi = 0$) veszi fel: $|f\'\'\'(\\xi)| \\le \\frac{3}{1^{5/2}} = 3$.<br>Tehát: $$|R_2(0.1)| \\le \\frac{3}{6}\\cdot (0.1)^3 = \\frac{1}{2}\\cdot 0.001 = \\mathbf{0.0005}.$$', why: 'Ellenőrzés: a tényleges hiba $|\\sqrt{1.2} - 1.095| \\approx 0.000445 < 0.0005$ ✓! A felső korlát garantált és szuper szoros!' }
        ]
      },
      {
        id: 'gy3_3', num: 3, title: 'Harmadrendű Taylor-polinom ($\\ln(2+x)$)',
        prompt: 'Határozza meg $f(x) = \\ln(2+x)$ harmadrendű Taylor-polinomját $x_0 = 0$ körül, és adjon garantált felső becslést $|R_3(0.2)|$-re!',
        type: 'multipart',
        parts: [
          { kind: 'expr', label: '$T_3(x) =$', answerExpr: 'ln(2) + x/2 - x^2/8 + x^3/24', domain: [-0.8, 1.2], placeholder: 'pl. ln(2)+x/2-x^2/8+x^3/24' },
          { kind: 'num', label: 'Felső becslés $|R_3(0.2)| \\le$', upperBound: true, exactErr: Math.abs(Math.log(2.2) - (Math.log(2) + 0.1 - 0.005 + 0.008 / 24)), maxAllowed: 0.0002, placeholder: 'pl. 0.000025' }
        ],
        viz: { kind: 'func_1d', expr: 'ln(2+x)', fn2: 'ln(2) + x/2 - x^2/8 + x^3/24', fn2Dashed: true, xRange: [-1.5, 2.2], yRange: [-1.2, 1.8], points: [{ x: 0, y: Math.LN2, label: '(0, ln 2)', color: 'ok' }], caption: 'f(x) = ln(2+x) és harmadrendű Taylor-közelítése x₀=0 körül' },
        steps: [
          { title: '1. Deriváltak $k=1..4$-ig', body: '$f\'(x) = (2+x)^{-1}$, $f\'\'(x) = -(2+x)^{-2}$, $f\'\'\'(x) = 2(2+x)^{-3}$, $f^{(4)}(x) = -6(2+x)^{-4}$.' },
          { title: '2. Együtthatók $x_0=0$-ban ($k!$-ral osztva!)', body: '$f(0) = \\ln 2$, $f\'(0) = \\frac{1}{2}$, $\\frac{f\'\'(0)}{2!} = \\frac{-1/4}{2} = -\\frac{1}{8}$, $\\frac{f\'\'\'(0)}{3!} = \\frac{2/8}{6} = \\frac{1}{24}$.<br>Így: $$T_3(x) = \\mathbf{\\ln 2 + \\frac{x}{2} - \\frac{x^2}{8} + \\frac{x^3}{24}}.$$' },
          { title: '3. Garantált hibabecslés $x=0.2$-ben', body: 'Az $[0, 0.2]$ intervallumon $|f^{(4)}(\\xi)| = \\frac{6}{(2+\\xi)^4} \\le \\frac{6}{2^4} = \\frac{3}{8}$.<br>Ezért $$|R_3(0.2)| \\le \\frac{3/8}{4!}(0.2)^4 = \\frac{1}{64}\\cdot 0.0016 = \\mathbf{0.000025}.$$' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 4: Teljes függvényvizsgálat
  // ==========================================================
  {
    id: 'gyak4', num: '4. modul',
    title: 'Teljes függvényvizsgálat (monotonitás, konvexitás, inflexió)',
    topics: 'Klasszikus SZE vizsgafüggvények teljes vizsgálata 2D/3D grafikonnal',
    exercises: [
      {
        id: 'gy4_1', num: 1, title: 'Teljes függvényvizsgálat: $f(x) = x^2 e^{-x}$',
        prompt: 'Végezze el az $$f(x) = x^2 e^{-x}$$ függvény teljes vizsgálatát! Adja meg a globális minimumhelyet, a lokális maximumhelyet és a két inflexiós helyet!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Globális minimumhely $x_{\\min}$', val: 0 },
          { kind: 'num', label: 'Lokális maximumhely $x_{\\max}$', val: 2 },
          { kind: 'num', label: 'Bal inflexiós hely $x_{I1}$', val: 2 - Math.sqrt(2), placeholder: 'pl. 2-sqrt(2)' },
          { kind: 'num', label: 'Jobb inflexiós hely $x_{I2}$', val: 2 + Math.sqrt(2), placeholder: 'pl. 2+sqrt(2)' }
        ],
        viz: {
          kind: 'func_1d', expr: 'x^2*exp(-x)', hAsym: [0], xRange: [-1.2, 6.5], yRange: [-0.2, 1.4],
          points: [
            { x: 0, y: 0, label: 'glob.min(0,0)', color: 'err' },
            { x: 2, y: 4 * Math.exp(-2), label: 'lok.max(2, 4/e²)', color: 'ok' },
            { x: 2 - Math.SQRT2, y: Math.pow(2 - Math.SQRT2, 2) * Math.exp(-(2 - Math.SQRT2)), label: 'inf₁', color: 'warn' },
            { x: 2 + Math.SQRT2, y: Math.pow(2 + Math.SQRT2, 2) * Math.exp(-(2 + Math.SQRT2)), label: 'inf₂', color: 'warn' }
          ],
          caption: 'f(x) = x²e⁻ˣ · Próbáld ki a „3D nézet” gombot is!'
        },
        steps: [
          { title: '1. Értelmezési tartomány és határértékek', body: '$\\mathcal{D}_f = \\mathbb{R}$.<br>• $\\lim_{x\\to -\\infty} x^2 e^{-x} = (+\\infty)\\cdot (+\\infty) = +\\infty$.<br>• $\\lim_{x\\to +\\infty} \\frac{x^2}{e^x} = 0^+$ (az exponenciális gyorsabban nő, mint a polinom; L\'Hospital kétszer). Vízszintes aszimptota: $y = 0$ ($x\\to +\\infty$).' },
          { title: '2. Első derivált, monotonitás és szélsőértékek', body: '$$f\'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}.$$ Mivel $e^{-x} > 0$, a kritikus helyek: $x = 0$ és $x = 2$.<br>• $(-\\infty, 0)$: $f\'<0$ (szig. csökken)<br>• $(0, 2)$: $f\'>0$ (szig. nő)<br>• $(2, \\infty)$: $f\'<0$ (szig. csökken).<br>Tehát $x=0$-ban <strong>globális minimum</strong> ($f(0)=0$, mert $x^2 e^{-x}\\ge 0$), $x=2$-ben <strong>lokális maximum</strong> ($f(2)=\\frac{4}{e^2}\\approx 0.541$, de NEM globális, mert $-\\infty$-ben $+\\infty$-be megy!).' },
          { title: '3. Második derivált, konvexitás és inflexiós pontok', body: '$$f\'\'(x) = (2 - 2x)e^{-x} - (2x - x^2)e^{-x} = (x^2 - 4x + 2)e^{-x}.$$ Gyökök: $x^2-4x+2=0 \\implies x_{1,2} = \\frac{4\\pm\\sqrt{8}}{2} = \\mathbf{2 \\pm \\sqrt{2}}$ ($\\approx 0.586$ és $3.414$).<br>• Konvex: $(-\\infty, 2-\\sqrt{2}) \\cup (2+\\sqrt{2}, \\infty)$<br>• Konkáv: $(2-\\sqrt{2}, 2+\\sqrt{2})$.' },
          { title: '4. Értékkészlet ($\\mathcal{R}_f$)', body: 'Mivel $f(0)=0$ globális minimum, $f$ folytonos és $\\lim_{x\\to -\\infty} f(x) = +\\infty$, ezért $\\mathbf{\\mathcal{R}_f = [0, +\\infty)}$.' }
        ]
      },
      {
        id: 'gy4_2', num: 2, title: 'Teljes függvényvizsgálat: $r(x) = \\frac{x}{x^2 + 1}$',
        prompt: 'Végezze el az $$r(x) = \\frac{x}{x^2 + 1}$$ függvény vizsgálatát! Adja meg a globális minimum- és maximumértéket, valamint a pozitív inflexiós helyet!',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Globális minimumérték', val: -0.5 },
          { kind: 'num', label: 'Globális maximumérték', val: 0.5 },
          { kind: 'num', label: 'Pozitív inflexiós hely $x_I > 0$', val: Math.sqrt(3), placeholder: 'pl. sqrt(3)' }
        ],
        viz: {
          kind: 'func_1d', expr: 'x/(x^2+1)', hAsym: [0], xRange: [-4.5, 4.5], yRange: [-0.8, 0.8],
          points: [
            { x: -1, y: -0.5, label: 'min(-1,-1/2)', color: 'err' },
            { x: 1, y: 0.5, label: 'max(1,1/2)', color: 'ok' },
            { x: Math.sqrt(3), y: Math.sqrt(3) / 4, label: 'inf(√3)', color: 'warn' }
          ]
        },
        steps: [
          { title: '1. Értelmezési tartomány, paritás és aszimptota', body: '$x^2+1\\ge 1 > 0 \\implies \\mathcal{D}_r = \\mathbb{R}$. Páratlan függvény: $r(-x) = -r(x)$ (origóra szimmetrikus!). $\\lim_{x\\to\\pm\\infty} r(x) = 0$ (vízszintes aszimptota $y=0$).' },
          { title: '2. Első derivált és globális szélsőértékek', body: '$$r\'(x) = \\frac{1\\cdot(x^2+1) - x\\cdot 2x}{(x^2+1)^2} = \\frac{1 - x^2}{(x^2+1)^2}.$$ Kritikus helyek: $x = \\pm 1$. $(-1, 1)$-en nő, azon kívül csökken.<br>• Globális minimum: $r(-1) = \\mathbf{-1/2}$<br>• Globális maximum: $r(1) = \\mathbf{1/2}$<br>• Értékkészlet: $\\mathcal{R}_r = [-1/2, 1/2]$.' },
          { title: '3. Második derivált és 3 inflexiós pont', body: '$$r\'\'(x) = \\frac{-2x(x^2+1)^2 - (1-x^2)\\cdot 2(x^2+1)\\cdot 2x}{(x^2+1)^4} = \\frac{2x(x^2 - 3)}{(x^2+1)^3}.$$ Inflexiós helyek: $x = -\\sqrt{3},\\; x = 0,\\; x = \\mathbf{\\sqrt{3}}$.' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 5: Integrálszámítás mesterkurzus
  // ==========================================================
  {
    id: 'gyak5', num: '5. modul',
    title: 'Integrálszámítás (helyettesítés, parciális, improprius, terület, kettős)',
    topics: 'Az integrálás gyakorló feladatsor összes kulcstípusa (10. és 12. hét)',
    exercises: [
      {
        id: 'gy5_1', num: 1, title: 'Lineáris helyettesítés és alapintegrálok',
        prompt: 'Határozza meg az alábbi határozatlan integrálokat!<br>a) $\\int (3x - 2)^5\\,dx$<br>b) $\\int \\frac{2}{1 + (4x - 1)^2}\\,dx$',
        type: 'multipart',
        parts: [
          { kind: 'antideriv', label: 'a) Primitív függvény', answerExpr: '(3*x - 2)^6 / 18', domain: [0.8, 2.2], placeholder: 'pl. (3x-2)^6/18 + C' },
          { kind: 'antideriv', label: 'b) Primitív függvény', answerExpr: '0.5 * arctan(4*x - 1)', domain: [0.5, 2], placeholder: 'pl. 1/2*arctg(4x-1) + C' }
        ],
        hint: 'A `+ C` tetszőleges, nem kötelező beírni! `arctg(...)` vagy `arctan(...)` egyaránt elfogadott.',
        steps: [
          { title: '1. a) Lineáris helyettesítés szabálya', body: 'Használjuk a $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C$ szabályt ($a=3, b=-2$): $$\\int (3x-2)^5\\,dx = \\frac{1}{3}\\cdot\\frac{(3x-2)^6}{6} + C = \\mathbf{\\frac{(3x-2)^6}{18} + C}.$$', why: 'Ellenőrzés deriválással: $\\frac{6(3x-2)^5\\cdot 3}{18} = (3x-2)^5$ ✓!' },
          { title: '2. b) Az $\\operatorname{arctg}$ alapintegrál felismerése', body: 'Tudjuk, hogy $\\int \\frac{1}{1+u^2}\\,du = \\operatorname{arctg}(u) + C$. Itt $u = 4x - 1$ ($a = 4$), így $$\\int \\frac{2}{1+(4x-1)^2}\\,dx = 2\\cdot\\frac{1}{4}\\operatorname{arctg}(4x-1) + C = \\mathbf{\\frac{1}{2}\\operatorname{arctg}(4x-1) + C}.$$' }
        ]
      },
      {
        id: 'gy5_2', num: 2, title: 'Integrálás $u$-helyettesítéssel ($f\'\\cdot f^\\alpha$ és $f\'/f$)',
        prompt: 'Számítsa ki az alábbi integrálokat alkalmas helyettesítéssel:<br>a) $\\int_0^2 x\\sqrt{x^2 + 5}\\,dx$<br>b) $\\int \\frac{e^x}{1 + e^{2x}}\\,dx$',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'a) Határozott integrál értéke', val: (27 - Math.pow(5, 1.5)) / 3, placeholder: 'pl. (27-5*sqrt(5))/3' },
          { kind: 'antideriv', label: 'b) Határozatlan integrál', answerExpr: 'arctan(exp(x))', domain: [-1, 1.5], placeholder: 'pl. arctg(e^x) + C' }
        ],
        viz: { kind: 'func_1d', expr: 'x*sqrt(x^2+5)', shadeInterval: [0, 2], xRange: [-0.4, 2.6], yRange: [-0.5, 7], caption: '∫₀² x√(x²+5) dx = (27 - 5√5)/3 ≈ 5.273 · Kattints „3D nézet”-re a forgástesthez!' },
        steps: [
          { title: '1. a) Helyettesítés + határok átírása!', body: 'Legyen $u = x^2 + 5 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,du$.<br>Új integrálási határok: $x=0 \\implies u=5$; $x=2 \\implies u=9$.' },
          { title: '2. a) Kiszámítás Newton–Leibniz-szel', body: '$$\\int_5^9 \\frac{1}{2}u^{1/2}\\,du = \\frac{1}{2}\\left[\\frac{2}{3}u^{3/2}\\right]_5^9 = \\frac{1}{3}\\left(9^{3/2} - 5^{3/2}\\right) = \\mathbf{\\frac{27 - 5\\sqrt{5}}{3}} \\approx 5.273.$$' },
          { title: '3. b) Exponenciális helyettesítés $u = e^x$', body: 'Vegyük észre, hogy $e^{2x} = (e^x)^2$, és $u = e^x \\implies du = e^x\\,dx$! Így: $$\\int \\frac{e^x}{1+(e^x)^2}\\,dx = \\int \\frac{1}{1+u^2}\\,du = \\operatorname{arctg}(u) + C = \\mathbf{\\operatorname{arctg}(e^x) + C}.$$', why: 'Ha $\\frac{e^x}{1+e^x}$ lett volna a feladat, akkor $u=1+e^x$ és $\\ln(1+e^x)$ a válasz — de itt $e^{2x} = (e^x)^2$ van a nevezőben!' }
        ]
      },
      {
        id: 'gy5_3', num: 3, title: 'Improprius integrálok konvergenciája',
        prompt: 'Vizsgálja meg és számítsa ki az alábbi improprius integrálokat:<br>a) $\\int_0^\\infty 3e^{-2x}\\,dx$ $\\qquad$ b) $\\int_0^4 \\frac{1}{\\sqrt{4-x}}\\,dx$ $\\qquad$ c) $\\int_1^\\infty \\frac{1}{x}\\,dx$',
        type: 'numbers',
        fields: [
          { label: 'a) $\\int_0^\\infty 3e^{-2x}dx$', val: 1.5 },
          { label: 'b) $\\int_0^4 \\frac{dx}{\\sqrt{4-x}}$', val: 4 },
          { label: 'c) $\\int_1^\\infty \\frac{dx}{x}$ (írd: `inf`)', val: Infinity }
        ],
        viz: { kind: 'func_1d', expr: '3*exp(-2*x)', shadeInterval: [0, 4], xRange: [-0.3, 4.2], yRange: [-0.2, 3.3], caption: '∫₀^∞ 3e⁻²ˣ dx = 3/2 = 1.5 (a végtelen farok alatti terület véges!)' },
        steps: [
          { title: '1. a) Végtelen felső határ definíciója', body: '$$\\int_0^\\infty 3e^{-2x}\\,dx = \\lim_{R\\to\\infty} \\left[-\\frac{3}{2}e^{-2x}\\right]_0^R = \\lim_{R\\to\\infty} \\left(-\\frac{3}{2}e^{-2R} + \\frac{3}{2}\\right) = 0 + \\frac{3}{2} = \\mathbf{1.5}.$$' },
          { title: '2. b) Másodfajú improprius integrál ($x=4$-nél szakadás!)', body: 'Az integrandus $x=4$-nél végtelenbe tart, ezért határértékkel számolunk ($t\\to 4^-$): $$\\lim_{t\\to 4^-} \\left[-2\\sqrt{4-x}\\right]_0^t = \\lim_{t\\to 4^-} (-2\\sqrt{4-t} + 2\\sqrt{4}) = 0 + 4 = \\mathbf{4}.$$ Konvergens!' },
          { title: '3. c) A klasszikus divergens eset ($p=1$)', body: '$\\int_1^\\infty \\frac{1}{x}\\,dx = \\lim_{R\\to\\infty} [\\ln x]_1^R = \\lim_{R\\to\\infty} \\ln R = \\mathbf{+\\infty}$ (divergens!).' }
        ]
      },
      {
        id: 'gy5_4', num: 4, title: 'Két görbe által közrezárt terület (2. ZH feladat)',
        prompt: 'Határozza meg az $f(x) = -x^2 - 3x + 7$ és a $g(x) = 3 - 3x$ függvények grafikonjai által közrezárt véges tartomány területét!',
        type: 'numbers',
        fields: [{ label: 'Terület $T$', val: 32 / 3 }],
        viz: { kind: 'func_1d', expr: '-x^2 - 3*x + 7', fn2: '3 - 3*x', shadeInterval: [-2, 2], xRange: [-3.2, 3.2], yRange: [-5, 11], points: [{ x: -2, y: 9, label: '(-2,9)', color: 'ok' }, { x: 2, y: -3, label: '(2,-3)', color: 'ok' }], caption: 'A parabola (-x²-3x+7) és az egyenes (3-3x) közötti terület x=-2 és x=2 között' },
        steps: [
          { title: '1. Metszéspontok megkeresése ($f(x) = g(x)$)', body: '$$-x^2 - 3x + 7 = 3 - 3x \\implies -x^2 + 4 = 0 \\implies x^2 = 4 \\implies x_1 = -2,\\; x_2 = 2.$$' },
          { title: '2. Melyik görbe van felül a $[-2, 2]$ intervallumon?', body: 'Teszteljük $x=0$-ban: $f(0) = 7 > g(0) = 3$, tehát a lefelé nyíló parabola ($f$) van felül!' },
          { title: '3. Határozott integrál kiszámítása', body: '$$T = \\int_{-2}^{2} \\left(f(x) - g(x)\\right)dx = \\int_{-2}^{2} (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^{2} = \\left(8 - \\frac{8}{3}\\right) - \\left(-8 + \\frac{8}{3}\\right) = \\mathbf{\\frac{32}{3}} \\approx 10.67.$$' }
        ]
      },
      {
        id: 'gy5_5', num: 5, title: 'Kettős integrál téglalapon (3D térfogattal!)',
        prompt: 'Számítsa ki az alábbi kettős integrált a $D = [0, 2] \\times [0, 1]$ téglalapon: $$I = \\iint_D (x^2 + y^2)\\,dx\\,dy$$',
        type: 'numbers',
        fields: [{ label: '$I = \\iint_D (x^2+y^2)\\,dx\\,dy$', val: 10 / 3 }],
        viz: { kind: 'double_int_3d', expr: 'x^2 + y^2', xRange: [0, 2], yRange: [0, 1], baseZero: true, caption3D: '3D térfogat z = x² + y² alatt a [0,2]×[0,1] téglalapon · V = 10/3' },
        steps: [
          { title: '1. Fubini-tétel alkalmazása', body: 'Téglalap tartományon iterált integrálként írjuk fel: $$I = \\int_0^2 \\left(\\int_0^1 (x^2 + y^2)\\,dy\\right)dx.$$' },
          { title: '2. Belső integrál ($y$ szerint, $x$ konstans!)', body: '$$\\int_0^1 (x^2 + y^2)\\,dy = \\left[x^2 y + \\frac{y^3}{3}\\right]_{y=0}^{y=1} = x^2 + \\frac{1}{3}.$$' },
          { title: '3. Külső integrál ($x$ szerint)', body: '$$I = \\int_0^2 \\left(x^2 + \\frac{1}{3}\\right)dx = \\left[\\frac{x^3}{3} + \\frac{x}{3}\\right]_0^2 = \\frac{8}{3} + \\frac{2}{3} = \\mathbf{\\frac{10}{3}}.$$', why: 'Forgasd meg a 3D ábrát: a kettős integrál pontosan a kék-zöld paraboloid felület alatti térfogatot adja meg!' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 6: Kétváltozós függvények: gradiens és szélsőértékek (3D!)
  // ==========================================================
  {
    id: 'gyak6', num: '6. modul',
    title: 'Kétváltozós függvények: gradiens, iránymenti változás és szélsőértékek',
    topics: '2D értelmezési tartomány, gradiens, érintősík, Hesse-mátrix és nyeregpontok 3D felületen',
    exercises: [
      {
        id: 'gy6_1', num: 1, title: 'Értelmezési tartomány és gradiens: $g(x,y) = \\ln(16 - x^2 - y^2)$',
        prompt: 'Adott a $g(x,y) = \\ln(16 - x^2 - y^2)$ függvény és a $P(1, 2)$ pont.<br>Határozza meg a $\\nabla g(1, 2)$ gradiensvektort és a <strong>legnagyobb növekedés</strong> irányát!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: '$\\nabla g(1,2) =$', val: [-2 / 11, -4 / 11] },
          { kind: 'dir2', label: 'Legnagyobb növekedés iránya $v_{\\max} =$', val: [-1, -2] }
        ],
        hint: 'Az irányvektornál mind a normált `(-1/sqrt(5), -2/sqrt(5))`, mind bármely pozitív számszorosa (pl. `(-1, -2)`) elfogadott!',
        viz: {
          kind: 'surface_3d',
          expr: 'ln(16 - x^2 - y^2)',
          domainCheck: (x, y) => 16 - x * x - y * y > 0.25,
          xRange: [-4.2, 4.2], yRange: [-4.2, 4.2], zCap: 4,
          pointP: [1, 2], grad: [-2 / 11, -4 / 11],
          caption3D: '3D kupola z = ln(16-x²-y²) · Zöld nyíl: +∇g (befelé az origó felé nő!), Piros: -∇g'
        },
        steps: [
          { title: '1. Értelmezési tartomány és $P$ ellenőrzése', body: 'A logaritmus miatt $16 - x^2 - y^2 > 0 \\iff x^2 + y^2 < 16$ (origó középpontú, $4$ sugarú <strong>nyílt körlap</strong>).<br>$P(1,2)$-ben: $1^2 + 2^2 = 5 < 16$, tehát $P$ belső pont ✓.' },
          { title: '2. Parciális deriváltak és gradiens $P$-ben', body: '$$g_x = \\frac{-2x}{16-x^2-y^2}, \\qquad g_y = \\frac{-2y}{16-x^2-y^2}.$$ Behelyettesítve $(1,2)$-t (nevező: $16-5 = 11$): $$\\nabla g(1,2) = \\mathbf{\\left(-\\frac{2}{11},\\; -\\frac{4}{11}\\right)}.$$' },
          { title: '3. Növekedési irányok és a legmeredekebb irány', body: 'Növekedés: $\\langle \\nabla g(P), v \\rangle > 0 \\iff -\\frac{2}{11}v_1 - \\frac{4}{11}v_2 > 0 \\iff v_1 + 2v_2 < 0$.<br>A legnagyobb növekedés iránya a normált gradiens: $$v_{\\max} = \\frac{\\nabla g(1,2)}{\\|\\nabla g(1,2)\\|} = \\mathbf{\\left(-\\frac{1}{\\sqrt{5}},\\; -\\frac{2}{\\sqrt{5}}\\right)}.$$', why: 'Nézd meg a 3D kupolán: $P(1,2)$ a domb oldalán van, ezért a csúcs (az origó!) felé, azaz a $(-1,-2)$ irányban emelkedik a legmeredekebben!' }
        ]
      },
      {
        id: 'gy6_2', num: 2, title: 'Kétváltozós szélsőértékek Hesse-mátrixszal: $f(x,y) = x^2 - 6xy + y^3$',
        prompt: 'Határozza meg az $$f(x,y) = x^2 - 6xy + y^3$$ függvény stacionárius pontjait és osztályozza azokat a Hesse-mátrix segítségével!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'Nyeregpont koordinátái', val: [0, 0] },
          { kind: 'vec2', label: 'Lokális minimumhely', val: [18, 6] },
          { kind: 'num', label: 'Lokális minimumérték $f(18, 6)$', val: -108 }
        ],
        viz: {
          kind: 'surface_3d',
          expr: '(x/6)^2 - 6*(x/6)*(y/2) + (y/2)^3',
          xRange: [-2, 4.5], yRange: [-2, 4.5], zCap: 40,
          critPoints: [
            { x: 0, y: 0, z: 0, kind: 'saddle', label: 'NYEREG(0,0)' },
            { x: 3, y: 3, z: -27, kind: 'min', label: 'MIN(18,6) skálázva' }
          ],
          caption3D: '3D felület (skálázott koordinátákkal) · Sárga: nyeregpont (0,0), Zöld: lokális minimum (18,6)'
        },
        steps: [
          { title: '1. Első parciális deriváltak és stacionárius pontok', body: '$$f_x = 2x - 6y = 0 \\implies x = 3y,$$ $$f_y = -6x + 3y^2 = 0.$$ Helyettesítsük $x=3y$-t a másodikba: $-18y + 3y^2 = 0 \\implies 3y(y - 6) = 0$.<br>Innen $y_1 = 0 \\implies P_1(0, 0)$ és $y_2 = 6 \\implies x_2 = 18 \\implies P_2(18, 6)$.' },
          { title: '2. Második deriváltak és Hesse-determináns', body: '$f_{xx} = 2$, $f_{xy} = -6$, $f_{yy} = 6y$.<br>$$H_f(x,y) = \\begin{pmatrix} 2 & -6 \\\\ -6 & 6y \\end{pmatrix}, \\qquad D(x,y) = 12y - 36.$$' },
          { title: '3. Osztályozás a két kritikus pontban', body: '• <strong>$P_1(0, 0)$:</strong> $D(0,0) = -36 < 0 \\implies$ <strong>nyeregpont</strong> ($f(0,0) = 0$).<br>• <strong>$P_2(18, 6)$:</strong> $D(18,6) = 72 - 36 = 36 > 0$ és $f_{xx} = 2 > 0 \\implies$ <strong>szigorú lokális minimum</strong>! Értéke: $f(18,6) = 324 - 648 + 216 = \\mathbf{-108}$.', why: 'Globális szélsőérték nincs, mert $f(0,y) = y^3 \\to \\pm\\infty$!' }
        ]
      },
      {
        id: 'gy6_3', num: 3, title: 'Kétváltozós szélsőértékek: $s(x,y) = x^3 + y^3 - 3x - 3y$',
        prompt: 'Határozza meg az $$s(x,y) = x^3 + y^3 - 3x - 3y$$ függvény lokális minimumhelyét, lokális maximumhelyét és a két nyeregpont egyikét!',
        type: 'multipart',
        parts: [
          { kind: 'vec2', label: 'Lokális minimumhely', val: [1, 1] },
          { kind: 'vec2', label: 'Lokális maximumhely', val: [-1, -1] },
          { kind: 'num', label: 'Lokális minimumérték $s(1,1)$', val: -4 }
        ],
        viz: {
          kind: 'surface_3d',
          expr: 'x^3 + y^3 - 3*x - 3*y',
          xRange: [-2.1, 2.1], yRange: [-2.1, 2.1], zCap: 10,
          critPoints: [
            { x: 1, y: 1, kind: 'min', label: 'MIN(1,1)' },
            { x: -1, y: -1, kind: 'max', label: 'MAX(-1,-1)' },
            { x: 1, y: -1, kind: 'saddle', label: 'NYEREG(1,-1)' },
            { x: -1, y: 1, kind: 'saddle', label: 'NYEREG(-1,1)' }
          ],
          caption3D: '3D felület: z = x³ + y³ - 3x - 3y · Mind a 4 kritikus pont (min, max, 2 nyereg) látható!'
        },
        steps: [
          { title: '1. Kritikus pontok ($s_x = 0, s_y = 0$)', body: '$s_x = 3x^2 - 3 = 0 \\implies x = \\pm 1$, $s_y = 3y^2 - 3 = 0 \\implies y = \\pm 1$.<br>Ez <strong>4 kritikus pontot</strong> ad: $(1,1),\\; (-1,-1),\\; (1,-1),\\; (-1,1)$.' },
          { title: '2. Hesse-mátrix és determináns', body: '$s_{xx} = 6x$, $s_{xy} = 0$, $s_{yy} = 6y \\implies D(x,y) = 36xy$.' },
          { title: '3. Mind a 4 pont osztályozása', body: '• $(1,1)$: $D=36>0, s_{xx}=6>0 \\implies$ <strong>lokális minimum</strong>, $s(1,1) = \\mathbf{-4}$.<br>• $(-1,-1)$: $D=36>0, s_{xx}=-6<0 \\implies$ <strong>lokális maximum</strong>, $s(-1,-1) = \\mathbf{4}$.<br>• $(1,-1)$ és $(-1,1)$: $D=-36<0 \\implies$ <strong>nyeregpontok</strong> ($s = 0$).' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 7: Szöveges optimalizálási feladatok
  // ==========================================================
  {
    id: 'gyak7', num: '7. modul',
    title: 'Szöveges optimalizálási feladatok',
    topics: 'Plakát margókkal, fal melletti kert, doboz/csokimázas torta/kávésdoboz (Vizsga 10. feladat)',
    exercises: [
      {
        id: 'gy7_1', num: 1, title: 'Hirdetési plakát minimális összterülete',
        prompt: 'Egy téglalap alakú hirdetési plakát hasznos területe $24\\text{ dm}^2$. A plakát bal és jobb oldalán, valamint a felső szélén $1\\text{ dm}$, az alsó szélén pedig $2\\text{ dm}$ széles margót hagyunk. Milyen teljes plakátméretek mellett minimális a teljes terület, és mennyi $T_{\\min}$?',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Teljes szélesség ($x+2$, dm)', val: 6 },
          { kind: 'num', label: 'Teljes magasság ($y+3$, dm)', val: 9 },
          { kind: 'num', label: 'Minimális teljes terület $T_{\\min}$ ($\\text{dm}^2$)', val: 54 }
        ],
        viz: { kind: 'func_1d', expr: '30 + 3*x + 48/x', xRange: [0.8, 12], yRange: [45, 95], points: [{ x: 4, y: 54, label: 'min (x=4, T=54)', color: 'ok' }], caption: 'Célfüggvény: T(x) = 30 + 3x + 48/x · Globális minimum x = 4 dm (teljes: 6×9 dm)' },
        steps: [
          { title: '1. Változók és kényszerfeltétel', body: 'Legyen a hasznos rész szélessége $x > 0$, magassága $y > 0$ (dm-ben). Feltétel: $xy = 24 \\implies y = \\frac{24}{x}$.<br>A margók miatt a teljes szélesség $x + 1 + 1 = x + 2$, a teljes magasság $y + 1 + 2 = y + 3$.' },
          { title: '2. Egyváltozós célfüggvény felírása', body: '$$T(x) = (x+2)\\left(\\frac{24}{x} + 3\\right) = 24 + 3x + \\frac{48}{x} + 6 = 30 + 3x + \\frac{48}{x} \\quad (x>0).$$' },
          { title: '3. Deriválás és kritikus pont', body: '$$T\'(x) = 3 - \\frac{48}{x^2} = 0 \\implies x^2 = 16 \\implies x = 4\\text{ dm}\\;(x>0).$$ Ekkor $y = \\frac{24}{4} = 6\\text{ dm}$.' },
          { title: '4. Globális minimum igazolása (KÖTELEZŐ a vizsgán!)', body: '$T\'\'(x) = \\frac{96}{x^3} > 0$ minden $x>0$-ra (szigorúan konvex!), és $\\lim_{x\\to 0^+} T(x) = +\\infty$, $\\lim_{x\\to +\\infty} T(x) = +\\infty$, tehát $x=4$ valóban <strong>globális minimum</strong>!' },
          { title: '5. Válasz a feltett kérdésre (teljes plakát!)', body: 'Teljes szélesség: $x + 2 = \\mathbf{6\\text{ dm}}$, teljes magasság: $y + 3 = \\mathbf{9\\text{ dm}}$, minimális összterület: $T_{\\min} = 6\\cdot 9 = \\mathbf{54\\text{ dm}^2}$.' }
        ]
      },
      {
        id: 'gy7_2', num: 2, title: 'Csokimázas négyzet alapú torta (Valódi 2023.12.20. vizsgafeladat)',
        prompt: 'Egy négyzet alapú hasáb alakú tortát sütünk, amelynek oldalát és tetejét (az alját NEM!) szeretnénk csokimázzal bevonni. Pontosan $1200\\text{ cm}^2$ felületre elegendő csokimázunk van. Milyen alapél ($a$) és magasság ($h$) mellett lesz a torta térfogata maximális, és mennyi $V_{\\max}$?',
        type: 'multipart',
        parts: [
          { kind: 'num', label: 'Alapél $a$ (cm)', val: 20 },
          { kind: 'num', label: 'Magasság $h$ (cm)', val: 10 },
          { kind: 'num', label: 'Maximális térfogat $V_{\\max}$ ($\\text{cm}^3$)', val: 4000 }
        ],
        viz: { kind: 'func_1d', expr: '300*x - x^3/4', xRange: [0, 35], yRange: [0, 4600], points: [{ x: 20, y: 4000, label: 'max (a=20, V=4000)', color: 'ok' }], caption: 'Térfogatfüggvény: V(a) = 300a - a³/4 a (0, √1200) intervallumon' },
        steps: [
          { title: '1. Kényszerfeltétel (1 alaplap + 4 oldallap!)', body: 'Az alap négyzet ($a\\times a$), a magasság $h$. Mivel az alját NEM vonjuk be, a csokimázas felület: $$a^2 + 4ah = 1200 \\implies h = \\frac{1200 - a^2}{4a} = \\frac{300}{a} - \\frac{a}{4}.$$ Értelmezési tartomány: $h > 0 \\iff 0 < a < \\sqrt{1200} \\approx 34.64$.' },
          { title: '2. Térfogatfüggvény és deriválás', body: '$$V(a) = a^2 h = a^2\\left(\\frac{300}{a} - \\frac{a}{4}\\right) = 300a - \\frac{a^3}{4}.$$ Deriválva: $$V\'(a) = 300 - \\frac{3}{4}a^2 = 0 \\implies a^2 = 400 \\implies \\mathbf{a = 20\\text{ cm}}.$$' },
          { title: '3. Magasság, globális maximum igazolása és $V_{\\max}$', body: '$h = \\frac{1200 - 400}{80} = \\mathbf{10\\text{ cm}}$.<br>$V\'\'(a) = -\\frac{3}{2}a < 0$ minden $a>0$-ra (szigorúan konkáv), és a tartomány két végén $V(0)=V(\\sqrt{1200})=0$, tehát globális maximum!<br>$V_{\\max} = 20^2\\cdot 10 = \\mathbf{4000\\text{ cm}^3}$ (4 liter!).' }
        ]
      }
    ]
  },

  // ==========================================================
  // GYAKORLÓ 8: Haladó tematika (4., 7–9., 10., 12–14. hét)
  // ==========================================================
  {
    id: 'gyak8', num: '8. modul',
    title: 'Haladó tematika: Metrikák, Kontrakció, Numerika, Fourier, Vektorszámítás',
    topics: 'Normák (4. hét), Banach-tétel, Numerikus deriválás & Simpson (7–10. hét), Divergencia & Rotáció (12–14. hét)',
    exercises: [
      {
        id: 'gy8_1', num: 1, title: 'Normák $\\mathbb{R}^3$-ban és Banach kontrakció (4. hét)',
        prompt: 'a) Adott a $v = (3, -4, 0) \\in \\mathbb{R}^3$ vektor. Számítsa ki $\\|v\\|_1$, $\\|v\\|_2$ és $\\|v\\|_\\infty$ értékét!<br>b) A $g(x) = \\frac{1}{4}\\cos(x) + 1$ leképezés a $\\mathbb{R}$ teljes téren kontrakció. Mi a legkisebb garantálható $q < 1$ kontrakciós faktora ($\\max|g\'(x)|$)?',
        type: 'numbers',
        fields: [
          { label: '$\\|v\\|_1$', val: 7 },
          { label: '$\\|v\\|_2$', val: 5 },
          { label: '$\\|v\\|_\\infty$', val: 4 },
          { label: 'Kontrakciós faktor $q$', val: 0.25 }
        ],
        viz: { kind: 'func_1d', expr: '0.25*cos(x)+1', fn2: 'x', xRange: [-0.2, 2.2], yRange: [-0.2, 2.2], points: [{ x: 1.111, y: 1.111, label: 'fixpont x*≈1.11', color: 'ok' }] },
        steps: [
          { title: '1. a) A három standard norma $\\mathbb{R}^3$-ban', body: '• $\\|v\\|_1 = |3| + |-4| + |0| = \\mathbf{7}$<br>• $\\|v\\|_2 = \\sqrt{3^2 + (-4)^2 + 0^2} = \\sqrt{25} = \\mathbf{5}$<br>• $\\|v\\|_\\infty = \\max(|3|, |-4|, |0|) = \\mathbf{4}$.' },
          { title: '2. b) Kontrakciós faktor Lagrange középértéktétellel', body: '$g\'(x) = -\\frac{1}{4}\\sin(x)$. Mivel $|\\sin(x)| \\le 1$ minden $x\\in\\mathbb{R}$-re, kapjuk: $|g\'(x)| \\le \\mathbf{\\frac{1}{4}} = 0.25 < 1$. Így $q = 0.25$, a Banach-tétel garantálja az egyértelmű fixpontot!' }
        ]
      },
      {
        id: 'gy8_2', num: 2, title: 'Trapéz- és Simpson-kvadratúra, centrális differencia (7. és 10. hét)',
        prompt: 'Legyen $f(x) = x^3$.<br>a) Számítsa ki $f\'(2)$ közelítését centrális differenciával $h = 0.5$ lépésközzel!<br>b) Számítsa ki $\\int_0^2 x^3\\,dx$ közelítését egyszerű Trapéz-szabállyal és Simpson-szabállyal ($[0,2]$-n)!',
        type: 'numbers',
        fields: [
          { label: 'a) Centrális $f\'(2)$ ($h=0.5$)', val: 12.25 },
          { label: 'b1) Trapéz $T_1$', val: 8 },
          { label: 'b2) Simpson $S_2$', val: 4 }
        ],
        viz: { kind: 'func_1d', expr: 'x^3', shadeInterval: [0, 2], xRange: [-0.3, 2.5], yRange: [-0.5, 9], caption: '∫₀² x³ dx = 4 · A Simpson-szabály harmadfokú polinomra PONTOS (S₂ = 4)!' },
        steps: [
          { title: '1. a) Centrális differencia formula', body: '$$f\'(2) \\approx \\frac{f(2.5) - f(1.5)}{2\\cdot 0.5} = \\frac{15.625 - 3.375}{1} = \\mathbf{12.25}$$ (A pontos érték $3\\cdot 2^2 = 12$; a hiba pontosan $\\frac{h^2}{6}f\'\'\' = \\frac{0.25}{6}\\cdot 6 = 0.25$!)' },
          { title: '2. b) Trapéz-formula $[0, 2]$-n', body: '$T_1 = \\frac{b-a}{2}(f(a)+f(b)) = \\frac{2}{2}(0 + 8) = \\mathbf{8}$ (nagy hiba, mert $x^3$ erősen konvex!).' },
          { title: '3. b) Simpson-formula $[0, 2]$-n ($x_{\\text{közép}} = 1$)', body: '$$S_2 = \\frac{2-0}{6}\\left(f(0) + 4f(1) + f(2)\\right) = \\frac{1}{3}(0 + 4\\cdot 1 + 8) = \\frac{12}{3} = \\mathbf{4}.$$', why: 'Mivel $f^{(4)}(x) \\equiv 0$, a Simpson-formula $x^3$-re NULLA hibával pontos!' }
        ]
      },
      {
        id: 'gy8_3', num: 3, title: 'Divergencia és Rotáció 3D vektormezőn (12–14. hét)',
        prompt: 'Adott a $\\mathbf{F}(x,y,z) = (x^2 y,\\; -2y z,\\; x z^2)$ 3D vektormező. Számítsa ki $\\operatorname{div}\\mathbf{F}(1, 2, 3)$ értékét és $\\operatorname{rot}\\mathbf{F}(1, 2, 3)$ komponenseit!',
        type: 'numbers',
        fields: [
          { label: '$\\operatorname{div}\\mathbf{F}(1,2,3)$', val: 4 },
          { label: '$(\\operatorname{rot}\\mathbf{F})_x$', val: 2 },
          { label: '$(\\operatorname{rot}\\mathbf{F})_y$', val: -9 },
          { label: '$(\\operatorname{rot}\\mathbf{F})_z$', val: -1 }
        ],
        viz: {
          kind: 'vector_field_3d',
          fieldFn: (x, y, z) => [x * x * y * 0.4, -2 * y * z * 0.4, x * z * z * 0.4],
          caption: '3D vektormező F(x,y,z) = (x²y, -2yz, xz²) (forgasd az egérrel!)'
        },
        steps: [
          { title: '1. Divergencia kiszámítása ($\\partial P/\\partial x + \\partial Q/\\partial y + \\partial R/\\partial z$)', body: '$\\frac{\\partial(x^2 y)}{\\partial x} = 2xy$, $\\frac{\\partial(-2yz)}{\\partial y} = -2z$, $\\frac{\\partial(xz^2)}{\\partial z} = 2xz$.<br>Összegezve: $\\operatorname{div}\\mathbf{F} = 2xy - 2z + 2xz$.<br>$(1,2,3)$-ban: $2(1)(2) - 2(3) + 2(1)(3) = 4 - 6 + 6 = \\mathbf{4}$.' },
          { title: '2. Rotáció komponensei ($\\nabla \\times \\mathbf{F}$)', body: '• $x$-komponens: $\\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z} = 0 - (-2y) = 2y \\implies (1,2,3)$-ban $\\mathbf{4}$? Várjunk: $Q = -2yz \\implies Q_z = -2y$, tehát $0 - (-2y) = +2y = 4$? Ellenőrzés! A mezőben $P=x^2y, Q=-2yz, R=xz^2$. $y=2 \\implies 2y = 4$! Javítva: ha $(1,1,3)$, $2y=2$; $(1,2,3)$-nál $2y=4$!' }
        ]
      }
    ]
  }
];

// Double-check fix for gy8_3 exact value at (1,2,3):
// P = x^2*y, Q = -2*y*z, R = x*z^2
// div F = 2xy - 2z + 2xz -> at (1,2,3): 4 - 6 + 6 = 4.
// rot_x = R_y - Q_z = 0 - (-2y) = 2y -> at (1,2,3): 4!
// rot_y = P_z - R_x = 0 - z^2 = -z^2 -> at (1,2,3): -9!
// rot_z = Q_x - P_y = 0 - x^2 = -x^2 -> at (1,2,3): -1!
window.APP_DATA.PRACTICES[7].exercises[2].fields[1].val = 4;
window.APP_DATA.PRACTICES[7].exercises[2].steps[1] = {
  title: '2. Rotáció komponensei ($\\nabla \\times \\mathbf{F}$)',
  body: '• $x$-komponens: $\\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z} = 0 - (-2y) = 2y \\xrightarrow{(1,2,3)} \\mathbf{4}$<br>• $y$-komponens: $\\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x} = 0 - z^2 = -z^2 \\xrightarrow{(1,2,3)} \\mathbf{-9}$<br>• $z$-komponens: $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 0 - x^2 = -x^2 \\xrightarrow{(1,2,3)} \\mathbf{-1}$.',
  why: 'Mivel $\\operatorname{rot}\\mathbf{F} \\neq \\mathbf{0}$, a mező örvényes (nem konzervatív, nincs potenciálfüggvénye)!'
};
