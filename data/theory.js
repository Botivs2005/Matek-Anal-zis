// ============================================================
// THEORY MONOGRAPH (1–14. HÉT TELJES SZE GKNB_MSTM062 TEMATIKA)
// + HIVATALOS SZE SEGÉDLET (KÉPLETGYŰJTEMÉNY)
// ============================================================

window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.FORMULA_SHEET_HTML = `
  <div class="theory-block" style="margin:0;">
    <h3>1. Hatványozás, gyökvonás, logaritmus azonosságai</h3>
    <p style="margin:6px 0;">
      $a^m a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}, \\quad (ab)^n = a^n b^n, \\quad a^{-n} = \\frac{1}{a^n}, \\quad a^0 = 1\\;(a\\neq 0)$
    </p>
    <p style="margin:6px 0;">
      $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}, \\quad \\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}, \\quad \\log_a(bc) = \\log_a b + \\log_a c, \\quad \\log_a\\left(\\frac{b}{c}\\right) = \\log_a b - \\log_a c, \\quad \\log_a(b^n) = n\\log_a b$
    </p>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
    <div class="theory-block" style="margin:0;">
      <h3>2. Elemi függvények deriváltjai</h3>
      <table class="formula-table">
        <thead><tr><th>$f(x)$</th><th>$f'(x)$</th></tr></thead>
        <tbody>
          <tr><td>$x^{\\alpha}$</td><td>$\\alpha x^{\\alpha-1}$</td></tr>
          <tr><td>$a^x$</td><td>$a^x \\ln a$</td></tr>
          <tr><td>$e^x$</td><td>$e^x$</td></tr>
          <tr><td>$\\ln x$</td><td>$\\frac{1}{x}$</td></tr>
          <tr><td>$\\log_a x$</td><td>$\\frac{1}{x\\ln a}$</td></tr>
          <tr><td>$\\sin x$</td><td>$\\cos x$</td></tr>
          <tr><td>$\\cos x$</td><td>$-\\sin x$</td></tr>
          <tr><td>$\\operatorname{tg} x$</td><td>$\\frac{1}{\\cos^2 x}$</td></tr>
          <tr><td>$\\arcsin x$</td><td>$\\frac{1}{\\sqrt{1-x^2}}$</td></tr>
          <tr><td>$\\arccos x$</td><td>$-\\frac{1}{\\sqrt{1-x^2}}$</td></tr>
          <tr><td>$\\operatorname{arctg} x$</td><td>$\\frac{1}{1+x^2}$</td></tr>
        </tbody>
      </table>
    </div>

    <div class="theory-block" style="margin:0;">
      <h3>3. Alapintegrálok</h3>
      <table class="formula-table">
        <thead><tr><th>$f(x)$</th><th>$\\int f(x)\\,dx$</th></tr></thead>
        <tbody>
          <tr><td>$x^{\\alpha}\\;(\\alpha\\neq -1)$</td><td>$\\frac{x^{\\alpha+1}}{\\alpha+1} + C$</td></tr>
          <tr><td>$\\frac{1}{x}$</td><td>$\\ln|x| + C$</td></tr>
          <tr><td>$e^x$</td><td>$e^x + C$</td></tr>
          <tr><td>$a^x\\;(a>0, a\\neq 1)$</td><td>$\\frac{a^x}{\\ln a} + C$</td></tr>
          <tr><td>$\\sin x$</td><td>$-\\cos x + C$</td></tr>
          <tr><td>$\\cos x$</td><td>$\\sin x + C$</td></tr>
          <tr><td>$\\frac{1}{\\cos^2 x}$</td><td>$\\operatorname{tg} x + C$</td></tr>
          <tr><td>$\\frac{1}{1+x^2}$</td><td>$\\operatorname{arctg} x + C$</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="theory-block" style="margin:0;">
    <h3>4. Deriválási és integrálási szabályok</h3>
    <ul>
      <li><strong>Linearitás:</strong> $(c_1 f + c_2 g)' = c_1 f' + c_2 g'$, $\\quad \\int (c_1 f + c_2 g) = c_1\\int f + c_2\\int g$</li>
      <li><strong>Szorzat és hányados:</strong> $(fg)' = f'g + fg'$, $\\quad \\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$</li>
      <li><strong>Láncszabály:</strong> $(f(g(x)))' = f'(g(x))\\cdot g'(x)$</li>
      <li><strong>Lineáris helyettesítés:</strong> $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C\\;(F'=f, a\\neq 0)$</li>
      <li><strong>Parciális integrálás:</strong> $\\int u'\\cdot v = u\\cdot v - \\int u\\cdot v'$, $\\quad \\int_a^b u'v = [uv]_a^b - \\int_a^b uv'$</li>
      <li><strong>Speciális helyettesítések:</strong> $\\int \\frac{f'}{f} = \\ln|f| + C$, $\\quad \\int f'\\cdot f^{\\alpha} = \\frac{f^{\\alpha+1}}{\\alpha+1} + C\\;(\\alpha\\neq -1)$</li>
      <li><strong>Newton–Leibniz-formula:</strong> $\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$</li>
    </ul>
  </div>

  <div class="theory-block" style="margin:0;">
    <h3>5. Taylor-formula, Lagrange-hibatag és Hesse-kritérium</h3>
    <p style="margin:6px 0;">
      $$f(x) = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\dots + \\frac{f^{(n)}(a)}{n!}(x-a)^n + \\underbrace{\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}}_{R_n(x)\\text{ (Lagrange-hibatag)}}$$
    </p>
    <p style="margin:6px 0;">
      <strong>Kétváltozós szélsőérték ($f_x=0, f_y=0$):</strong> $D = f_{xx}f_{yy} - f_{xy}^2$. Ha $D>0, f_{xx}>0 \\implies$ lok. min; $D>0, f_{xx}<0 \\implies$ lok. max; $D<0 \\implies$ nyeregpont.
    </p>
  </div>
`;

