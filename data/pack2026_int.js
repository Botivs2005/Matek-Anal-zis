// ============================================================
// 2026-OS KIEMELT ANYAG — INTEGRÁLSZÁMÍTÁS GYAKORLÓ FELADATSOR (1–7. FEJEZET)
// MIND A 82 FELADAT PONTOS SORRENDBEN a 2026-os integrálás PDF alapján!
// Minden feladat szimbolikus/numerikus ellenőrzéssel + "Új számokkal" gombbal!
// ============================================================

window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.PACK_2026 = window.APP_DATA.PACK_2026 || {};

window.APP_DATA.PACK_2026.int_2026 = {
  id: 'int_2026',
  badge: 'INT',
  date: 'SZE Győr · 2026-os Integrálás Gyakorló',
  title: '2026 Integrálszámítás Gyakorló (1–7. fejezet · 82 feladat)',
  subtitle: 'A teljes 2026-os Integrálszámítás gyakorló feladatsor mind a 7 fejezete (82 feladat, pontos sorrendben, beleértve a 3D kettős integrálokat is). Minden kártyán működik a szimbolikus primitív-ellenőrzés és az „Új számokkal” generálás!',
  chapters: [
    // ---------- 1. EGYSZERŰ HATÁROZATLAN INTEGRÁLOK (12) ----------
    {
      id: 'ich1', num: '1. fejezet', short: '1. Alapintegrálok (12)', title: '1. Egyszerű határozatlan integrálok (a–l)',
      exercises: [
        {
          id: 'i26_1a', num: '1(a)', genKind: 'int_basic', title: 'Polinom integrálása',
          prompt: 'Határozza meg a primitív függvényt! $$\\int (3x^2 - 4x + 5)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^3 - 2*x^2 + 5*x', domain: [-2, 2],
          steps: [{ title: '1. Linearitás és hatvány-alapintegrál', body: '$3\\frac{x^3}{3} - 4\\frac{x^2}{2} + 5x + C = \\mathbf{x^3 - 2x^2 + 5x + C}$.' }]
        },
        {
          id: 'i26_1b', num: '1(b)', genKind: 'int_basic', title: 'Magasabb fokú polinom',
          prompt: 'Határozza meg a primitív függvényt! $$\\int (2x^5 - 3x^3 + x - 7)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^6/3 - 3*x^4/4 + x^2/2 - 7*x', domain: [-1.5, 1.5],
          steps: [{ title: '1. Tagok integrálása', body: '$2\\frac{x^6}{6} - 3\\frac{x^4}{4} + \\frac{x^2}{2} - 7x + C = \\mathbf{\\frac{x^6}{3} - \\frac{3x^4}{4} + \\frac{x^2}{2} - 7x + C}$.' }]
        },
        {
          id: 'i26_1c', num: '1(c)', genKind: 'int_basic', title: 'Gyök és negatív hatvány',
          prompt: 'Határozza meg a primitív függvényt ($x>0$)! $$\\int \\left(\\sqrt{x} + \\frac{2}{x^2}\\right)dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2/3)*x^(3/2) - 2/x', domain: [0.5, 3],
          steps: [{ title: '1. Átírás hatványalakra ($x^{1/2} + 2x^{-2}$)', body: '$\\frac{x^{3/2}}{3/2} + 2\\frac{x^{-1}}{-1} + C = \\mathbf{\\frac{2}{3}x\\sqrt{x} - \\frac{2}{x} + C}$.' }]
        },
        {
          id: 'i26_1d', num: '1(d)', genKind: 'int_basic', title: 'Logaritmus és hatványtört',
          prompt: 'Határozza meg a primitív függvényt ($x>0$)! $$\\int \\left(\\frac{3}{x} - \\frac{4}{x^3}\\right)dx = \\;?$$',
          type: 'antideriv', answerExpr: '3*ln(x) + 2/x^2', domain: [0.5, 3],
          steps: [{ title: '1. Alapintegrálok', body: '$3\\ln|x| - 4\\frac{x^{-2}}{-2} + C = \\mathbf{3\\ln|x| + \\frac{2}{x^2} + C}$.' }]
        },
        {
          id: 'i26_1e', num: '1(e)', genKind: 'int_basic', title: 'Tagokra bontás osztással',
          prompt: 'Határozza meg a primitív függvényt ($x>0$)! $$\\int \\frac{x^3 + 2x^2 - 3}{x^2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^2/2 + 2*x + 3/x', domain: [0.5, 3],
          steps: [{ title: '1. Számláló elosztása $x^2$-tel', body: '$\\int (x + 2 - 3x^{-2})\\,dx = \\mathbf{\\frac{x^2}{2} + 2x + \\frac{3}{x} + C}$.' }]
        },
        {
          id: 'i26_1f', num: '1(f)', genKind: 'int_basic', title: 'Szorzat felbontása',
          prompt: 'Határozza meg a primitív függvényt! $$\\int (x - 2)(x + 3)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^3/3 + x^2/2 - 6*x', domain: [-2, 2],
          steps: [{ title: '1. Zárójelfelbontás', body: '$\\int (x^2 + x - 6)\\,dx = \\mathbf{\\frac{x^3}{3} + \\frac{x^2}{2} - 6x + C}$.', why: 'Szorzatot NEM szabad tényezőnként integrálni! Mindig bontsd fel először!' }]
        },
        {
          id: 'i26_1g', num: '1(g)', genKind: 'int_basic', title: 'Trigonometrikus alapintegrál',
          prompt: 'Határozza meg a primitív függvényt! $$\\int (3\\sin x - 2\\cos x)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-3*cos(x) - 2*sin(x)', domain: [-2, 2],
          steps: [{ title: '1. Szinusz és koszinusz integrálja', body: '$3(-\\cos x) - 2\\sin x + C = \\mathbf{-3\\cos x - 2\\sin x + C}$.' }]
        },
        {
          id: 'i26_1h', num: '1(h)', genKind: 'int_basic', title: 'Exponenciális alapintegrál ($e^x$ és $2^x$)',
          prompt: 'Határozza meg a primitív függvényt! $$\\int (4e^x + 2^x)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '4*exp(x) + 2^x/ln(2)', domain: [-1, 1.5],
          steps: [{ title: '1. $\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$', body: '$\\mathbf{4e^x + \\frac{2^x}{\\ln 2} + C}$.' }]
        },
        {
          id: 'i26_1i', num: '1(i)', genKind: 'int_basic', title: 'Árkusztangens alapintegrál',
          prompt: 'Határozza meg a primitív függvényt! $$\\int \\frac{1}{1 + x^2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'arctan(x)', domain: [-2, 2],
          placeholder: 'pl. arctan(x) vagy arctg(x)',
          steps: [{ title: '1. Alapintegrál', body: '$(\\operatorname{arctg} x)\' = \\frac{1}{1+x^2} \\implies \\mathbf{\\operatorname{arctg} x + C}$.' }]
        },
        {
          id: 'i26_1j', num: '1(j)', genKind: 'int_basic', title: 'Tangens alapintegrál',
          prompt: 'Határozza meg a primitív függvényt! $$\\int \\frac{3}{\\cos^2 x}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '3*tan(x)', domain: [-1, 1],
          placeholder: 'pl. 3*tan(x) vagy 3*tg(x)',
          steps: [{ title: '1. $(\\operatorname{tg} x)\' = 1/\\cos^2 x$', body: '$\\mathbf{3\\operatorname{tg} x + C}$.' }]
        },
        {
          id: 'i26_1k', num: '1(k)', genKind: 'int_basic', title: 'Trigonometrikus azonosság ($\\operatorname{tg}^2 x$)',
          prompt: 'Határozza meg a primitív függvényt! $$\\int \\operatorname{tg}^2 x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'tan(x) - x', domain: [-1, 1],
          steps: [{ title: '1. $1 + \\operatorname{tg}^2 x = \\frac{1}{\\cos^2 x}$', body: '$\\int \\left(\\frac{1}{\\cos^2 x} - 1\\right)dx = \\mathbf{\\operatorname{tg} x - x + C}$.' }]
        },
        {
          id: 'i26_1l', num: '1(l)', genKind: 'int_basic', title: 'Vegyes alapintegrálok',
          prompt: 'Határozza meg a primitív függvényt ($x>0$)! $$\\int \\left(e^x + \\frac{2}{x} + \\frac{3}{1+x^2}\\right)dx = \\;?$$',
          type: 'antideriv', answerExpr: 'exp(x) + 2*ln(x) + 3*arctan(x)', domain: [0.4, 2.2],
          steps: [{ title: '1. Tagok külön integrálása', body: '$\\mathbf{e^x + 2\\ln|x| + 3\\operatorname{arctg} x + C}$.' }]
        }
      ]
    },

    // ---------- 2. LINEÁRIS HELYETTESÍTÉS (12) ----------
    {
      id: 'ich2', num: '2. fejezet', short: '2. Lineáris hely. (12)', title: '2. Lineáris helyettesítés: $\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b)+C$ (a–l)',
      exercises: [
        {
          id: 'i26_2a', num: '2(a)', genKind: 'int_lin_sub', title: 'Lineáris hatvány',
          prompt: 'Határozza meg! $$\\int (3x - 2)^5\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(3*x-2)^6/18', domain: [0.8, 1.8],
          steps: [{ title: '1. $a = 3$', body: '$\\frac{1}{3}\\cdot\\frac{(3x-2)^6}{6} + C = \\mathbf{\\frac{(3x-2)^6}{18} + C}$.' }]
        },
        {
          id: 'i26_2b', num: '2(b)', genKind: 'int_lin_sub', title: 'Lineáris gyök',
          prompt: 'Határozza meg! $$\\int \\sqrt{2x + 5}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2*x+5)^(3/2)/3', domain: [-1.5, 2],
          steps: [{ title: '1. $a = 2$, kitevő $1/2 \\to 3/2$', body: '$\\frac{1}{2}\\cdot\\frac{(2x+5)^{3/2}}{3/2} + C = \\mathbf{\\frac{(2x+5)^{3/2}}{3} + C}$.' }]
        },
        {
          id: 'i26_2c', num: '2(c)', genKind: 'int_lin_sub', title: 'Lineáris tört ($\\ln$)',
          prompt: 'Határozza meg ($4x-3 > 0$)! $$\\int \\frac{1}{4x - 3}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'ln(4*x-3)/4', domain: [1, 3],
          steps: [{ title: '1. $a = 4$', body: '$\\mathbf{\\frac{1}{4}\\ln|4x - 3| + C}$.' }]
        },
        {
          id: 'i26_2d', num: '2(d)', genKind: 'int_lin_sub', title: 'Lineáris negatív hatvány',
          prompt: 'Határozza meg! $$\\int \\frac{5}{(2x + 1)^3}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-5/(4*(2*x+1)^2)', domain: [0.2, 2],
          steps: [{ title: '1. $a = 2$, kitevő $-3 \\to -2$', body: '$\\frac{5}{2}\\cdot\\frac{(2x+1)^{-2}}{-2} + C = \\mathbf{-\\frac{5}{4(2x+1)^2} + C}$.' }]
        },
        {
          id: 'i26_2e', num: '2(e)', genKind: 'int_lin_sub', title: 'Exponenciális lineáris helyettesítés',
          prompt: 'Határozza meg! $$\\int e^{3x - 2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'exp(3*x-2)/3', domain: [-0.5, 1],
          steps: [{ title: '1. $a = 3$', body: '$\\mathbf{\\frac{1}{3}e^{3x-2} + C}$.' }]
        },
        {
          id: 'i26_2f', num: '2(f)', genKind: 'int_lin_sub', title: 'Negatív meredekségű exponenciális',
          prompt: 'Határozza meg! $$\\int 4e^{-2x + 5}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-2*exp(-2*x+5)', domain: [1.5, 3],
          steps: [{ title: '1. $a = -2$', body: '$\\frac{4}{-2}e^{-2x+5} + C = \\mathbf{-2e^{-2x+5} + C}$.' }]
        },
        {
          id: 'i26_2g', num: '2(g)', genKind: 'int_lin_sub', title: 'Szinusz lineáris helyettesítés',
          prompt: 'Határozza meg! $$\\int \\sin(5x + 1)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-cos(5*x+1)/5', domain: [-1, 1],
          steps: [{ title: '1. $a = 5$', body: '$\\mathbf{-\\frac{1}{5}\\cos(5x + 1) + C}$.' }]
        },
        {
          id: 'i26_2h', num: '2(h)', genKind: 'int_lin_sub', title: 'Koszinusz lineáris helyettesítés',
          prompt: 'Határozza meg! $$\\int 3\\cos(2x - 4)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(3/2)*sin(2*x-4)', domain: [-1, 2],
          steps: [{ title: '1. $a = 2$', body: '$\\mathbf{\\frac{3}{2}\\sin(2x - 4) + C}$.' }]
        },
        {
          id: 'i26_2i', num: '2(i)', genKind: 'int_lin_sub', title: '$1/\\cos^2(3x+2)$',
          prompt: 'Határozza meg! $$\\int \\frac{1}{\\cos^2(3x + 2)}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'tan(3*x+2)/3', domain: [-0.9, -0.4],
          steps: [{ title: '1. $a = 3$', body: '$\\mathbf{\\frac{1}{3}\\operatorname{tg}(3x + 2) + C}$.' }]
        },
        {
          id: 'i26_2j', num: '2(j)', genKind: 'int_lin_sub', title: '$\\operatorname{arctg}$ lineáris helyettesítés',
          prompt: 'Határozza meg! $$\\int \\frac{2}{1 + (4x - 1)^2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'arctan(4*x-1)/2', domain: [-1, 2],
          steps: [{ title: '1. $a = 4$', body: '$\\frac{2}{4}\\operatorname{arctg}(4x-1) + C = \\mathbf{\\frac{1}{2}\\operatorname{arctg}(4x-1) + C}$.' }]
        },
        {
          id: 'i26_2k', num: '2(k)', genKind: 'int_lin_sub', title: 'Tangens integrálja',
          prompt: 'Határozza meg ($\\cos(2x+1) > 0$)! $$\\int \\operatorname{tg}(2x + 1)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-ln(cos(2*x+1))/2', domain: [-0.9, -0.1],
          steps: [{ title: '1. $\\int \\operatorname{tg} u\\,du = -\\ln|\\cos u| + C$, $a = 2$', body: '$\\mathbf{-\\frac{1}{2}\\ln|\\cos(2x+1)| + C}$.' }]
        },
        {
          id: 'i26_2l', num: '2(l)', genKind: 'int_lin_sub', title: 'Háromtagú vegyes lineáris',
          prompt: 'Határozza meg ($5x+1 > 0$)! $$\\int \\left(2e^{3x} - 3\\sin(2x) + \\frac{1}{5x + 1}\\right)dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2/3)*exp(3*x) + (3/2)*cos(2*x) + ln(5*x+1)/5', domain: [0.2, 1.2],
          steps: [{ title: '1. Tagok külön lineáris helyettesítéssel', body: '$\\mathbf{\\frac{2}{3}e^{3x} + \\frac{3}{2}\\cos(2x) + \\frac{1}{5}\\ln|5x+1| + C}$.' }]
        }
      ]
    },

    // ---------- 3. HATÁROZOTT INTEGRÁLOK (12) ----------
    {
      id: 'ich3', num: '3. fejezet', short: '3. Határozott (12)', title: '3. Határozott integrálok — Newton–Leibniz (a–l)',
      exercises: [
        {
          id: 'i26_3a', num: '3(a)', genKind: 'int_definite', title: 'Polinom $[0, 2]$-n',
          prompt: 'Számítsa ki a pontos értéket! $$\\int_0^2 (3x^2 - 2x + 1)\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 6 }],
          viz: { kind: 'func_1d', expr: '3*x^2-2*x+1', shadeInterval: [0, 2], xRange: [-0.4, 2.4] },
          steps: [{ title: '1. Newton–Leibniz', body: '$[x^3 - x^2 + x]_0^2 = (8 - 4 + 2) - 0 = \\mathbf{6}$.' }]
        },
        {
          id: 'i26_3b', num: '3(b)', genKind: 'int_definite', title: 'Polinom $[-1, 2]$-n',
          prompt: 'Számítsa ki! $$\\int_{-1}^2 (x^3 - 2x)\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 3 / 4 }],
          viz: { kind: 'func_1d', expr: 'x^3-2*x', shadeInterval: [-1, 2], xRange: [-1.4, 2.4] },
          steps: [{ title: '1. Newton–Leibniz', body: '$\\left[\\frac{x^4}{4} - x^2\\right]_{-1}^2 = (4 - 4) - (\\frac{1}{4} - 1) = \\mathbf{\\frac{3}{4}}$.' }]
        },
        {
          id: 'i26_3c', num: '3(c)', genKind: 'int_definite', title: '$2/\\sqrt{x}$ $[1, 4]$-en',
          prompt: 'Számítsa ki! $$\\int_1^4 \\frac{2}{\\sqrt{x}}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 4 }],
          viz: { kind: 'func_1d', expr: '2/sqrt(x)', shadeInterval: [1, 4], xRange: [0.4, 4.5] },
          steps: [{ title: '1. Newton–Leibniz', body: '$[4\\sqrt{x}]_1^4 = 8 - 4 = \\mathbf{4}$.' }]
        },
        {
          id: 'i26_3d', num: '3(d)', genKind: 'int_definite', title: '$3/x$ $[1, e]$-n',
          prompt: 'Számítsa ki! $$\\int_1^e \\frac{3}{x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 3 }],
          viz: { kind: 'func_1d', expr: '3/x', shadeInterval: [1, Math.E], xRange: [0.4, 3.2] },
          steps: [{ title: '1. Newton–Leibniz', body: '$[3\\ln x]_1^e = 3(1 - 0) = \\mathbf{3}$.' }]
        },
        {
          id: 'i26_3e', num: '3(e)', genKind: 'int_definite', title: 'Trigonometrikus $[0, \\pi/2]$-n',
          prompt: 'Számítsa ki! $$\\int_0^{\\pi/2} (2\\sin x + \\cos x)\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 3 }],
          viz: { kind: 'func_1d', expr: '2*sin(x)+cos(x)', shadeInterval: [0, Math.PI / 2], xRange: [-0.2, 2] },
          steps: [{ title: '1. Newton–Leibniz', body: '$[-2\\cos x + \\sin x]_0^{\\pi/2} = (0 + 1) - (-2 + 0) = \\mathbf{3}$.' }]
        },
        {
          id: 'i26_3f', num: '3(f)', genKind: 'int_definite', title: '$1/\\cos^2 x$ $[0, \\pi/4]$-en',
          prompt: 'Számítsa ki! $$\\int_0^{\\pi/4} \\frac{1}{\\cos^2 x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1 }],
          steps: [{ title: '1. Newton–Leibniz', body: '$[\\operatorname{tg} x]_0^{\\pi/4} = 1 - 0 = \\mathbf{1}$.' }]
        },
        {
          id: 'i26_3g', num: '3(g)', genKind: 'int_definite', title: '$4/(1+x^2)$ $[0, 1]$-en',
          prompt: 'Számítsa ki! $$\\int_0^1 \\frac{4}{1 + x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (írd: `pi`)', val: Math.PI }],
          viz: { kind: 'func_1d', expr: '4/(1+x^2)', shadeInterval: [0, 1], xRange: [-0.3, 1.5] },
          steps: [{ title: '1. Newton–Leibniz', body: '$[4\\operatorname{arctg} x]_0^1 = 4\\cdot\\frac{\\pi}{4} = \\mathbf{\\pi}$.' }]
        },
        {
          id: 'i26_3h', num: '3(h)', genKind: 'int_definite', title: '$e^{3x-6}$ $[0, 2]$-n',
          prompt: 'Számítsa ki! $$\\int_0^2 e^{3x - 6}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`(1-e^(-6))/3`)', val: (1 - Math.exp(-6)) / 3 }],
          steps: [{ title: '1. Lineáris helyettesítés + Newton–Leibniz', body: '$\\left[\\frac{1}{3}e^{3x-6}\\right]_0^2 = \\mathbf{\\frac{1 - e^{-6}}{3}}$.' }]
        },
        {
          id: 'i26_3i', num: '3(i)', genKind: 'int_definite', title: '$(2x+1)^4$ $[0, 1]$-en',
          prompt: 'Számítsa ki! $$\\int_0^1 (2x + 1)^4\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 121 / 5 }],
          steps: [{ title: '1. Lineáris helyettesítés', body: '$\\left[\\frac{(2x+1)^5}{10}\\right]_0^1 = \\frac{243 - 1}{10} = \\mathbf{\\frac{121}{5}}$.' }]
        },
        {
          id: 'i26_3j', num: '3(j)', genKind: 'int_definite', title: '$3\\cos(3x)$ $[0, \\pi/6]$-on',
          prompt: 'Számítsa ki! $$\\int_0^{\\pi/6} 3\\cos(3x)\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1 }],
          steps: [{ title: '1. Newton–Leibniz', body: '$[\\sin(3x)]_0^{\\pi/6} = \\sin(\\pi/2) - 0 = \\mathbf{1}$.' }]
        },
        {
          id: 'i26_3k', num: '3(k)', genKind: 'int_definite', title: '$2/(2x+1)$ $[0, 1]$-en',
          prompt: 'Számítsa ki! $$\\int_0^1 \\frac{2}{2x + 1}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`ln(3)`)', val: Math.log(3) }],
          steps: [{ title: '1. Newton–Leibniz', body: '$[\\ln|2x+1|]_0^1 = \\ln 3 - \\ln 1 = \\mathbf{\\ln 3}$.' }]
        },
        {
          id: 'i26_3l', num: '3(l)', genKind: 'int_definite', title: '$2/(1+4x^2)$ $[0, 1]$-en',
          prompt: 'Számítsa ki! $$\\int_0^1 \\frac{2}{1 + 4x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`arctan(2)`)', val: Math.atan(2) }],
          steps: [{ title: '1. $4x^2 = (2x)^2$', body: '$[\\operatorname{arctg}(2x)]_0^1 = \\mathbf{\\operatorname{arctg} 2}$.' }]
        }
      ]
    },

    // ---------- 4. PARCIÁLIS INTEGRÁLÁS (16: 4.1 a-h + 4.2 a-h) ----------
    {
      id: 'ich4', num: '4. fejezet', short: '4. Parciális (16)', title: '4. Parciális integrálás (4.1 a–h és 4.2 a–h)',
      exercises: [
        {
          id: 'i26_41a', num: '4.1(a)', genKind: 'int_parts_lin', title: '$\\int x e^x\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int x e^x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(x - 1)*exp(x)', domain: [-1.5, 1.5],
          steps: [{ title: '1. $f=x, g\'=e^x$', body: '$x e^x - \\int e^x\\,dx = \\mathbf{(x-1)e^x + C}$.' }]
        },
        {
          id: 'i26_41b', num: '4.1(b)', genKind: 'int_parts_lin', title: '$\\int (2x-3)e^x\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int (2x - 3)e^x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2*x - 5)*exp(x)', domain: [-1.5, 1.5],
          steps: [{ title: '1. $f=2x-3, g\'=e^x$', body: '$(2x-3)e^x - 2e^x + C = \\mathbf{(2x-5)e^x + C}$.' }]
        },
        {
          id: 'i26_41c', num: '4.1(c)', genKind: 'int_parts_lin', title: '$\\int x e^{2x}\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int x e^{2x}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2*x - 1)/4*exp(2*x)', domain: [-1, 1],
          steps: [{ title: '1. $f=x, g\'=e^{2x} \\implies g=\\frac{1}{2}e^{2x}$', body: '$\\frac{x}{2}e^{2x} - \\frac{1}{4}e^{2x} + C = \\mathbf{\\frac{2x-1}{4}e^{2x} + C}$.' }]
        },
        {
          id: 'i26_41d', num: '4.1(d)', genKind: 'int_parts_lin', title: '$\\int x\\sin x\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int x\\sin x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-x*cos(x) + sin(x)', domain: [-2, 2],
          steps: [{ title: '1. $f=x, g\'=\\sin x \\implies g=-\\cos x$', body: '$-x\\cos x + \\int \\cos x\\,dx = \\mathbf{-x\\cos x + \\sin x + C}$.' }]
        },
        {
          id: 'i26_41e', num: '4.1(e)', genKind: 'int_parts_lin', title: '$\\int (3x+1)\\cos x\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int (3x + 1)\\cos x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(3*x+1)*sin(x) + 3*cos(x)', domain: [-2, 2],
          steps: [{ title: '1. $f=3x+1, g\'=\\cos x$', body: '$(3x+1)\\sin x - 3\\int \\sin x\\,dx = \\mathbf{(3x+1)\\sin x + 3\\cos x + C}$.' }]
        },
        {
          id: 'i26_41f', num: '4.1(f)', genKind: 'int_parts_lin', title: '$\\int x\\cos(2x)\\,dx$',
          prompt: 'Határozza meg parciális integrálással! $$\\int x\\cos(2x)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x/2*sin(2*x) + cos(2*x)/4', domain: [-2, 2],
          steps: [{ title: '1. $f=x, g\'=\\cos(2x) \\implies g=\\frac{1}{2}\\sin(2x)$', body: '$\\mathbf{\\frac{x}{2}\\sin(2x) + \\frac{1}{4}\\cos(2x) + C}$.' }]
        },
        {
          id: 'i26_41g', num: '4.1(g)', genKind: 'int_parts_lin', title: 'Határozott: $\\int_0^1 x e^{-x}\\,dx$',
          prompt: 'Számítsa ki parciális integrálással! $$\\int_0^1 x e^{-x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`1 - 2/e`)', val: 1 - 2 / Math.E }],
          viz: { kind: 'func_1d', expr: 'x*exp(-x)', shadeInterval: [0, 1], xRange: [-0.2, 1.5] },
          steps: [{ title: '1. Parciális integrálás $[0,1]$-en', body: '$[-xe^{-x} - e^{-x}]_0^1 = (-2e^{-1}) - (-1) = \\mathbf{1 - \\frac{2}{e}}$.' }]
        },
        {
          id: 'i26_41h', num: '4.1(h)', genKind: 'int_parts_lin', title: 'Határozott: $\\int_0^\\pi x\\sin x\\,dx$',
          prompt: 'Számítsa ki parciális integrálással! $$\\int_0^\\pi x\\sin x\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`pi`)', val: Math.PI }],
          viz: { kind: 'func_1d', expr: 'x*sin(x)', shadeInterval: [0, Math.PI], xRange: [-0.2, 3.4] },
          steps: [{ title: '1. Parciális integrálás $[0,\\pi]$-n', body: '$[-x\\cos x + \\sin x]_0^\\pi = (-\\pi(-1) + 0) - 0 = \\mathbf{\\pi}$.' }]
        },
        {
          id: 'i26_42a', num: '4.2(a)', genKind: 'int_parts_ln', title: '$\\int \\ln x\\,dx$',
          prompt: 'Határozza meg parciális integrálással ($x>0$)! $$\\int \\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x*ln(x) - x', domain: [0.4, 3],
          steps: [{ title: '1. $f=\\ln x, g\'=1$', body: '$x\\ln x - \\int x\\cdot\\frac{1}{x}\\,dx = \\mathbf{x\\ln x - x + C}$.' }]
        },
        {
          id: 'i26_42b', num: '4.2(b)', genKind: 'int_parts_ln', title: '$\\int x\\ln x\\,dx$',
          prompt: 'Határozza meg ($x>0$)! $$\\int x\\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^2/2*ln(x) - x^2/4', domain: [0.4, 3],
          steps: [{ title: '1. $f=\\ln x, g\'=x$', body: '$\\frac{x^2}{2}\\ln x - \\frac{1}{2}\\int x\\,dx = \\mathbf{\\frac{x^2}{2}\\ln x - \\frac{x^2}{4} + C}$.' }]
        },
        {
          id: 'i26_42c', num: '4.2(c)', genKind: 'int_parts_ln', title: '$\\int x^2\\ln x\\,dx$',
          prompt: 'Határozza meg ($x>0$)! $$\\int x^2\\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^3/3*ln(x) - x^3/9', domain: [0.4, 3],
          steps: [{ title: '1. $f=\\ln x, g\'=x^2$', body: '$\\mathbf{\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C}$.' }]
        },
        {
          id: 'i26_42d', num: '4.2(d)', genKind: 'int_parts_ln', title: '$\\int x^4\\ln x\\,dx$',
          prompt: 'Határozza meg ($x>0$)! $$\\int x^4\\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'x^5/5*ln(x) - x^5/25', domain: [0.5, 2],
          steps: [{ title: '1. $f=\\ln x, g\'=x^4$', body: '$\\mathbf{\\frac{x^5}{5}\\ln x - \\frac{x^5}{25} + C}$.' }]
        },
        {
          id: 'i26_42e', num: '4.2(e)', genKind: 'int_parts_ln', title: '$\\int (2x+3)\\ln x\\,dx$',
          prompt: 'Határozza meg ($x>0$)! $$\\int (2x + 3)\\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(x^2+3*x)*ln(x) - x^2/2 - 3*x', domain: [0.5, 3],
          steps: [{ title: '1. $f=\\ln x, g\'=2x+3 \\implies g=x^2+3x$', body: '$(x^2+3x)\\ln x - \\int(x+3)\\,dx = \\mathbf{(x^2+3x)\\ln x - \\frac{x^2}{2} - 3x + C}$.' }]
        },
        {
          id: 'i26_42f', num: '4.2(f)', genKind: 'int_parts_ln', title: '$\\int (3x^2-2x+1)\\ln x\\,dx$',
          prompt: 'Határozza meg ($x>0$)! $$\\int (3x^2 - 2x + 1)\\ln x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(x^3-x^2+x)*ln(x) - x^3/3 + x^2/2 - x', domain: [0.5, 3],
          steps: [{ title: '1. $f=\\ln x, g=x^3-x^2+x$', body: '$(x^3-x^2+x)\\ln x - \\int(x^2-x+1)\\,dx = \\mathbf{(x^3-x^2+x)\\ln x - \\frac{x^3}{3} + \\frac{x^2}{2} - x + C}$.' }]
        },
        {
          id: 'i26_42g', num: '4.2(g)', genKind: 'int_parts_ln', title: 'Határozott: $\\int_1^e x\\ln x\\,dx$',
          prompt: 'Számítsa ki a pontos értéket! $$\\int_1^e x\\ln x\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`(e^2+1)/4`)', val: (Math.E * Math.E + 1) / 4 }],
          steps: [{ title: '1. Newton–Leibniz $[1,e]$-n', body: '$\\left[\\frac{x^2}{2}\\ln x - \\frac{x^2}{4}\\right]_1^e = \\left(\\frac{e^2}{2} - \\frac{e^2}{4}\\right) - \\left(0 - \\frac{1}{4}\\right) = \\mathbf{\\frac{e^2 + 1}{4}}$.' }]
        },
        {
          id: 'i26_42h', num: '4.2(h)', genKind: 'int_parts_ln', title: 'Határozott: $\\int_1^2 x^2\\ln x\\,dx$',
          prompt: 'Számítsa ki a pontos értéket! $$\\int_1^2 x^2\\ln x\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`8/3*ln(2) - 7/9`)', val: (8 / 3) * Math.log(2) - 7 / 9 }],
          steps: [{ title: '1. Newton–Leibniz $[1,2]$-n', body: '$\\left[\\frac{x^3}{3}\\ln x - \\frac{x^3}{9}\\right]_1^2 = \\left(\\frac{8}{3}\\ln 2 - \\frac{8}{9}\\right) - \\left(0 - \\frac{1}{9}\\right) = \\mathbf{\\frac{8}{3}\\ln 2 - \\frac{7}{9}}$.' }]
        }
      ]
    },

    // ---------- 5. INTEGRÁLÁS HELYETTESÍTÉSSEL (12) ----------
    {
      id: 'ich5', num: '5. fejezet', short: '5. Helyettesítés (12)', title: '5. Integrálás $u = g(x)$ helyettesítéssel (a–l)',
      exercises: [
        {
          id: 'i26_5a', num: '5(a)', genKind: 'int_u_sub', title: '$u = x^2 + 1$',
          prompt: 'Határozza meg alkalmas helyettesítéssel! $$\\int 2x(x^2 + 1)^4\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(x^2+1)^5/5', domain: [-1, 1],
          steps: [{ title: '1. $u = x^2+1, du = 2x\\,dx$', body: '$\\int u^4\\,du = \\mathbf{\\frac{(x^2+1)^5}{5} + C}$.' }]
        },
        {
          id: 'i26_5b', num: '5(b)', genKind: 'int_u_sub', title: '$u = x^3 + 2$',
          prompt: 'Határozza meg! $$\\int 3x^2\\sqrt{x^3 + 2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(2/3)*(x^3+2)^(3/2)', domain: [-1, 1.5],
          steps: [{ title: '1. $u = x^3+2, du = 3x^2\\,dx$', body: '$\\int u^{1/2}\\,du = \\mathbf{\\frac{2}{3}(x^3+2)^{3/2} + C}$.' }]
        },
        {
          id: 'i26_5c', num: '5(c)', genKind: 'int_u_sub', title: '$u = x^2 + 4$',
          prompt: 'Határozza meg! $$\\int \\frac{x}{x^2 + 4}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'ln(x^2+4)/2', domain: [-2, 2],
          steps: [{ title: '1. $u = x^2+4, x\\,dx = \\frac{1}{2}du$', body: '$\\frac{1}{2}\\ln(x^2+4) + C$.' }]
        },
        {
          id: 'i26_5d', num: '5(d)', genKind: 'int_u_sub', title: '$u = x^2$',
          prompt: 'Határozza meg! $$\\int x e^{x^2}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'exp(x^2)/2', domain: [-1, 1],
          steps: [{ title: '1. $u = x^2, x\\,dx = \\frac{1}{2}du$', body: '$\\mathbf{\\frac{1}{2}e^{x^2} + C}$.' }]
        },
        {
          id: 'i26_5e', num: '5(e)', genKind: 'int_u_sub', title: '$u = x^2 + 1$ (koszinusz)',
          prompt: 'Határozza meg! $$\\int x\\cos(x^2 + 1)\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'sin(x^2+1)/2', domain: [-1.5, 1.5],
          steps: [{ title: '1. $u = x^2+1$', body: '$\\mathbf{\\frac{1}{2}\\sin(x^2 + 1) + C}$.' }]
        },
        {
          id: 'i26_5f', num: '5(f)', genKind: 'int_u_sub', title: '$u = \\cos x$',
          prompt: 'Határozza meg! $$\\int \\sin x \\cos^3 x\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '-cos(x)^4/4', domain: [-2, 2],
          steps: [{ title: '1. $u = \\cos x, du = -\\sin x\\,dx$', body: '$-\\int u^3\\,du = \\mathbf{-\\frac{\\cos^4 x}{4} + C}$.' }]
        },
        {
          id: 'i26_5g', num: '5(g)', genKind: 'int_u_sub', title: '$u = 2 + \\sin x$',
          prompt: 'Határozza meg! $$\\int \\frac{\\cos x}{2 + \\sin x}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'ln(2 + sin(x))', domain: [-2, 2],
          steps: [{ title: '1. $u = 2+\\sin x, du = \\cos x\\,dx$', body: '$\\mathbf{\\ln(2 + \\sin x) + C}$ ($2+\\sin x \\ge 1 > 0$).' }]
        },
        {
          id: 'i26_5h', num: '5(h)', genKind: 'int_u_sub', title: '$u = 1 + e^x$',
          prompt: 'Határozza meg! $$\\int \\frac{e^x}{1 + e^x}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'ln(1 + exp(x))', domain: [-1.5, 1.5],
          steps: [{ title: '1. $u = 1+e^x, du = e^x\\,dx$', body: '$\\mathbf{\\ln(1 + e^x) + C}$.' }]
        },
        {
          id: 'i26_5i', num: '5(i)', genKind: 'int_u_sub', title: '$u = \\ln x$',
          prompt: 'Határozza meg ($x>0$)! $$\\int \\frac{\\ln x}{x}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: '(ln(x))^2/2', domain: [0.5, 3],
          steps: [{ title: '1. $u = \\ln x, du = \\frac{1}{x}\\,dx$', body: '$\\int u\\,du = \\mathbf{\\frac{(\\ln x)^2}{2} + C}$.' }]
        },
        {
          id: 'i26_5j', num: '5(j)', genKind: 'int_u_sub', title: '$u = e^x$ ($\\operatorname{arctg}$)',
          prompt: 'Határozza meg! $$\\int \\frac{e^x}{1 + e^{2x}}\\,dx = \\;?$$',
          type: 'antideriv', answerExpr: 'arctan(exp(x))', domain: [-1.5, 1.5],
          steps: [{ title: '1. $e^{2x} = (e^x)^2$, $u = e^x$', body: '$\\int \\frac{1}{1+u^2}\\,du = \\mathbf{\\operatorname{arctg}(e^x) + C}$.' }]
        },
        {
          id: 'i26_5k', num: '5(k)', genKind: 'int_u_sub', title: 'Határozott helyettesítés ($u=x^2+5$)',
          prompt: 'Számítsa ki a pontos értéket! $$\\int_0^2 x\\sqrt{x^2 + 5}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`9 - 5*sqrt(5)/3`)', val: 9 - (5 * Math.sqrt(5)) / 3 }],
          viz: { kind: 'func_1d', expr: 'x*sqrt(x^2+5)', shadeInterval: [0, 2], xRange: [-0.2, 2.4] },
          steps: [{ title: '1. $u = x^2+5$, új határok $u(0)=5, u(2)=9$', body: '$\\frac{1}{2}\\int_5^9 u^{1/2}\\,du = \\frac{1}{3}[u^{3/2}]_5^9 = \\frac{27 - 5\\sqrt{5}}{3} = \\mathbf{9 - \\frac{5\\sqrt{5}}{3}}$.' }]
        },
        {
          id: 'i26_5l', num: '5(l)', genKind: 'int_u_sub', title: 'Határozott helyettesítés ($u=\\ln x$)',
          prompt: 'Számítsa ki a pontos értéket! $$\\int_1^e \\frac{(\\ln x)^2}{x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1 / 3 }],
          viz: { kind: 'func_1d', expr: '(ln(x))^2/x', shadeInterval: [1, Math.E], xRange: [0.6, 3.2] },
          steps: [{ title: '1. $u = \\ln x$, határok $0 \\to 1$', body: '$\\int_0^1 u^2\\,du = \\left[\\frac{u^3}{3}\\right]_0^1 = \\mathbf{\\frac{1}{3}}$.' }]
        }
      ]
    },

    // ---------- 6. IMPROPRIUS INTEGRÁLOK (12) ----------
    {
      id: 'ich6', num: '6. fejezet', short: '6. Improprius (12)', title: '6. Improprius integrálok konvergenciája és értéke (a–l)',
      exercises: [
        {
          id: 'i26_6a', num: '6(a)', genKind: 'int_improper', title: '$\\int_1^\\infty \\frac{1}{x^2}\\,dx$',
          prompt: 'Vizsgálja meg és számítsa ki! $$\\int_1^\\infty \\frac{1}{x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1 }],
          viz: { kind: 'func_1d', expr: '1/x^2', shadeInterval: [1, 6], xRange: [0.4, 6.2], yRange: [0, 2] },
          steps: [{ title: '1. Határérték $b\\to\\infty$', body: '$\\lim_{b\\to\\infty} [-1/x]_1^b = 0 + 1 = \\mathbf{1}$ (konvergens!).' }]
        },
        {
          id: 'i26_6b', num: '6(b)', genKind: 'int_improper', title: '$\\int_1^\\infty \\frac{1}{x}\\,dx$ (divergens!)',
          prompt: 'Vizsgálja meg az improprius integrált! $$\\int_1^\\infty \\frac{1}{x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (írd: `inf`)', val: Infinity }],
          steps: [{ title: '1. Divergencia', body: '$\\lim_{b\\to\\infty}[\\ln x]_1^b = \\lim_{b\\to\\infty}\\ln b = \\mathbf{+\\infty}$ (divergens!).' }]
        },
        {
          id: 'i26_6c', num: '6(c)', genKind: 'int_improper', title: '$\\int_0^\\infty 3e^{-2x}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_0^\\infty 3e^{-2x}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1.5 }],
          viz: { kind: 'func_1d', expr: '3*exp(-2*x)', shadeInterval: [0, 4], xRange: [-0.2, 4.2] },
          steps: [{ title: '1. Határérték', body: '$\\lim_{b\\to\\infty} [-\\frac{3}{2}e^{-2x}]_0^b = 0 + \\frac{3}{2} = \\mathbf{\\frac{3}{2}}$.' }]
        },
        {
          id: 'i26_6d', num: '6(d)', genKind: 'int_improper', title: '$\\int_3^\\infty 5e^{-2x+6}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_3^\\infty 5e^{-2x + 6}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 2.5 }],
          steps: [{ title: '1. Határérték', body: '$\\lim_{b\\to\\infty}[-\\frac{5}{2}e^{-2x+6}]_3^b = 0 + \\frac{5}{2}e^0 = \\mathbf{\\frac{5}{2}}$.' }]
        },
        {
          id: 'i26_6e', num: '6(e)', genKind: 'int_improper', title: '$\\int_{-\\infty}^2 e^{3x-6}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_{-\\infty}^2 e^{3x - 6}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 1 / 3 }],
          steps: [{ title: '1. Határérték $a\\to -\\infty$', body: '$\\lim_{a\\to -\\infty}[\\frac{1}{3}e^{3x-6}]_a^2 = \\frac{1}{3} - 0 = \\mathbf{\\frac{1}{3}}$.' }]
        },
        {
          id: 'i26_6f', num: '6(f)', genKind: 'int_improper', title: '$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_0^\\infty \\frac{1}{1 + x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`pi/2`)', val: Math.PI / 2 }],
          viz: { kind: 'func_1d', expr: '1/(1+x^2)', shadeInterval: [0, 6], xRange: [-0.5, 6.5] },
          steps: [{ title: '1. $\\operatorname{arctg}(\\infty) = \\pi/2$', body: '$[\\operatorname{arctg} x]_0^\\infty = \\frac{\\pi}{2} - 0 = \\mathbf{\\frac{\\pi}{2}}$.' }]
        },
        {
          id: 'i26_6g', num: '6(g)', genKind: 'int_improper', title: '$\\int_{-\\infty}^\\infty \\frac{1}{1+9x^2}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_{-\\infty}^\\infty \\frac{1}{1 + 9x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`pi/3`)', val: Math.PI / 3 }],
          steps: [{ title: '1. Bontás $0$-ban + lineáris helyettesítés', body: '$[\\frac{1}{3}\\operatorname{arctg}(3x)]_{-\\infty}^0 + [\\frac{1}{3}\\operatorname{arctg}(3x)]_0^\\infty = \\frac{\\pi}{6} + \\frac{\\pi}{6} = \\mathbf{\\frac{\\pi}{3}}$.' }]
        },
        {
          id: 'i26_6h', num: '6(h)', genKind: 'int_improper', title: 'Másodfajú: $\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx$',
          prompt: 'Vizsgálja meg és számítsa ki! $$\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 2 }],
          viz: { kind: 'func_1d', expr: '1/sqrt(x)', shadeInterval: [0.02, 1], xRange: [-0.1, 1.3], yRange: [0, 6] },
          steps: [{ title: '1. Határérték $a\\to 0^+$', body: '$\\lim_{a\\to 0^+}[2\\sqrt{x}]_a^1 = 2 - 0 = \\mathbf{2}$ (konvergens!).' }]
        },
        {
          id: 'i26_6i', num: '6(i)', genKind: 'int_improper', title: 'Másodfajú: $\\int_0^1 \\frac{1}{x^2}\\,dx$ (divergens!)',
          prompt: 'Vizsgálja meg! $$\\int_0^1 \\frac{1}{x^2}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték (`inf`)', val: Infinity }],
          steps: [{ title: '1. Határérték $a\\to 0^+$', body: '$\\lim_{a\\to 0^+}[-1/x]_a^1 = \\lim_{a\\to 0^+}(-1 + 1/a) = \\mathbf{+\\infty}$ (divergens!).' }]
        },
        {
          id: 'i26_6j', num: '6(j)', genKind: 'int_improper', title: 'Másodfajú: $\\int_0^4 \\frac{1}{\\sqrt{4-x}}\\,dx$',
          prompt: 'Számítsa ki! $$\\int_0^4 \\frac{1}{\\sqrt{4 - x}}\\,dx = \\;?$$',
          type: 'numbers', fields: [{ label: 'Érték', val: 4 }],
          steps: [{ title: '1. Határérték $b\\to 4^-$', body: '$\\lim_{b\\to 4^-}[-2\\sqrt{4-x}]_0^b = 0 + 4 = \\mathbf{4}$ (konvergens!).' }]
        },
        {
          id: 'i26_6k', num: '6(k)', genKind: 'int_improper', title: 'Belső szingularitás: $\\int_{-1}^1 \\frac{1}{x^2}\\,dx$ (CSAPDA!)',
          prompt: 'Vizsgálja meg az $x=0$ belső szingularitású integrált! $$\\int_{-1}^1 \\frac{1}{x^2}\\,dx$$',
          type: 'multipart',
          parts: [{ kind: 'select', label: 'Konvergencia:', val: 'div', options: [{ v: 'div', t: 'Divergens (+∞) — x=0-ban bontani kell!' }, { v: 'conv', t: 'Konvergens, értéke -2' }] }],
          steps: [{ title: '1. Klasszikus vizsgacsapda!', body: 'Ha gondolkodás nélkül Newton–Leibnizt használnál, $[-1/x]_{-1}^1 = -2$ negatív értéket kapnál egy POZITÍV függvényre! Mivel $x=0$-ban nem korlátos, bontani kell: $\\int_{-1}^0 + \\int_0^1 = (+\\infty) + (+\\infty) = \\mathbf{+\\infty}$ (<strong>divergens</strong>!).' }]
        },
        {
          id: 'i26_6l', num: '6(l)', genKind: 'int_improper', title: 'Oszcilláló: $\\int_0^\\infty \\cos x\\,dx$',
          prompt: 'Vizsgálja meg a $\\int_0^\\infty \\cos x\\,dx$ improprius integrált!',
          type: 'multipart',
          parts: [{ kind: 'select', label: 'Konvergencia:', val: 'div', options: [{ v: 'div', t: 'Divergens (sin b határértéke nem létezik)' }, { v: 'conv', t: 'Konvergens, értéke 0' }] }],
          steps: [{ title: '1. Oszcilláció', body: '$\\lim_{b\\to\\infty}[\\sin x]_0^b = \\lim_{b\\to\\infty}\\sin b$ nem létezik $\\implies$ <strong>divergens</strong>.' }]
        }
      ]
    },

    // ---------- 7. KÉTVÁLTOZÓS KETTŐS INTEGRÁLOK (6 — MIND 3D!) ----------
    {
      id: 'ich7', num: '7. fejezet', short: '7. Kettős integrál 3D (6)', title: '7. Kétváltozós függvények kettős integrálja téglalapon (a–f, 3D!)',
      exercises: [
        {
          id: 'i26_7a', num: '7(a)', genKind: 'double_integral', title: 'Kettős integrál: $2x + 3y$ (3D térfogat!)',
          prompt: 'Számítsa ki a kettős integrált! $$\\iint_D (2x + 3y)\\,dx\\,dy, \\qquad D = [0, 1]\\times[0, 2]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 8 }],
          viz: { kind: 'double_int_3d', expr: '2*x + 3*y', rect: [0, 1, 0, 2], xRange: [-0.3, 1.5], yRange: [-0.3, 2.5], zCap: 10 },
          steps: [{ title: '1. Ismételt integrálás (Fubini)', body: 'Belső ($x$): $\\int_0^1 (2x+3y)\\,dx = [x^2+3yx]_0^1 = 1+3y$.<br>Külső ($y$): $\\int_0^2 (1+3y)\\,dy = [y+\\frac{3}{2}y^2]_0^2 = 2+6 = \\mathbf{8}$.' }]
        },
        {
          id: 'i26_7b', num: '7(b)', genKind: 'double_integral', title: 'Kettős integrál: $x^2 + y^2$ (3D!)',
          prompt: 'Számítsa ki! $$\\iint_D (x^2 + y^2)\\,dx\\,dy, \\qquad D = [0, 2]\\times[0, 1]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 10 / 3 }],
          viz: { kind: 'double_int_3d', expr: 'x^2 + y^2', rect: [0, 2, 0, 1], xRange: [-0.3, 2.4], yRange: [-0.3, 1.5], zCap: 7 },
          steps: [{ title: '1. Ismételt integrálás', body: 'Belső ($x$): $[\\frac{x^3}{3}+y^2x]_0^2 = \\frac{8}{3}+2y^2$. Külső ($y$): $[\\frac{8}{3}y+\\frac{2}{3}y^3]_0^1 = \\mathbf{\\frac{10}{3}}$.' }]
        },
        {
          id: 'i26_7c', num: '7(c)', genKind: 'double_integral', title: 'Kettős integrál: $3xy + 2x$ (3D!)',
          prompt: 'Számítsa ki! $$\\iint_D (3xy + 2x)\\,dx\\,dy, \\qquad D = [1, 2]\\times[0, 3]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 117 / 4 }],
          viz: { kind: 'double_int_3d', expr: '3*x*y + 2*x', rect: [1, 2, 0, 3], xRange: [0.5, 2.5], yRange: [-0.3, 3.4], zCap: 25 },
          steps: [{ title: '1. Ismételt integrálás', body: 'Belső ($x$): $[\\frac{3}{2}yx^2 + x^2]_1^2 = \\frac{9}{2}y + 3$. Külső ($y$): $[\\frac{9}{4}y^2 + 3y]_0^3 = \\frac{81}{4} + 9 = \\mathbf{\\frac{117}{4}}$.' }]
        },
        {
          id: 'i26_7d', num: '7(d)', genKind: 'double_integral', title: 'Kettős integrál: $x^2 y + x y^2$ (3D!)',
          prompt: 'Számítsa ki! $$\\iint_D (x^2 y + x y^2)\\,dx\\,dy, \\qquad D = [0, 1]\\times[1, 2]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 5 / 3 }],
          viz: { kind: 'double_int_3d', expr: 'x^2*y + x*y^2', rect: [0, 1, 1, 2], xRange: [-0.3, 1.4], yRange: [0.6, 2.4], zCap: 8 },
          steps: [{ title: '1. Ismételt integrálás', body: 'Belső ($x$): $\\frac{y}{3} + \\frac{y^2}{2}$. Külső ($y$): $[\\frac{y^2}{6} + \\frac{y^3}{6}]_1^2 = \\frac{12}{6} - \\frac{2}{6} = \\mathbf{\\frac{5}{3}}$.' }]
        },
        {
          id: 'i26_7e', num: '7(e)', genKind: 'double_integral', title: 'Kettős integrál: $2x^2 - 3xy + y^2$ (3D!)',
          prompt: 'Számítsa ki! $$\\iint_D (2x^2 - 3xy + y^2)\\,dx\\,dy, \\qquad D = [-1, 1]\\times[0, 2]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 8 }],
          viz: { kind: 'double_int_3d', expr: '2*x^2 - 3*x*y + y^2', rect: [-1, 1, 0, 2], xRange: [-1.4, 1.4], yRange: [-0.3, 2.4], zCap: 12 },
          steps: [{ title: '1. Szimmetria + Fubini', body: 'A $-3xy$ tag páratlan $x$-ben a $[-1,1]$-en, így integrálja $0$! Belső ($x$): $\\frac{4}{3} + 2y^2$. Külső ($y$): $[\\frac{4}{3}y + \\frac{2}{3}y^3]_0^2 = \\frac{8}{3} + \\frac{16}{3} = \\mathbf{8}$.' }]
        },
        {
          id: 'i26_7f', num: '7(f)', genKind: 'double_integral', title: 'Kettős integrál: $(x + y)^2$ (3D!)',
          prompt: 'Számítsa ki! $$\\iint_D (x + y)^2\\,dx\\,dy, \\qquad D = [0, 1]\\times[0, 2]$$',
          type: 'numbers', fields: [{ label: 'Kettős integrál', val: 16 / 3 }],
          viz: { kind: 'double_int_3d', expr: '(x + y)^2', rect: [0, 1, 0, 2], xRange: [-0.3, 1.4], yRange: [-0.3, 2.4], zCap: 10 },
          steps: [{ title: '1. Négyzet felbontása és Fubini', body: '$(x+y)^2 = x^2+2xy+y^2$. Belső ($x$): $\\frac{1}{3} + y + y^2$. Külső ($y$): $[\\frac{y}{3}+\\frac{y^2}{2}+\\frac{y^3}{3}]_0^2 = \\frac{2}{3} + 2 + \\frac{8}{3} = \\mathbf{\\frac{16}{3}}$.' }]
        }
      ]
    }
  ]
};