window.APP_DATA.THEORY = [
  {
    id: 'th1', num: '1', weeks: '1. hét',
    title: 'Halmazok, axiómák, valós számok és számítógépes ábrázolás',
    source: 'GKNB_MSTM062 · 1. hét · Gáspár Cs. & Stoyan G.',
    summary: 'Halmazelmélet, logikai kvantorok (∀, ∃), a valós számtest axiómarendszere, szuprémum-axióma és IEEE-754 lebegőpontos számábrázolás.',
    demo: {
      title: 'Interaktív szemléltetés — Konvergencia kvantorokkal és ε-sávval',
      spec: {
        kind: 'sequence',
        fn: n => (4 * n - 3) / (2 * n + 5),
        limit: 2,
        epsBand: 0.22,
        nStart: 1, nEnd: 30,
        caption: '∀ε>0 ∃N ∀n≥N: |aₙ - A| < ε — A zöld sávba való belépés vizuális jelentése'
      }
    },
    cards: [
      {
        heading: 'Halmaz, logika, kvantorok (Vizsga 1. elméleti kérdés alapja!)',
        items: [
          '<strong>Kvantorok olvasása:</strong> $\\forall$ („minden …-re”), $\\exists$ („létezik olyan …, hogy”). A kvantorok <strong>sorrendje döntő!</strong>',
          '<strong>Klasszikus vizsgacsapda — sorozat jellemzése kvantorokkal:</strong><br>• $\\exists A\\,\\forall \\varepsilon>0\\,\\exists N\\,\\forall n\\ge N: |a_n-A|<\\varepsilon \\iff$ a sorozat <strong>konvergens</strong>.<br>• $\\exists A\\,\\forall \\varepsilon>0\\,\\forall N\\,\\forall n\\ge N: |a_n-A|<\\varepsilon \\iff$ minden $n$-re $a_n = A$, azaz <strong>konstans sorozat</strong>!<br>• $\\exists A\\,\\exists \\varepsilon>0\\,\\forall N\\,\\forall n\\ge N: |a_n-A|<\\varepsilon \\iff$ <strong>korlátos sorozat</strong>!<br>• $\\exists \\varepsilon>0\\,\\forall A\\,\\exists N\\,\\forall n\\ge N: |a_n-A|<\\varepsilon \\iff$ <strong>ilyen sorozat NEM létezik</strong> (nem lehet egyszerre minden $A$-hoz $\\varepsilon$-közel!).',
          '<strong>Bizonyítási típusok:</strong> direkt bizonyítás ($P\\implies Q$), indirekt bizonyítás ($\\neg Q\\implies \\neg P$ vagy ellentmondás), teljes indukció ($n=1$ bázis + $n\\to n+1$ lépés).'
        ]
      },
      {
        heading: 'A valós számok ($\\mathbb{R}$) axiómarendszere',
        items: [
          '<strong>Testaxiómák:</strong> összeadásra és szorzásra nézve kommutatív csoport (0 kivételével), disztributivitás.',
          '<strong>Rendezési axiómák:</strong> teljes rendezés ($a<b, a=b, a>b$), összeadás- és pozitív szorzás-invariancia.',
          '<strong>Teljességi (Cantor / szuprémum) axióma:</strong> Minden nemüres, felülről korlátos $H\\subset\\mathbb{R}$ halmaznak létezik legkisebb felső korlátja, $\\sup H \\in \\mathbb{R}$. Ez választja el $\\mathbb{R}$-et $\\mathbb{Q}$-tól (pl. $\\sqrt{2}\\notin\\mathbb{Q}$).',
          '<strong>Arkhimédészi tulajdonság:</strong> Minden $x\\in\\mathbb{R}$-hez létezik $n\\in\\mathbb{N}$, hogy $n > x$ (tehát $1/n\\to 0$).'
        ]
      },
      {
        heading: 'Valós számok számítógépes ábrázolása (IEEE-754)',
        items: [
          '<strong>Lebegőpontos alak:</strong> $x = (-1)^s \\cdot (1.m_1 m_2 \\dots m_p)_2 \\cdot 2^{e - \\text{bias}}$, ahol $s$ előjelbit, $m$ mantissza, $e$ karakterisztika (kitevő).',
          '<strong>Double (64-bit IEEE-754):</strong> 1 előjelbit, 11 kitevőbit, 52 mantisszabit (53 bit pontosság $\\approx 15\\text{–}17$ decimális jegy).',
          '<strong>Gépi epszilon ($\\varepsilon_{\\text{mach}}$):</strong> a legkisebb pozitív szám, amire $1 + \\varepsilon_{\\text{mach}} > 1$ a gépen. Double esetén $\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2.22\\cdot 10^{-16}$.',
          '<strong>Numerikus csapda — kioltási hiba (cancellation):</strong> Két majdnem egyenlő szám kivonásakor (pl. $\\sqrt{n^2+1}-n$) drasztikusan nő a relatív hiba! Megoldás: algebrai átalakítás konjugálttal: $\\frac{1}{\\sqrt{n^2+1}+n}$.'
        ]
      }
    ],
    trap: 'Vizsgán a kvantoros feladatban (pl. 2023/2024 vizsga 1. feladat) szinte mindig egyetlen kvantort cserélnek ki a konvergencia definíciójában! Olvasd el lassan balról jobbra: ha $\\forall N\\,\\forall n\\ge N$, akkor az $N=1$-re is igaz, tehát MINDEN tagra teljesül!'
  },
  {
    id: 'th2', num: '2', weeks: '2–3. hét',
    title: 'Számsorozatok, monotonitás, határértékek és ε–N küszöbindex',
    source: 'GKNB_MSTM062 · 2–3. hét · 1. ZH & Vizsga 1–2. feladat',
    summary: 'Sorozatok monotonitása, korlátossága, konvergencia definíciója (küszöbindex számítása), mértani sor, nevezetes határértékek és rekurzív sorozatok.',
    demo: {
      title: 'Interaktív szemléltetés — e-alakú sorozat: bₙ = (1 + 2/n)ⁿ → e² ≈ 7.389',
      spec: {
        kind: 'sequence',
        fn: n => Math.pow(1 + 2 / n, n),
        limit: Math.exp(2),
        epsBand: 0.45,
        nStart: 1, nEnd: 35,
        caption: 'Monoton növekvő, felülről korlátos sorozat konvergál a szuprémumához (e² ≈ 7.389)'
      }
    },
    cards: [
      {
        heading: 'Monotonitás és korlátosság vizsgálata',
        items: [
          '<strong>Definíció:</strong> $a_n$ szigorúan monoton növekvő, ha $a_{n+1} - a_n > 0$ (minden vizsgált $n$-re); csökkenő, ha $a_{n+1} - a_n < 0$.',
          '<strong>Lineáris törtfüggvény-sorozat ($a_n = \\frac{pn+q}{rn+s}$):</strong> Mindig közös nevezőre hozzuk $a_{n+1} - a_n$-t! A számlálóban a négyzetes és $n$-es tagok kiesnek, és marad $\\frac{ps - qr}{(r(n+1)+s)(rn+s)}$. Figyelj a pólusra (ha a nevező előjelet vált egy kis $n$-nél, pl. $n-2$)!',
          '<strong>Bolzano–Weierstrass & Monoton konvergencia tétel:</strong> Minden monoton és korlátos sorozat konvergens! (És minden konvergens sorozat korlátos — fordítva nem igaz, pl. $(-1)^n$.)'
        ]
      },
      {
        heading: 'Határérték definíciója és küszöbindex ($N$) számítása',
        items: [
          '<strong>Definíció:</strong> $\\lim_{n\\to\\infty} a_n = A \\iff \\forall \\varepsilon > 0\\;\\exists N\\;\\forall n\\ge N:\\; |a_n - A| < \\varepsilon$.',
          '<strong>Vizsgarecept $N$-re:</strong> (1) Számítsd ki $A = \\lim a_n$-t. (2) Hozd közös nevezőre $|a_n - A|$-t: az $n$-es tag kiesik a számlálóból! (3) Oldd meg a $\\frac{C}{|rn+s|} < \\varepsilon$ egyenlőtlenséget $n$-re. (4) Válaszd a következő egész számot: $N = \\lfloor n_0 \\rfloor + 1$! (5) Ha kéri a feladat: ellenőrizd konkrét $n=N$ behelyettesítéssel!',
          '<strong>Végtelenbe tartó sorozat ($\\lim a_n = +\\infty$):</strong> $\\forall K\\;\\exists N\\;\\forall n\\ge N:\\; a_n > K$.'
        ]
      },
      {
        heading: 'A 4 kötelező vizsga-határérték típus (1. feladat a vizsgán!)',
        items: [
          '<strong>1. Polinom- / gyöktörtek:</strong> Kiemeljük a számláló és a nevező <em>legmagasabb fokú</em> $n^k$ hatványát (gyök alatt: $\\sqrt[m]{n^k} = n^{k/m}$). Ha a fokok egyenlők, a főegyütthatók hányadosa a határérték.',
          '<strong>2. Gyökös különbség ($\\infty - \\infty$):</strong> $\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$ (konjugálttal bővítés!), utána $n$-nel való osztás.',
          '<strong>3. Exponenciális törtek:</strong> Írj át minden tagot $c \\cdot b^n$ alakra (pl. $3^{2n+1} = 3\\cdot 9^n$, $2^{4n+2} = 4\\cdot 16^n$), majd ossz a <strong>legnagyobb alapú</strong> $B_{\\max}^n$ hatvánnyal! Minden $(q)^n \\to 0$, ha $|q|<1$.',
          '<strong>4. $e$-alak ($1^\\infty$ határozatlan alak):</strong> Először ellenőrizd az alap határértékét! Ha $\\to q\\neq 1$, akkor $0 < q < 1 \\implies 0$, $q > 1 \\implies +\\infty$ (NEM $e$-alak!). Ha az alap $\\to 1$: írd át $\\left(1 + u_n\\right)^{v_n} = \\left[(1+u_n)^{1/u_n}\\right]^{u_n v_n} \\to e^{\\lim (u_n v_n)}$.'
        ]
      },
      {
        heading: 'Mértani sor részletösszege és rekurzív sorozatok',
        items: [
          '<strong>Konvergens mértani sor ($|q| < 1$):</strong> $\\sum_{n=k}^{\\infty} c\\cdot q^n = \\frac{c\\cdot q^k}{1 - q}$ (az első tag osztva $(1-q)$-val!).',
          '<strong>Rekurzív sorozat ($a_{n+1} = f(a_n)$):</strong> Ha tudjuk, hogy $a_n\\to A$ és $f$ folytonos, akkor határértékre áttérve $A = f(A)$! A gyökök közül az előjel/korlátok alapján választunk.'
        ]
      }
    ],
    trap: 'A leggyakoribb vizsgahiba az $e$-alaknál: a hallgató reflexből $e$-re alakítja a $\\left(\\frac{2n-3}{n+1}\\right)^{3n-1}$ vagy $\\left(\\frac{2n^2-3}{2n+1}\\right)^{5n+6}$ sorozatot, holott az alap NEM $1$-hez tart! Mindig először az alap határértékét nézd meg!'
  },
  {
    id: 'th3', num: '3', weeks: '4. hét',
    title: 'Metrikus és normált vektorterek, Banach kontrakciós tétel',
    source: 'GKNB_MSTM062 · 4. hét · Metrikák, normák, fixpont-iteráció',
    summary: 'Távolság (metrika) és norma axiómái, $\\ell_1, \\ell_2, \\ell_\\infty$ normák $\\mathbb{R}^n$-ben, Cauchy-sorozatok, teljes metrikus terek és a Banach-féle kontrakciós fixponttétel.',
    demo: {
      title: 'Interaktív szemléltetés — Fixpont-iteráció (xₙ₊₁ = cos(xₙ) és y = x metszéspontja)',
      spec: {
        kind: 'func_1d',
        expr: 'cos(x)',
        fn2: 'x',
        xRange: [-0.4, 1.8],
        yRange: [-0.2, 1.6],
        points: [{ x: 0.7391, y: 0.7391, label: 'x* ≈ 0.739', color: 'ok' }],
        caption: 'Banach kontrakció: |g\'(x)| ≤ q < 1 esetén az xₙ₊₁ = g(xₙ) iteráció az egyetlen x* fixponthoz tart'
      }
    },
    cards: [
      {
        heading: 'Metrikus terek $(X, d)$',
        items: [
          '<strong>Metrika axiómái ($d: X\\times X\\to\\mathbb{R}$):</strong> (1) $d(x,y)\\ge 0$ és $d(x,y)=0\\iff x=y$ (pozitivitás); (2) $d(x,y)=d(y,x)$ (szimmetria); (3) $d(x,z)\\le d(x,y)+d(y,z)$ (háromszög-egyenlőtlenség).',
          '<strong>Konvergencia metrikus térben:</strong> $x_n \\to x \\iff d(x_n, x) \\to 0$ (valós számsorozatként!).',
          '<strong>Cauchy-sorozat és teljesség:</strong> $(x_n)$ Cauchy-sorozat, ha $\\forall\\varepsilon>0\\;\\exists N\\;\\forall n,m\\ge N: d(x_n,x_m)<\\varepsilon$. A tér <strong>teljes</strong> (Banach-tér normált esetben), ha minden Cauchy-sorozat konvergens a térben (pl. $\\mathbb{R}^n$ teljes, $\\mathbb{Q}$ nem!).'
        ]
      },
      {
        heading: 'Normált vektorterek és $p$-normák $\\mathbb{R}^n$-ben',
        items: [
          '<strong>Norma axiómái:</strong> $\\|x\\|\\ge 0$ ($=0\\iff x=0$), $\\|\\lambda x\\| = |\\lambda|\\|x\\|$, $\\|x+y\\|\\le \\|x\\|+\\|y\\|$. Minden norma indukál egy metrikát: $d(x,y) = \\|x-y\\|$.',
          '<strong>A három legfontosabb norma $\\mathbb{R}^n$-ben:</strong><br>• Manhattan ($\\ell_1$): $\\|x\\|_1 = \\sum_{i=1}^n |x_i|$<br>• Euklideszi ($\\ell_2$): $\\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}$<br>• Maximum ($\\ell_\\infty$): $\\|x\\|_\\infty = \\max_{1\\le i\\le n} |x_i|$.',
          '<strong>Normák ekvivalenciája:</strong> Véges dimenziós $\\mathbb{R}^n$ térben minden norma ekvivalens! Ezért egy $x^{(k)}\\in\\mathbb{R}^n$ sorozat pontosan akkor konvergál, ha <strong>koordinátánként</strong> konvergál.'
        ]
      },
      {
        heading: 'Banach-féle kontrakciós fixponttétel',
        items: [
          '<strong>Kontrakció:</strong> $T: X\\to X$ kontrakció $q\\in [0, 1)$ faktorral, ha $d(T(x), T(y)) \\le q\\cdot d(x, y)$ minden $x,y\\in X$-re. Differenciálható $g:[a,b]\\to[a,b]$ esetén elég, ha $\\max_{[a,b]} |g\'(x)| \\le q < 1$!',
          '<strong>Banach-tétel:</strong> Ha $(X, d)$ <em>teljes</em> metrikus tér és $T: X\\to X$ kontrakció ($0\\le q < 1$), akkor:<br>1) $T$-nek <strong>pontosan egy</strong> $x^* = T(x^*)$ fixpontja létezik.<br>2) Bármely $x_0\\in X$-ből indulva $x_{n+1} = T(x_n) \\to x^*$.<br>3) <strong>A priori hibabecslés:</strong> $d(x_n, x^*) \\le \\frac{q^n}{1-q}\\,d(x_1, x_0)$.<br>4) <strong>A posteriori hibabecslés:</strong> $d(x_n, x^*) \\le \\frac{q}{1-q}\\,d(x_n, x_{n-1})$.'
        ]
      }
    ],
    trap: 'Ne feledd: $d(T(x),T(y)) < d(x,y)$ önmagában NEM elég a kontrakcióhoz (mert a hányados tarthat $1$-hez)! Szigorúan szükséges egy fix $q < 1$ konstans ÉS a tér teljessége (pl. zárt $[a,b]$ intervallum, amelyet $T$ önmagába képez le).'
  },
  {
    id: 'th4', num: '4', weeks: '5–6. hét',
    title: 'Egyváltozós függvények, határérték, folytonosság és transzformációk',
    source: 'GKNB_MSTM062 · 5–6. hét · Vizsga 3–4. feladat',
    summary: 'Értelmezési tartomány, féloldali határértékek, aszimptoták, folytonosság, elemi függvények, inverz függvény, szinusz-transzformáció és csillapított rezgések.',
    demo: {
      title: 'Interaktív 2D/3D szemléltetés — Csillapított rezgés: f(x) = e^(-0.5x)·cos(3x) + 1 burkológörbékkel',
      spec: {
        kind: 'func_1d',
        expr: 'exp(-0.5*x)*cos(3*x) + 1',
        envelopes: ['1 + exp(-0.5*x)', '1 - exp(-0.5*x)'],
        hAsym: [1],
        xRange: [-2.2, 6],
        yRange: [-2.5, 4.5],
        points: [{ x: 0, y: 2, label: 'f(0)=2', color: 'ok' }],
        caption: 'Burkológörbék: y = 1 ± e^(-0.5x), vízszintes aszimptota: y = 1 (x → +∞)'
      }
    },
    cards: [
      {
        heading: 'Értelmezési tartomány ($\\mathcal{D}_f$), határérték és aszimptoták',
        items: [
          '<strong>Kikötések (3 fő szabály):</strong> nevező $\\neq 0$; páros gyök alatt $\\ge 0$; logaritmus argumentuma $> 0$.',
          '<strong>Függőleges aszimptota ($x = a$):</strong> ha $\\lim_{x\\to a^-} f(x) = \\pm\\infty$ vagy $\\lim_{x\\to a^+} f(x) = \\pm\\infty$.',
          '<strong>Vízszintes aszimptota ($y = L$):</strong> ha $\\lim_{x\\to +\\infty} f(x) = L$ vagy $\\lim_{x\\to -\\infty} f(x) = L$. (Figyelj: $+\\infty$-ben és $-\\infty$-ben eltérő aszimptota is lehet, pl. $\\operatorname{arctg} x$ vagy $\\frac{x}{\\sqrt{x^2+1}}$!)',
          '<strong>Grafikonvázolás adatok alapján (Vizsga 4. feladat!):</strong> Először rajzold be a kizárt $x=a$ függőleges aszimptotákat és a vízszintes aszimptotákat szaggatottal, jelöld a megadott pontokat (pl. $f(0)=1$), majd húzd be simán a határértékekhez simuló ágakat!'
        ]
      },
      {
        heading: 'Folytonosság és alaptételek',
        items: [
          '<strong>Folytonosság $x_0$-ban:</strong> $\\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = f(x_0)$. Elemi függvények az értelmezési tartományuk minden pontjában folytonosak.',
          '<strong>Bolzano-tétel:</strong> Ha $f$ folytonos $[a,b]$-n és $f(a)\\cdot f(b) < 0$, akkor létezik $c\\in(a,b)$ gyök ($f(c)=0$).',
          '<strong>Weierstrass-tétel:</strong> Korlátos, zárt $[a,b]$ intervallumon folytonos függvény korlátos és felveszi globális minimumát és maximumát.'
        ]
      },
      {
        heading: 'Inverz függvény és grafikon-transzformációk',
        items: [
          '<strong>Inverz függvény ($f^{-1}$):</strong> Szigorúan monoton függvény invertálható. Kiszámítása: $y = f(x)$-ből kifejezzük $x$-et $y$-nal, majd felcseréljük $x$ és $y$ szerepét. Grafikonja az $y=x$ egyenesre tükrözött kép!',
          '<strong>Általános transzformáció $G(x) = A\\cdot g(B x + C) + D$:</strong> Egy $(x, y)$ pontból az új grafikonon $\\left(\\frac{x - C}{B},\\; A y + D\\right)$ lesz! Pl. $G(x)=2g(3x-6)-1 = 2g(3(x-2))-1$: 3-szor összenyomjuk $x$-irányban, 2-vel jobbra toljuk, 2-szeresére nyújtjuk $y$-ban, 1-gyel lefelé toljuk.',
          '<strong>Szinusz lineáris transzformáltja (gyakori vizsgafeladat!):</strong> $f(x) = A\\sin(\\omega(x - x_0)) + D$, ahol $|A| = \\frac{f_{\\max}-f_{\\min}}{2}$, középvonal $D = \\frac{f_{\\max}+f_{\\min}}{2}$, periódus $T = \\frac{2\\pi}{\\omega}$, fázis: ahol a középvonalat felfelé metszi ($A>0$) vagy lefelé ($A<0$).',
          '<strong>Csillapított rezgés $f(x) = e^{-kx}\\cos(\\omega x) + D$:</strong> A görbe a $y = D + e^{-kx}$ és $y = D - e^{-kx}$ burkológörbék között oszcillál $T = 2\\pi/\\omega$ periódussal, és $x\\to +\\infty$ esetén $y=D$-hez simul.'
        ]
      }
    ],
    trap: 'A $G(x) = 2g(3x - 6) - 1$ típusú feladatnál vigyázz az eltolásra! NEM 6-tal, hanem $\\frac{6}{3} = 2$-vel tolódik jobbra, mert $3x - 6 = 3(x - 2)$! Mindig ellenőrizd egy konkrét pont behelyettesítésével!'
  },
  {
    id: 'th5', num: '5', weeks: '7. hét',
    title: 'Deriválás, érintő, középértéktételek, teljes függvényvizsgálat és numerikus deriválás',
    source: 'GKNB_MSTM062 · 7. hét · Vizsga 3. és 6. feladat (16 pont!)',
    summary: 'Derivált geometriai jelentése, érintőegyenes és simulókör, Rolle/Lagrange/L\'Hospital-tételek, a 7 lépéses teljes függvényvizsgálat és véges differenciák.',
    demo: {
      title: 'Interaktív 2D/3D szemléltetés — Teljes függvényvizsgálat: f(x) = x·e^(-x²)',
      spec: {
        kind: 'func_1d',
        expr: 'x*exp(-x^2)',
        hAsym: [0],
        xRange: [-3.2, 3.2],
        yRange: [-0.65, 0.65],
        points: [
          { x: -0.7071, y: -0.4289, label: 'min(-1/√2)', color: 'err' },
          { x: 0.7071, y: 0.4289, label: 'max(1/√2)', color: 'ok' },
          { x: 0, y: 0, label: 'inf(0,0)', color: 'warn' }
        ],
        caption: 'f(x) = x·e^(-x²): lok./glob. szélsőértékek x = ±1/√2, inflexiók x = 0 és ±√(3/2)'
      }
    },
    cards: [
      {
        heading: 'Derivált, érintőegyenes, linearizáció és simulókör',
        items: [
          '<strong>Definíció:</strong> $f\'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}$, geometriailag az $x_0$-beli érintő meredeksége.',
          '<strong>Érintőegyenes és lineáris közelítés:</strong> $y = f(x_0) + f\'(x_0)(x - x_0)$. Ha az érintő párhuzamos $y = mx + b$-vel, megoldjuk $f\'(x_0) = m$-t! Ha átmegy egy külső $(a,b)$ ponton, megoldjuk $b = f(x_0) + f\'(x_0)(a - x_0)$-t!',
          '<strong>Görbület és simulókör:</strong> A görbe görbülete $\\kappa(x) = \\frac{|f\'\'(x)|}{(1 + (f\'(x))^2)^{3/2}}$, a simulókör sugara $R = \\frac{1}{\\kappa}$.'
        ]
      },
      {
        heading: 'Középértéktételek és L\'Hospital-szabály',
        items: [
          '<strong>Rolle-tétel:</strong> Ha $f$ folytonos $[a,b]$-n, deriválható $(a,b)$-n és $f(a)=f(b)$, akkor $\\exists\\xi\\in(a,b): f\'(\\xi)=0$.',
          '<strong>Lagrange középértéktétel:</strong> $\\exists\\xi\\in(a,b): f\'(\\xi) = \\frac{f(b)-f(a)}{b-a}$ (létezik a szelővel párhuzamos érintő!).',
          '<strong>L\'Hospital-szabály:</strong> $0/0$ vagy $\\infty/\\infty$ alakú határértéknél $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$, ha a jobb oldal létezik.'
        ]
      },
      {
        heading: 'A 7 lépéses Teljes Függvényvizsgálat (16 pontos vizsgafeladat!)',
        items: [
          '<strong>1. Értelmezési tartomány ($\\mathcal{D}_f$)</strong> és szimmetria (páros/páratlan), tengelymetszetek.',
          '<strong>2. Határértékek $\\mathcal{D}_f$ szélein:</strong> $\\pm\\infty$-ben és kizárt pontok bal/jobb oldalán $\\implies$ aszimptoták!',
          '<strong>3. Első derivált $f\'(x)$ és monotonitás:</strong> Oldd meg $f\'(x)=0$-t! Készíts előjeltáblázatot (a kizárt pontokat is vedd fel választópontnak!). $f\'>0\\implies$ szig. nő, $f\'<0\\implies$ szig. csökken.',
          '<strong>4. Lokális szélsőértékek:</strong> ahol $f\'$ előjelet vált ($+\\to -$: lok. max; $-\\to +$: lok. min). Számold ki a függvényértékeket is!',
          '<strong>5. Második derivált $f\'\'(x)$, konvexitás, inflexió:</strong> $f\'\'>0\\implies$ konvex (alulról „mosolyog”), $f\'\'<0\\implies$ konkáv („szomorú”). Ahol $f\'\'$ előjelet vált: <strong>inflexiós pont</strong>.',
          '<strong>6. Grafikon vázolása</strong> és <strong>7. Értékkészlet ($\\mathcal{R}_f$) + globális szélsőértékek</strong> (a határértékek és lokális szélsőértékek összevetéséből!).'
        ]
      },
      {
        heading: 'Numerikus deriválás (véges differenciák)',
        items: [
          '<strong>Előre / hátra differencia ($O(h)$ hiba):</strong> $f\'(x) \\approx \\frac{f(x+h)-f(x)}{h}$, hibája $\\approx \\frac{h}{2}|f\'\'(\\xi)|$.',
          '<strong>Centrális differencia ($O(h^2)$ hiba — sokkal pontosabb!):</strong> $f\'(x) \\approx \\frac{f(x+h)-f(x-h)}{2h}$, hibája $\\approx \\frac{h^2}{6}|f\'\'\'(\\xi)|$.',
          '<strong>Második derivált centrális formulája ($O(h^2)$):</strong> $f\'\'(x) \\approx \\frac{f(x+h) - 2f(x) + f(x-h)}{h^2}$.'
        ]
      }
    ],
    trap: 'Soha ne felejtsd ki a vizsgán a $\\mathcal{R}_f$ értékkészletet és a globális szélsőértékek indoklását (határértékek összevetése a lokális szélsőértékekkel)! És ha $f\'(x_0)=0$, de $f\'$ NEM vált előjelet (pl. $x^3$ vagy $\\ln(x^2+1)-x$), akkor ott NINCS szélsőérték!'
  },
  {
    id: 'th6', num: '6', weeks: '8. hét',
    title: 'Függvénysorok, Taylor-polinomok és Lagrange-féle hibabecslés',
    source: 'GKNB_MSTM062 · 8. hét · Vizsga 5. feladat (+ extra * rész)',
    summary: 'Pontonkénti és egyenletes konvergencia, hatványsorok, Taylor-polinom felírása és a garantált felső hibabecslés módszere.',
    demo: {
      title: 'Interaktív 2D/3D szemléltetés — f(x) = ln(x) (kék) vs. T₃(x) x₀=1 körül (piros)',
      spec: {
        kind: 'func_1d',
        expr: 'ln(x)',
        fn2: '(x-1) - (x-1)^2/2 + (x-1)^3/3',
        fn2Dashed: true,
        xRange: [0.15, 2.8],
        yRange: [-2.2, 1.8],
        points: [
          { x: 1, y: 0, label: 'x₀=1', color: 'ok' },
          { x: 2, y: 0.693, label: 'ln(2)≈0.693', color: 'warn' }
        ],
        caption: 'Kék: ln(x) · Piros szaggatott: T₃(x) = (x-1) - (x-1)²/2 + (x-1)³/3'
      }
    },
    cards: [
      {
        heading: 'Taylor-polinom és a Lagrange-féle maradéktag',
        items: [
          '<strong>$n$-edrendű Taylor-polinom $a$ (vagy $x_0$) körül:</strong> $$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f\'(a)(x-a) + \\frac{f\'\'(a)}{2!}(x-a)^2 + \\dots + \\frac{f^{(n)}(a)}{n!}(x-a)^n.$$',
          '<strong>Lagrange-féle hibatag:</strong> Létezik $\\xi$ az $a$ és $x$ között, hogy $$R_n(x) = f(x) - T_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x - a)^{n+1}.$$',
          '<strong>Garantált felső becslés (A vizsga (*) kérdés biztos receptje!):</strong><br>1. Számold ki az $(n+1)$-edik deriváltat: $f^{(n+1)}(t)$.<br>2. Határozd meg az $M = \\max_{t \\in [a, x]} |f^{(n+1)}(t)|$ felső korlátot! (Monoton csökkenő $|f^{(n+1)}|$-nél a bal végpontot, növekvőnél a jobb végpontot helyettesítsd be — vagy becsüld felül szép kerek számmal, pl. $e^{0.3} < 2$!)<br>3. Írd fel: $|R_n(x)| \\le \\frac{M}{(n+1)!}|x - a|^{n+1}$.'
        ]
      },
      {
        heading: 'Nevezetes Maclaurin-sorok ($a=0$ körül) és konvergenciasugár',
        items: [
          '$e^x = \\sum_{k=0}^\\infty \\frac{x^k}{k!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots \\quad (R = \\infty)$',
          '$\\sin x = \\sum_{k=0}^\\infty (-1)^k \\frac{x^{2k+1}}{(2k+1)!} = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\dots \\quad (R = \\infty)$',
          '$\\cos x = \\sum_{k=0}^\\infty (-1)^k \\frac{x^{2k}}{(2k)!} = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots \\quad (R = \\infty)$',
          '$\\frac{1}{1-x} = \\sum_{k=0}^\\infty x^k \\;(|x|<1)$, $\\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots \\;(-1<x\\le 1)$.',
          '<strong>Konvergenciasugár (Cauchy–Hadamard / hányados):</strong> $R = \\lim_{k\\to\\infty} \\left|\\frac{c_k}{c_{k+1}}\\right|$. A $|x-a|<R$ nyílt intervallumon abszolút konvergens, minden zárt részintervallumon egyenletesen konvergens.'
        ]
      }
    ],
    trap: 'Két klasszikus hiba Taylor-feladatnál: (1) A $k!$ osztás elfelejtése (főleg $3! = 6$ és $4! = 24$!). (2) A Lagrange-hibatagban NEM az $n$-edik, hanem az $(n+1)$-edik derivált és $(n+1)!$ szerepel! Másodrendű polinomnál $f\'\'\'(\\xi)/6\\cdot(x-a)^3$!'
  },
  {
    id: 'th7', num: '7', weeks: '9. hét',
    title: 'Polinom-interpoláció, spline-ok és Fourier-sorok',
    source: 'GKNB_MSTM062 · 9. hét · Stoyan G.: Numerikus matematika',
    summary: 'Lagrange- és Newton-interpoláció, Runge-jelenség, köbös spline, Csebisev egyenletes közelítés és Fourier-sorok.',
    demo: {
      title: 'Interaktív 2D/3D szemléltetés — Négyszögjel 3-tagú Fourier-közelítése (Gibbs-jelenség)',
      spec: {
        kind: 'func_1d',
        expr: '(4/pi)*(sin(x) + sin(3*x)/3 + sin(5*x)/5)',
        fn2: '(4/pi)*sin(x)',
        fn2Dashed: true,
        xRange: [-3.5, 3.5],
        yRange: [-1.5, 1.5],
        caption: 'Kék: 3-tagú Fourier-polinom S₅(x) · Piros szaggatott: 1. harmonikus (4/π)sin(x)'
      }
    },
    cards: [
      {
        heading: 'Lagrange-interpoláció és hibája',
        items: [
          '<strong>Alaptétel:</strong> $n+1$ különböző $(x_0,y_0),\\dots,(x_n,y_n)$ csomóponton pontosan egy legfeljebb $n$-edfokú $L_n(x)$ interpolációs polinom megy át.',
          '<strong>Lagrange-formula:</strong> $L_n(x) = \\sum_{k=0}^n y_k \\ell_k(x)$, ahol $\\ell_k(x) = \\prod_{j\\neq k} \\frac{x - x_j}{x_k - x_j}$ (teljesül: $\\ell_k(x_j) = \\delta_{kj}$).',
          '<strong>Interpolációs hiba:</strong> $f(x) - L_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{k=0}^n (x - x_k)$.',
          '<strong>Runge-jelenség:</strong> Egyenközű csomópontoknál nagy $n$-re az intervallum szélein hatalmas oszcilláció léphet fel (pl. $\\frac{1}{1+25x^2}$). Ellenszerek: <strong>Csebisev-csomópontok</strong> ($x_k = \\cos\\frac{(2k+1)\\pi}{2n+2}$) vagy <strong>spline-interpoláció</strong>!'
        ]
      },
      {
        heading: 'Spline-ok és egyenletes (minimax) közelítés',
        items: [
          '<strong>Köbös spline ($S\\in C^2[a,b]$):</strong> Részintervallumonként harmadfokú polinom, amely a csomópontokban átmegy a pontokon, és $S, S\', S\'\'$ is folytonos! Természetes spline peremfeltétele: $S\'\'(a) = S\'\'(b) = 0$.',
          '<strong>Weierstrass approximációs tétel:</strong> Minden $[a,b]$-n folytonos függvény egyenletesen ($\\max|f-p|<\\varepsilon$) tetszőlegesen pontosan közelíthető polinommal.'
        ]
      },
      {
        heading: 'Fourier-sorok ($2\\pi$-periodikus függvények)',
        items: [
          '<strong>Fourier-sor alakja:</strong> $f(x) \\sim \\frac{a_0}{2} + \\sum_{k=1}^\\infty \\left(a_k \\cos(kx) + b_k \\sin(kx)\\right)$.',
          '<strong>Euler–Fourier együtthatók:</strong> $$a_k = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(kx)\\,dx, \\qquad b_k = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(kx)\\,dx.$$',
          '<strong>Szimmetria-trükk:</strong> Páros függvénynél ($f(-x)=f(x)$) minden $b_k = 0$ (csak koszinusz!); páratlan függvénynél ($f(-x)=-f(x)$) minden $a_k = 0$ (csak szinusz!).',
          '<strong>Dirichlet-tétel és Parseval-egyenlőség:</strong> Folytonossági pontban a sor $f(x)$-hez, ugrási pontban $\\frac{f(x^-)+f(x^+)}{2}$-hez tart. Energiamegmaradás: $\\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)^2\\,dx = \\frac{a_0^2}{2} + \\sum_{k=1}^\\infty (a_k^2 + b_k^2)$.'
        ]
      }
    ],
    trap: 'Fourier-sornál a konstans tag $\\frac{a_0}{2}$, NEM $a_0$! Ha $a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)\\,dx$, akkor az átlagérték pontosan $a_0/2$.'
  },
  {
    id: 'th8', num: '8', weeks: '10. hét',
    title: 'Integrálszámítás, improprius integrálok és kvadratúra-formulák',
    source: 'GKNB_MSTM062 · 10. hét · Vizsga 7. feladat (14 pont!)',
    summary: 'Riemann-integrál, Newton–Leibniz-tétel, lineáris és u-helyettesítés, parciális integrálás, improprius integrálok, területszámítás és numerikus kvadratúrák.',
    demo: {
      title: 'Interaktív 2D/3D szemléltetés — Két görbe közötti terület & 3D forgástest: f(x) = 4 - x², g(x) = x² - 4',
      spec: {
        kind: 'func_1d',
        expr: '4 - x^2',
        fn2: '0',
        shadeInterval: [-2, 2],
        xRange: [-3, 3],
        yRange: [-2, 5],
        points: [{ x: -2, y: 0, label: 'a=-2', color: 'ok' }, { x: 2, y: 0, label: 'b=2', color: 'ok' }],
        caption: '∫₋₂² (4-x²) dx = 32/3 ≈ 10.67 · Próbáld ki a „3D nézet” gombot a forgástesthez!'
      }
    },
    cards: [
      {
        heading: 'Newton–Leibniz-tétel és alapvető integrálási technikák',
        items: [
          '<strong>Newton–Leibniz:</strong> Ha $F\'(x) = f(x)$, akkor $\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$. Határozatlan integrálnál kötelező a $+ C$!',
          '<strong>Lineáris helyettesítés:</strong> $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C$. (A belső lineáris függvény $a$ együtthatójával OSZTUNK!)',
          '<strong>$u$-helyettesítés ($\\int f(g(x))g\'(x)\\,dx$):</strong> Keress egy belső $u = g(x)$ részt, amelynek $du = g\'(x)\\,dx$ deriváltja konstans szorzótól eltekintve ott van! Két szuper-gyors SZE-képlet:<br>• $\\int \\frac{f\'}{f} = \\ln|f| + C$ $\\qquad$ • $\\int f\'\\cdot f^\\alpha = \\frac{f^{\\alpha+1}}{\\alpha+1} + C$.',
          '<strong>Parciális integrálás ($\\int u\' v = uv - \\int uv\'$):</strong><br>• <em>Polinom × exponenciális / sin / cos</em>: a <strong>polinomot deriváljuk</strong> ($v$), a másikat integráljuk ($u\'$).<br>• <em>Polinom × $\\ln x$</em>: mindig a <strong>$\\ln x$-et deriváljuk</strong> ($v = \\ln x \\implies v\' = 1/x$), a polinomot integráljuk!'
        ]
      },
      {
        heading: 'Improprius integrálok és területszámítás',
        items: [
          '<strong>Végtelen intervallumú improprius integrál:</strong> $\\int_a^\\infty f(x)\\,dx = \\lim_{R\\to\\infty} \\int_a^R f(x)\\,dx$. Ha a határérték véges: konvergens, egyébként divergens.',
          '<strong>Klasszikus $p$-teszt:</strong> $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ konvergens $\\iff p > 1$; míg $\\int_0^1 \\frac{1}{x^p}\\,dx$ konvergens $\\iff p < 1$!',
          '<strong>Két görbe közötti véges terület:</strong> (1) Keresd meg a metszéspontokat ($f(x)=g(x)$)! (2) Döntsd el, melyik van felül ($f_{\\text{felső}} - f_{\\text{alsó}}$)! (3) $T = \\int_{x_1}^{x_2} |f(x) - g(x)|\\,dx$.'
        ]
      },
      {
        heading: 'Numerikus kvadratúra-formulák és hibabecsléseik',
        items: [
          '<strong>Középponti téglalap-szabály ($O(h^2)$):</strong> $\\int_a^b f \\approx (b-a)f\\left(\\frac{a+b}{2}\\right)$, összetett hiba $\\le \\frac{b-a}{24}h^2 M_2$.',
          '<strong>Trapéz-formula ($O(h^2)$):</strong> $T_n = \\frac{h}{2}\\left[f(x_0) + 2\\sum_{i=1}^{n-1} f(x_i) + f(x_n)\\right]$, hiba $|E_T| \\le \\frac{b-a}{12}h^2 \\max|f\'\'|$.',
          '<strong>Simpson-formula ($O(h^4)$ — 3. fokú polinomig pontos!):</strong> $S_2 = \\frac{b-a}{6}\\left[f(a) + 4f\\left(\\frac{a+b}{2}\\right) + f(b)\\right]$, összetett ($n$ páros) hiba $|E_S| \\le \\frac{b-a}{180}h^4 \\max|f^{(4)}|$.'
        ]
      }
    ],
    trap: 'Határozott integrálnál helyettesítéskor ($u=g(x)$) NE felejtsd el az integrálási határokat is átírni $g(a)$-ra és $g(b)$-re (vagy visszahelyettesíteni $x$-et a behelyettesítés előtt)! Parciális integrálásnál pedig vigyázz a kettős mínusz előjelre ($-\\int uv\'$)!'
  },
  {
    id: 'th9', num: '9', weeks: '11–12. hét',
    title: 'Többváltozós függvények, gradiens, Hesse-mátrix és optimalizálás',
    source: 'GKNB_MSTM062 · 11–12. hét · Vizsga 8., 9. és 10. feladat (36 pont!)',
    summary: '2D értelmezési tartomány, parciális deriváltak, érintősík, gradiens és iránymenti derivált, Hesse-mátrixszal való szélsőérték-vizsgálat és szöveges optimalizálás.',
    demo: {
      title: 'Interaktív 3D felület — f(x,y) = (x² + y²)·e^(-y) minimuma (0,0) és nyeregpontja (0,2) (forgasd egérrel!)',
      spec: {
        kind: 'surface_3d',
        expr: '(x^2 + y^2)*exp(-y)',
        xRange: [-2.2, 2.2],
        yRange: [-0.8, 3.6],
        zCap: 8,
        critPoints: [
          { x: 0, y: 0, kind: 'min', label: 'MIN(0,0)' },
          { x: 0, y: 2, kind: 'saddle', label: 'NYEREG(0,2)' }
        ],
        caption3D: '3D nézet (forgasd az egérrel!) · Zöld: lokális minimum (0,0), Sárga: nyeregpont (0,2)'
      }
    },
    cards: [
      {
        heading: 'Kétváltozós értelmezési tartomány ($\\mathcal{D}_f$) és gradiens (Vizsga 8. feladat!)',
        items: [
          '<strong>Értelmezési tartomány rajzolása a síkon:</strong> $\\ln(g) \\implies g > 0$ (szaggatott határvonal!), $\\sqrt{g} \\implies g \\ge 0$ (folytonos határvonal!), $\\frac{1}{g} \\implies g \\neq 0$ (kizárt görbe). Ellenőrizd, hogy $P(x_0, y_0)$ belső pontja-e $\\mathcal{D}_f$-nek!',
          '<strong>Gradiensvektor:</strong> $\\nabla f(P) = (f_x(P),\\; f_y(P))$. Geometriailag merőleges a $P$-n átmenő szintvonalra, és a <strong>leggyorsabb növekedés</strong> irányába mutat!',
          '<strong>Iránymenti derivált</strong> egy $v=(v_1, v_2)$ ($\\|v\\|=1$) egységvektor irányában: $D_v f(P) = \\langle \\nabla f(P), v \\rangle = f_x(P)v_1 + f_y(P)v_2$.<br>• <strong>Növekedési irányok:</strong> $\\langle \\nabla f(P), v \\rangle > 0$ (félsík!).<br>• <strong>Csökkenési irányok:</strong> $\\langle \\nabla f(P), v \\rangle < 0$.<br>• <strong>Legnagyobb növekedés:</strong> $v_{\\max} = \\frac{\\nabla f(P)}{\\|\\nabla f(P)\\|}$ (ráta: $+\\|\\nabla f(P)\\|$).<br>• <strong>Legnagyobb csökkenés:</strong> $v_{\\min} = -\\frac{\\nabla f(P)}{\\|\\nabla f(P)\\|}$ (ráta: $-\\|\\nabla f(P)\\|$).',
          '<strong>Érintősík egyenlete $P(x_0,y_0)$-ban:</strong> $z = f(x_0,y_0) + f_x(x_0,y_0)(x-x_0) + f_y(x_0,y_0)(y-y_0)$.'
        ]
      },
      {
        heading: 'Kétváltozós szélsőértékek és a Hesse-mátrix (Vizsga 9. feladat!)',
        items: [
          '<strong>1. lépés — Stacionárius (kritikus) pontok:</strong> Oldd meg a $\\begin{cases} f_x(x,y) = 0 \\\\ f_y(x,y) = 0 \\end{cases}$ egyenletrendszert! (Ne veszíts el gyököt osztással — mindig emelj ki!)',
          '<strong>2. lépés — Hesse-mátrix és determináns:</strong> $$H_f(x,y) = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}, \\qquad D(x,y) = f_{xx}f_{yy} - (f_{xy})^2.$$ (Schwarz-tétel: folytonos 2. deriváltaknál $f_{xy} = f_{yx}$.)',
          '<strong>3. lépés — Osztályozás minden kritikus pontban:</strong><br>• $D > 0$ és $f_{xx} > 0 \\implies$ <strong>szigorú lokális minimum</strong><br>• $D > 0$ és $f_{xx} < 0 \\implies$ <strong>szigorú lokális maximum</strong><br>• $D < 0 \\implies$ <strong>nyeregpont</strong> (nincs szélsőérték)<br>• $D = 0 \\implies$ további vizsgálat szükséges.'
        ]
      },
      {
        heading: 'Szöveges optimalizálás (Vizsga 10. feladat — 14 pont!)',
        items: [
          '<strong>5 lépéses vizsgaséma:</strong> (1) Változók ($x, y > 0$) és mértékegységek egységesítése (pl. cm $\\leftrightarrow$ m!). (2) Kényszerfeltétel felírása (pl. $xy = 20$ vagy $a^2 + 4ah = 1200$). (3) Egyváltozós célfüggvény ($T(x)$ vagy $V(a)$). (4) $T\'(x) = 0$ megoldása ($x>0$). (5) <strong>Globális szélsőérték igazolása!</strong> (Monotonitás vagy $T\'\'(x)>0$ ÉS a határértékek $x\\to 0^+, \\infty$ megvizsgálása.)'
        ]
      }
    ],
    trap: 'Szöveges optimalizálásnál a két leggyakoribb pontvesztés: (1) Mértékegység-keverés (pl. $20\\text{ m}^2$ hasznos terület és $10\\text{ cm} = 0.1\\text{ m}$ margó!). (2) Elfelejtik megadni a TELJES plakátméretet (margóval együtt!), vagy elmarad annak igazolása, hogy a lokális minimum valóban GLOBÁLIS!'
  },
  {
    id: 'th10', num: '10', weeks: '12–14. hét',
    title: 'Többváltozós integrálás, divergencia, rotáció és vektorszámítási tételek',
    source: 'GKNB_MSTM062 · 12–14. hét · Vektorszámítás és alkalmazásai',
    summary: 'Kettős és hármas integrál (Fubini-tétel), divergencia és rotáció, vonal- és felületi integrál, konzervatív mezők, Green-, Gauss–Osztrogradszkij- és Stokes-tétel.',
    demo: {
      title: 'Interaktív 3D szemléltetés — Kettős integrál térfogata: ∬ (2x + 3y) dx dy a [0,1]×[0,2] téglalapon',
      spec: {
        kind: 'double_int_3d',
        expr: '2*x + 3*y',
        xRange: [0, 1],
        yRange: [0, 2],
        baseZero: true,
        caption3D: '3D térfogati nézet (forgasd az egérrel!) · ∬_{[0,1]×[0,2]} (2x+3y) dx dy = 8'
      }
    },
    cards: [
      {
        heading: 'Kettős és hármas integrál (Fubini-tétel)',
        items: [
          '<strong>Téglalapon ($D = [a,b]\\times[c,d]$):</strong> $$\\iint_D f(x,y)\\,dx\\,dy = \\int_a^b \\left(\\int_c^d f(x,y)\\,dy\\right)dx = \\int_c^d \\left(\\int_a^b f(x,y)\\,dx\\right)dy.$$ A belső integrálásnál a másik változót konstansnak tekintjük!',
          '<strong>Geometriai jelentés:</strong> $f(x,y)\\ge 0$ esetén a $z=f(x,y)$ felület alatti, $D$ feletti test <strong>térfogata</strong>. Hármas integrál $\\iiint_V \\rho(x,y,z)\\,dV$ pl. tömeget ad meg.',
          '<strong>Polárkoordinátás áttérés:</strong> $x = r\\cos\\varphi,\\; y = r\\sin\\varphi$, a Jacobi-determináns $r$, azaz $dx\\,dy = r\\,dr\\,d\\varphi$!'
        ]
      },
      {
        heading: 'Vektormezők: Divergencia ($\\operatorname{div}$) és Rotáció ($\\operatorname{rot}$)',
        items: [
          'Legyen $\\mathbf{F}(x,y,z) = (P, Q, R)$ differenciálható 3D vektormező.',
          '<strong>Divergencia (skalármező — forráserősség):</strong> $$\\operatorname{div}\\mathbf{F} = \\nabla\\cdot\\mathbf{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}.$$ Ha $\\operatorname{div}\\mathbf{F} = 0$, a mező <strong>forrásmentes</strong> (pl. összenyomhatatlan folyadékáramlás, mágneses tér $\\nabla\\cdot\\mathbf{B}=0$).',
          '<strong>Rotáció (vektormező — örvényesség):</strong> $$\\operatorname{rot}\\mathbf{F} = \\nabla\\times\\mathbf{F} = \\left(\\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z},\\; \\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x},\\; \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right).$$ Ha $\\operatorname{rot}\\mathbf{F} = \\mathbf{0}$ (egyszeresen összefüggő tartományon), akkor $\\mathbf{F}$ <strong>örvénymentes (konzervatív)</strong>, azaz létezik $u$ potenciálfüggvény: $\\mathbf{F} = \\nabla u$!',
          '<strong>Két alapazonosság:</strong> $\\operatorname{rot}(\\nabla u) \\equiv \\mathbf{0}$ és $\\operatorname{div}(\\operatorname{rot}\\mathbf{F}) \\equiv 0$.'
        ]
      },
      {
        heading: 'Vonal- és felületi integrál, Green-, Gauss- és Stokes-tétel',
        items: [
          '<strong>Vonalintegrál (munka):</strong> $\\mathbf{r}(t)\\;(t\\in[a,b])$ görbe mentén $\\int_\\gamma \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot \\mathbf{r}\'(t)\\,dt$. Konzervatív mezőnél ($\\mathbf{F}=\\nabla u$) útfüggetlen: $\\int_A^B \\nabla u\\cdot d\\mathbf{r} = u(B) - u(A)$!',
          '<strong>Green-tétel (síkon):</strong> $\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy$.',
          '<strong>Gauss–Osztrogradszkij (divergencia-) tétel (3D térfogat $\\leftrightarrow$ zárt felület fluxusa):</strong> $$\\iint_{\\partial V} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_V \\operatorname{div}\\mathbf{F}\\,dV.$$',
          '<strong>Stokes-tétel (zárt térgörbe cirkulációja $\\leftrightarrow$ felületi rotáció-fluxus):</strong> $$\\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\operatorname{rot}\\mathbf{F})\\cdot\\mathbf{n}\\,dS.$$'
        ]
      }
    ],
    trap: 'Polárkoordinátáknál soha ne felejtsd el a Jacobi-determinánst ($r\\,dr\\,d\\varphi$)! A rotáció középső ($j$) komponensénél pedig vigyázz az előjelre: $\\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x}$!'
  }
];
