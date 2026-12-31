// ============================================================
// MATH ENGINE: Exact Rational Arithmetic, Safe Symbolic Expression Parser
// & Analysis Answer Verifier (SZE Győr — Matematikai Analízis)
// ============================================================

function gcdInt(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}

class Frac {
  constructor(n, d = 1) {
    if (d === 0) throw new Error('Div0');
    if (d < 0) { n = -n; d = -d; }
    const g = gcdInt(n, d);
    this.n = Math.round(n / g);
    this.d = Math.round(d / g);
  }
  add(o) { o = o instanceof Frac ? o : new Frac(o); return new Frac(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = o instanceof Frac ? o : new Frac(o); return new Frac(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = o instanceof Frac ? o : new Frac(o); return new Frac(this.n * o.n, this.d * o.d); }
  div(o) { o = o instanceof Frac ? o : new Frac(o); return new Frac(this.n * o.d, this.d * o.n); }
  neg() { return new Frac(-this.n, this.d); }
  abs() { return new Frac(Math.abs(this.n), this.d); }
  val() { return this.n / this.d; }
  toTex() {
    if (this.d === 1) return `${this.n}`;
    if (this.n < 0) return `-\\frac{${-this.n}}{${this.d}}`;
    return `\\frac{${this.n}}{${this.d}}`;
  }
  toStr() { return this.d === 1 ? `${this.n}` : `${this.n}/${this.d}`; }
}

function randChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function randNonZero(a, b) {
  let x = 0;
  while (x === 0) x = randInt(a, b);
  return x;
}
function shuffleWithIdx(options, correctIdx) {
  const tagged = options.map((txt, idx) => ({ txt, ok: idx === correctIdx }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return { options: tagged.map(t => t.txt), correct: tagged.findIndex(t => t.ok) };
}

function fmtSigned(n, isFirst = false) {
  if (isFirst) return `${n}`;
  return n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`;
}
function fmtTerm(c, varStr, isFirst = false) {
  if (c === 0) return '';
  const absC = Math.abs(c);
  const coeff = (absC === 1 && varStr) ? '' : String(absC);
  if (isFirst) return (c < 0 ? '-' : '') + coeff + varStr;
  return (c < 0 ? ' - ' : ' + ') + coeff + varStr;
}
function fmtFracTerm(f, varStr, isFirst = false) {
  if (f.n === 0) return '';
  const neg = f.n < 0;
  const absF = f.abs();
  const cStr = (absF.n === 1 && absF.d === 1 && varStr) ? '' : absF.toTex();
  if (isFirst) return (neg ? '-' : '') + cStr + varStr;
  return (neg ? ' - ' : ' + ') + cStr + varStr;
}

// ============================================================
// SAFE RECURSIVE-DESCENT MATH EXPRESSION EVALUATOR
// Supports: numbers, fractions, pi, e, inf, -inf, x, y, t, n,
// sin, cos, tan, tg, ctg, arcsin, arccos, arctg, arctan,
// ln, log, exp, sqrt, cbrt, abs, implicit multiplication, +C stripping
// ============================================================
function normalizeMathInput(raw, stripC = false) {
  if (raw === null || raw === undefined) return '';
  let s = String(raw).trim();
  if (!s) return '';
  s = s.replace(/−/g, '-').replace(/–/g, '-').replace(/·/g, '*').replace(/×/g, '*').replace(/÷/g, '/').replace(/:/g, '/');
  s = s.replace(/π/g, 'pi').replace(/∞/g, 'inf');
  // Replace Hungarian decimal comma ONLY when between digits
  s = s.replace(/(\d),(\d)/g, '$1.$2');
  // Strip trailing "+ C" or "+ c" for antiderivatives
  if (stripC) {
    s = s.replace(/[+-]\s*[cC]\s*$/, '').trim();
  }
  // Replace √(...) and √num/var
  s = s.replace(/√\(([^)]+)\)/g, 'sqrt($1)');
  s = s.replace(/√([0-9]+(?:\.[0-9]+)?|[a-zA-Z])/g, 'sqrt($1)');
  // Convert |...| to abs(...)
  let guard = 0;
  while (s.includes('|') && guard++ < 8) {
    s = s.replace(/\|([^|]+)\|/g, 'abs($1)');
  }
  s = s.replace(/\s+/g, '');
  return s;
}

function tokenizeMath(s) {
  const tokens = [];
  let i = 0;
  const FUNCS = new Set([
    'sin', 'cos', 'tan', 'tg', 'cot', 'ctg',
    'arcsin', 'asin', 'arccos', 'acos', 'arctan', 'arctg', 'atan',
    'sinh', 'cosh', 'tanh', 'ln', 'log', 'log10', 'exp', 'sqrt', 'cbrt', 'abs'
  ]);
  const CONSTS = new Set(['pi', 'inf', 'vegtelen']);

  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      if (j < s.length && (s[j] === 'e' || s[j] === 'E') && /[+-0-9]/.test(s[j + 1] || '')) {
        // Scientific notation like 1e-4 (only if followed by digits or +/-digits)
        const mSci = s.slice(j).match(/^[eE][+-]?\d+/);
        if (mSci) j += mSci[0].length;
      }
      tokens.push({ type: 'num', val: parseFloat(s.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      // Match longest known function/constant first, otherwise split single-letter variables (e.g. xy -> x, y; 2ex -> 2, e, x)
      let matched = null;
      const rem = s.slice(i).toLowerCase();
      for (const fn of ['arcsin', 'arccos', 'arctan', 'arctg', 'log10', 'sinh', 'cosh', 'tanh', 'sqrt', 'cbrt', 'asin', 'acos', 'atan', 'sin', 'cos', 'tan', 'cot', 'ctg', 'exp', 'abs', 'log', 'tg', 'ln']) {
        if (rem.startsWith(fn) && (s[i + fn.length] === '(' || !/[a-zA-Z]/.test(s[i + fn.length] || ''))) {
          matched = { type: 'fn', val: fn, len: fn.length };
          break;
        }
      }
      if (!matched) {
        for (const cn of ['vegtelen', 'inf', 'pi']) {
          if (rem.startsWith(cn)) {
            matched = { type: 'const', val: cn, len: cn.length };
            break;
          }
        }
      }
      if (matched) {
        tokens.push({ type: matched.type, val: matched.val });
        i += matched.len;
      } else {
        // Single variable or constant 'e'
        const v = ch.toLowerCase();
        if (v === 'e') tokens.push({ type: 'const', val: 'e' });
        else tokens.push({ type: 'var', val: v });
        i++;
      }
      continue;
    }
    if ('+-*/^()'.includes(ch)) {
      tokens.push({ type: 'op', val: ch });
      i++;
      continue;
    }
    return null; // unexpected char
  }

  // Insert implicit multiplication tokens where appropriate:
  // (num | var | const | ')') followed by (var | const | fn | '(')
  const out = [];
  for (let k = 0; k < tokens.length; k++) {
    const cur = tokens[k];
    if (out.length > 0) {
      const prev = out[out.length - 1];
      const prevEndsAtom = prev.type === 'num' || prev.type === 'var' || prev.type === 'const' || (prev.type === 'op' && prev.val === ')');
      const curStartsAtom = cur.type === 'num' || cur.type === 'var' || cur.type === 'const' || cur.type === 'fn' || (cur.type === 'op' && cur.val === '(');
      if (prevEndsAtom && curStartsAtom) {
        out.push({ type: 'op', val: '*' });
      }
    }
    out.push(cur);
  }
  return out;
}

function evalMathExpr(raw, vars = {}, stripC = false) {
  if (typeof raw === 'number') return raw;
  const s = normalizeMathInput(raw, stripC);
  if (!s) return NaN;
  const low = s.toLowerCase();
  if (low === 'inf' || low === '+inf' || low === 'vegtelen' || low === '+vegtelen') return Infinity;
  if (low === '-inf' || low === '-vegtelen') return -Infinity;

  const tokens = tokenizeMath(s);
  if (!tokens || tokens.length === 0) return NaN;

  let pos = 0;
  function peek() { return tokens[pos]; }

  function parseExpr() {
    let val = parseTerm();
    while (pos < tokens.length && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
      const op = tokens[pos++].val;
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm() {
    let val = parseUnary();
    while (pos < tokens.length && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
      const op = tokens[pos++].val;
      const rhs = parseUnary();
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  }

  function parseUnary() {
    if (pos < tokens.length && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
      const op = tokens[pos++].val;
      const inner = parseUnary();
      return op === '-' ? -inner : inner;
    }
    return parsePower();
  }

  function parsePower() {
    let base = parsePrimary();
    if (pos < tokens.length && peek().type === 'op' && peek().val === '^') {
      pos++;
      const exp = parseUnary(); // right-associative and allows e^-2, 2^-3, -x^2 = -(x^2)
      if (base < 0 && !Number.isInteger(exp)) {
        // Handle odd integer denominators like (-8)^(1/3)
        const inv = 1 / exp;
        if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.abs(Math.round(inv)) % 2 === 1) {
          base = -Math.pow(-base, exp);
        } else {
          base = NaN;
        }
      } else {
        base = Math.pow(base, exp);
      }
    }
    return base;
  }

  function applyFunc(fn, x) {
    switch (fn) {
      case 'sin': return Math.sin(x);
      case 'cos': return Math.cos(x);
      case 'tan': case 'tg': return Math.tan(x);
      case 'cot': case 'ctg': return 1 / Math.tan(x);
      case 'arcsin': case 'asin': return Math.asin(x);
      case 'arccos': case 'acos': return Math.acos(x);
      case 'arctan': case 'arctg': case 'atan': return Math.atan(x);
      case 'sinh': return Math.sinh(x);
      case 'cosh': return Math.cosh(x);
      case 'tanh': return Math.tanh(x);
      case 'ln': case 'log': return x > 0 ? Math.log(x) : NaN;
      case 'log10': return x > 0 ? Math.log10(x) : NaN;
      case 'exp': return Math.exp(x);
      case 'sqrt': return x >= -1e-12 ? Math.sqrt(Math.max(0, x)) : NaN;
      case 'cbrt': return Math.cbrt(x);
      case 'abs': return Math.abs(x);
      default: return NaN;
    }
  }

  function parsePrimary() {
    if (pos >= tokens.length) return NaN;
    const t = tokens[pos];
    if (t.type === 'num') { pos++; return t.val; }
    if (t.type === 'const') {
      pos++;
      if (t.val === 'pi') return Math.PI;
      if (t.val === 'e') return Math.E;
      if (t.val === 'inf' || t.val === 'vegtelen') return Infinity;
      return NaN;
    }
    if (t.type === 'var') {
      pos++;
      if (Object.prototype.hasOwnProperty.call(vars, t.val)) return vars[t.val];
      return NaN;
    }
    if (t.type === 'fn') {
      pos++;
      let arg;
      if (pos < tokens.length && peek().type === 'op' && peek().val === '(') {
        pos++;
        arg = parseExpr();
        if (pos >= tokens.length || peek().type !== 'op' || peek().val !== ')') return NaN;
        pos++;
      } else {
        arg = parsePower(); // allow sin x, ln x, cos 2x
      }
      return applyFunc(t.val, arg);
    }
    if (t.type === 'op' && t.val === '(') {
      pos++;
      const val = parseExpr();
      if (pos >= tokens.length || peek().type !== 'op' || peek().val !== ')') return NaN;
      pos++;
      return val;
    }
    return NaN;
  }

  const res = parseExpr();
  if (pos !== tokens.length) return NaN;
  return res;
}

function parseNum(raw) {
  return evalMathExpr(raw, {});
}

const TOL = 1.8e-2;
function eqNum(a, b, tol = TOL) {
  if (b === Infinity) return a === Infinity;
  if (b === -Infinity) return a === -Infinity;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)) + 1e-6;
}

// Compile a string expression into a fast callable JS evaluator for plotting
function compileExpr1D(exprStr) {
  const s = normalizeMathInput(exprStr, false);
  const tokens = tokenizeMath(s);
  if (!tokens) return null;
  return (x) => evalMathExpr(exprStr, { x });
}

function compileExpr2D(exprStr) {
  const s = normalizeMathInput(exprStr, false);
  const tokens = tokenizeMath(s);
  if (!tokens) return null;
  return (x, y) => evalMathExpr(exprStr, { x, y });
}

// Verify 1D symbolic function f_user(x) == f_expected(x) over sample points
function verifyExpr1D(userStr, expectedExprOrFn, domain = [0.6, 2.4], upToConstant = false) {
  if (!userStr || !String(userStr).trim()) return { ok: false, reason: 'empty' };
  const expectedFn = typeof expectedExprOrFn === 'function'
    ? expectedExprOrFn
    : (x) => evalMathExpr(expectedExprOrFn, { x }, upToConstant);

  const [a, b] = domain;
  const pts = [0.09, 0.21, 0.34, 0.48, 0.61, 0.74, 0.86, 0.94].map(t => a + t * (b - a));
  const diffs = [];
  let validCount = 0;

  for (const x of pts) {
    const expVal = expectedFn(x);
    if (!Number.isFinite(expVal)) continue;
    const uVal = evalMathExpr(userStr, { x }, upToConstant);
    if (!Number.isFinite(uVal)) return { ok: false, reason: 'parse' };
    diffs.push(uVal - expVal);
    validCount++;
  }
  if (validCount < 4) return { ok: false, reason: 'domain' };

  if (upToConstant) {
    // Indefinite integral: u(x) - F(x) must be constant across all test points!
    const mean = diffs.reduce((s, d) => s + d, 0) / diffs.length;
    const maxDev = Math.max(...diffs.map(d => Math.abs(d - mean)));
    const scale = Math.max(1, ...pts.map(x => Math.abs(expectedFn(x)) || 0));
    return { ok: maxDev <= 1.5e-2 * scale + 1e-4, reason: maxDev <= 1.5e-2 * scale + 1e-4 ? 'ok' : 'mismatch' };
  } else {
    for (let i = 0; i < diffs.length; i++) {
      const expVal = expectedFn(pts[i]);
      if (Math.abs(diffs[i]) > 1.8e-2 * Math.max(1, Math.abs(expVal)) + 1e-4) {
        return { ok: false, reason: 'mismatch' };
      }
    }
    return { ok: true, reason: 'ok' };
  }
}

// ============================================================
// SMART ANALYSIS ANSWER VERIFIER
// Supports: numbers, expr, antideriv, threshold_n, gradient_dir, multipart
// ============================================================
function verifyAnswer(ex, userVal) {
  const type = ex.type;

  if (type === 'numbers') {
    const fields = ex.fields;
    if (!Array.isArray(userVal) || userVal.length !== fields.length) {
      return { ok: false, msg: 'Töltsd ki az összes mezőt!' };
    }
    const bad = [];
    for (let i = 0; i < fields.length; i++) {
      const f = fields[i];
      const u = userVal[i];
      if (f.minValid !== undefined) {
        // Accept any integer >= minValid (e.g. epsilon-N threshold!)
        if (!Number.isFinite(u) || Math.floor(u) !== u || u < f.minValid) bad.push(i);
      } else if (f.upperBound !== undefined) {
        // Guaranteed upper bound for Taylor error: must be >= exactError and <= maxAcceptable
        if (!Number.isFinite(u) || u < f.exactError * 0.99 || u > f.maxAcceptable) bad.push(i);
      } else {
        if (!eqNum(u, f.val, f.tol || TOL)) bad.push(i);
      }
    }
    if (bad.length === 0) return { ok: true, msg: 'Tökéletes! Minden érték helyes.' };
    return {
      ok: false, badIndices: bad,
      msg: `${fields.length - bad.length}/${fields.length} mező helyes. Ellenőrizd a pirossal jelölt mezőket (tört, sqrt, pi, e, inf is használható)!`
    };
  }

  if (type === 'expr' || type === 'antideriv') {
    const res = verifyExpr1D(userVal, ex.answerExpr, ex.domain || [0.7, 2.3], type === 'antideriv');
    if (res.ok) {
      return {
        ok: true,
        msg: type === 'antideriv'
          ? 'Tökéletes primitív függvény! (Az additív +C konstanstól függetlenül ellenőrizve.)'
          : 'Tökéletes! A megadott képlet pontosan megegyezik a helyes függvénnyel.'
      };
    }
    if (res.reason === 'empty') return { ok: false, msg: 'Írj be egy matematikai kifejezést x változóval!' };
    if (res.reason === 'parse') return { ok: false, msg: 'Nem sikerült értelmezni a kifejezést. Példa szintaxis: 2*x*e^(-x), ln(x^2+1), (1/3)*sin(3x).' };
    return { ok: false, msg: 'A megadott képlet nem ekvivalens a helyes megoldással. Tipp: nyisd meg a Lépésről lépésre levezetést!' };
  }

  if (type === 'multipart') {
    const parts = ex.parts;
    const bad = [];
    const hints = [];
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const u = userVal[i];
      if (p.kind === 'num') {
        const val = parseNum(u);
        if (p.minValid !== undefined) {
          if (!Number.isFinite(val) || Math.round(val) !== val || val < p.minValid) {
            bad.push(i);
            if (Number.isFinite(val) && val < p.minValid) hints.push(`A megadott N = ${val} túl kicsi (legalább ${p.minValid} kell)!`);
          }
        } else if (p.upperBound) {
          if (!Number.isFinite(val) || val < p.exactErr * 0.99 || val > p.maxAllowed) {
            bad.push(i);
            if (Number.isFinite(val) && val < p.exactErr) hints.push('A garantált felső becslés nem lehet kisebb a tényleges hibánál!');
          }
        } else if (!eqNum(val, p.val, p.tol || TOL)) {
          bad.push(i);
        }
      } else if (p.kind === 'select') {
        if (String(u) !== String(p.val)) bad.push(i);
      } else if (p.kind === 'expr' || p.kind === 'antideriv') {
        const r = verifyExpr1D(u, p.answerExpr, p.domain || [0.7, 2.3], p.kind === 'antideriv');
        if (!r.ok) bad.push(i);
      } else if (p.kind === 'vec2') {
        const vx = parseNum(u && u[0]), vy = parseNum(u && u[1]);
        if (!eqNum(vx, p.val[0], p.tol || TOL) || !eqNum(vy, p.val[1], p.tol || TOL)) bad.push(i);
      } else if (p.kind === 'dir2') {
        // Accepts ANY positive scalar multiple of p.val (so both normalized unit vector and raw +/-gradient work!)
        const vx = parseNum(u && u[0]), vy = parseNum(u && u[1]);
        const nU = Math.hypot(vx, vy), nE = Math.hypot(p.val[0], p.val[1]);
        if (!Number.isFinite(nU) || nU < 1e-8) {
          bad.push(i);
        } else {
          const cosAng = (vx * p.val[0] + vy * p.val[1]) / (nU * nE);
          if (cosAng < 0.996) bad.push(i); // within ~5 degrees, same positive direction
        }
      }
    }
    if (bad.length === 0) {
      return { ok: true, msg: 'Tökéletes! Minden részfeladat helyes!' };
    }
    const extra = hints.length ? ' ' + hints[0] : '';
    return {
      ok: false, badParts: bad,
      msg: `${parts.length - bad.length}/${parts.length} részfeladat helyes.${extra} Ellenőrizd a pirossal jelölt mezőket!`
    };
  }

  return { ok: false, msg: 'Ismeretlen feladattípus.' };
}

// ============================================================
// MATH RENDERER (KaTeX + Comprehensive Offline Fallback)
// ============================================================
function texToFallbackHtml(tex, display) {
  let s = tex;
  s = s.replace(/\\begin\{(?:p|v|b)?matrix\}([\s\S]*?)\\end\{(?:p|v|b)?matrix\}/g, (_, body) => {
    const rows = body.trim().split(/\\\\/).map(r => '<tr>' + r.split('&').map(c => `<td>${texToFallbackHtml(c.trim(), false)}</td>`).join('') + '</tr>').join('');
    return `<table class="fb-mat">${rows}</table>`;
  });
  for (let pass = 0; pass < 4; pass++) {
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="fb-frac"><span class="fb-num">$1</span><span class="fb-den">$2</span></span>');
  }
  s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, '<sup>$1</sup>√($2)');
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
  const repl = [
    [/\\mathbb\{R\}/g, 'ℝ'], [/\\mathbb\{N\}/g, 'ℕ'], [/\\mathbb\{Z\}/g, 'ℤ'], [/\\mathbb\{Q\}/g, 'ℚ'],
    [/\\mathcal\{D\}/g, '𝒟'], [/\\mathcal\{R\}/g, 'ℛ'],
    [/\\operatorname\{([^}]+)\}/g, '$1'], [/\\text\{([^}]+)\}/g, '$1'], [/\\mathbf\{([^}]+)\}/g, '<b>$1</b>'],
    [/\\lim/g, 'lim'], [/\\iint/g, '∬'], [/\\iiint/g, '∭'], [/\\oint/g, '∮'], [/\\int/g, '∫'],
    [/\\sum/g, '∑'], [/\\prod/g, '∏'], [/\\infty/g, '∞'], [/\\nabla/g, '∇'], [/\\partial/g, '∂'],
    [/\\varepsilon/g, 'ε'], [/\\epsilon/g, 'ε'], [/\\xi/g, 'ξ'], [/\\delta/g, 'δ'], [/\\Delta/g, 'Δ'],
    [/\\alpha/g, 'α'], [/\\beta/g, 'β'], [/\\gamma/g, 'γ'], [/\\omega/g, 'ω'], [/\\varphi/g, 'φ'], [/\\phi/g, 'φ'], [/\\pi/g, 'π'], [/\\lambda/g, 'λ'],
    [/\\forall/g, '∀'], [/\\exists/g, '∃'], [/\\in/g, '∈'], [/\\notin/g, '∉'], [/\\setminus/g, '\\'], [/\\cup/g, '∪'], [/\\cap/g, '∩'], [/\\subset/g, '⊂'],
    [/\\langle/g, '⟨'], [/\\rangle/g, '⟩'], [/\\cdot/g, '·'], [/\\times/g, '×'],
    [/\\pm/g, '±'], [/\\mp/g, '∓'], [/\\neq/g, '≠'], [/\\le/g, '≤'], [/\\ge/g, '≥'], [/\\approx/g, '≈'],
    [/\\implies/g, '⇒'], [/\\Rightarrow/g, '⇒'], [/\\iff/g, '⇔'], [/\\to/g, '→'], [/\\mapsto/g, '↦'],
    [/\\parallel/g, '∥'], [/\\perp/g, '⊥'], [/\\dots/g, '…'], [/\\cdots/g, '⋯'],
    [/\\ln/g, 'ln'], [/\\log/g, 'log'], [/\\sin/g, 'sin'], [/\\cos/g, 'cos'], [/\\tan/g, 'tg'], [/\\operatorname\{tg\}/g, 'tg'],
    [/\\quad/g, '  '], [/\\qquad/g, '   '], [/\\;/g, ' '], [/\\,/g, ' '],
    [/\\left/g, ''], [/\\right/g, ''], [/\\\{/g, '{'], [/\\\}/g, '}'], [/\\\|/g, '‖']
  ];
  for (const [re, to] of repl) s = s.replace(re, to);
  s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9\*T+\-])/g, '<sup>$1</sup>');
  s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');
  s = s.replace(/\{([^{}]+)\}/g, '$1');
  return display ? `<span class="math-fb math-fb-block">${s}</span>` : `<span class="math-fb">${s}</span>`;
}

function renderMathIn(el) {
  if (!el) return;
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
      return;
    } catch (e) {}
  }
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let n;
  while ((n = walk.nextNode())) {
    if (n.nodeValue && n.nodeValue.includes('$')) nodes.push(n);
  }
  for (const node of nodes) {
    const html = node.nodeValue
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => texToFallbackHtml(m, true))
      .replace(/\$([^$]+?)\$/g, (_, m) => texToFallbackHtml(m, false));
    if (html !== node.nodeValue) {
      const span = document.createElement('span');
      span.innerHTML = html;
      node.parentNode.replaceChild(span, node);
    }
  }
}

// ============================================================
// INLINE EXAM-STYLE SVG GRAPH RENDERER FOR SIN / COS READING PROBLEMS
// Draws a crisp SZE ZH TikZ-style coordinate plane with exact 1-period curve
// ============================================================
function renderTrigGraphSVG(spec) {
  const { fn, xStart, xEnd, yMin, yMax, xStartLabel, xEndLabel } = spec;
  const W = 440, H = 235;
  const padL = 44, padR = 30, padT = 24, padB = 34;

  // Ensure origin (0, 0) is comfortably inside the viewport so both axes show cleanly
  const spanX = Math.max(1e-6, xEnd - xStart);
  const spanY = Math.max(1e-6, yMax - yMin);
  const vxMin = Math.min(0, xStart) - spanX * 0.14;
  const vxMax = Math.max(0, xEnd) + spanX * 0.16;
  const vyMin = Math.min(0, yMin) - spanY * 0.16;
  const vyMax = Math.max(0, yMax) + spanY * 0.18;

  const sx = x => padL + ((x - vxMin) / (vxMax - vxMin)) * (W - padL - padR);
  const sy = y => H - padB - ((y - vyMin) / (vyMax - vyMin)) * (H - padT - padB);

  const x0 = sx(0), y0 = sy(0);
  const xS = sx(xStart), xE = sx(xEnd);
  const yLo = sy(yMin), yHi = sy(yMax);

  // Sample 180 smooth points on [xStart, xEnd]
  const N = 180;
  let d = '';
  for (let i = 0; i <= N; i++) {
    const t = xStart + (i / N) * (xEnd - xStart);
    const val = fn(t);
    const px = sx(t).toFixed(2), py = sy(val).toFixed(2);
    d += (i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`);
  }

  const fmtTick = v => {
    if (Math.abs(v) < 1e-9) return '0';
    return Number.isInteger(v) ? String(v) : String(+v.toFixed(2));
  };
  const lblS = xStartLabel || fmtTick(xStart);
  const lblE = xEndLabel || fmtTick(xEnd);
  const lblMin = fmtTick(yMin);
  const lblMax = fmtTick(yMax);

  // Place x-tick labels below axis (avoid colliding with y-axis if xStart or xEnd == 0)
  const xSOff = Math.abs(xStart) < 1e-6 ? -11 : 0;
  const xEOff = Math.abs(xEnd) < 1e-6 ? 11 : 0;
  // Place y-tick labels to the left of y-axis
  const yMinOff = Math.abs(yMin) < 1e-6 ? 12 : 4;
  const yMaxOff = Math.abs(yMax) < 1e-6 ? -6 : 4;

  // Optional subtle dashed horizontal guides at yMin & yMax across [xStart, xEnd]
  return `
    <div class="trig-svg-box">
      <svg viewBox="0 0 ${W} ${H}" class="trig-svg" role="img" aria-label="Szinusz vagy koszinusz függvény grafikonja egy perióduson">
        <!-- Subtle horizontal guide lines for yMin and yMax -->
        <line x1="${Math.min(x0, xS).toFixed(1)}" y1="${yHi.toFixed(1)}" x2="${Math.max(x0, xE).toFixed(1)}" y2="${yHi.toFixed(1)}" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="4 4"/>
        <line x1="${Math.min(x0, xS).toFixed(1)}" y1="${yLo.toFixed(1)}" x2="${Math.max(x0, xE).toFixed(1)}" y2="${yLo.toFixed(1)}" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="4 4"/>
        <!-- Subtle vertical end-of-period drop guides -->
        <line x1="${xS.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${xS.toFixed(1)}" y2="${sy(fn(xStart)).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="${xE.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${xE.toFixed(1)}" y2="${sy(fn(xEnd)).toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="3 3"/>

        <!-- Axes -->
        <line x1="${padL - 10}" y1="${y0.toFixed(1)}" x2="${W - padR + 12}" y2="${y0.toFixed(1)}" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3"/>
        <polygon points="${W - padR + 15},${y0.toFixed(1)} ${W - padR + 7},${(y0 - 3.5).toFixed(1)} ${W - padR + 7},${(y0 + 3.5).toFixed(1)}" fill="currentColor" fill-opacity="0.65"/>
        <line x1="${x0.toFixed(1)}" y1="${H - padB + 10}" x2="${x0.toFixed(1)}" y2="${padT - 10}" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3"/>
        <polygon points="${x0.toFixed(1)},${padT - 14} ${(x0 - 3.5).toFixed(1)},${padT - 6} ${(x0 + 3.5).toFixed(1)},${padT - 6}" fill="currentColor" fill-opacity="0.65"/>

        <!-- Axis labels -->
        <text x="${W - padR + 6}" y="${(y0 - 9).toFixed(1)}" fill="currentColor" font-family="Georgia, 'Source Serif 4', serif" font-style="italic" font-size="14">x</text>
        <text x="${(x0 + 10).toFixed(1)}" y="${padT + 2}" fill="currentColor" font-family="Georgia, 'Source Serif 4', serif" font-style="italic" font-size="14">y</text>

        <!-- X ticks -->
        <line x1="${xS.toFixed(1)}" y1="${(y0 - 4).toFixed(1)}" x2="${xS.toFixed(1)}" y2="${(y0 + 4).toFixed(1)}" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2"/>
        <text x="${(xS + xSOff).toFixed(1)}" y="${(y0 + 19).toFixed(1)}" text-anchor="middle" fill="currentColor" font-family="'IBM Plex Mono', monospace" font-size="12.5" font-weight="600">${lblS}</text>

        <line x1="${xE.toFixed(1)}" y1="${(y0 - 4).toFixed(1)}" x2="${xE.toFixed(1)}" y2="${(y0 + 4).toFixed(1)}" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2"/>
        <text x="${(xE + xEOff).toFixed(1)}" y="${(y0 + 19).toFixed(1)}" text-anchor="middle" fill="currentColor" font-family="'IBM Plex Mono', monospace" font-size="12.5" font-weight="600">${lblE}</text>

        <!-- Y ticks (yMax & yMin) -->
        <line x1="${(x0 - 4).toFixed(1)}" y1="${yHi.toFixed(1)}" x2="${(x0 + 4).toFixed(1)}" y2="${yHi.toFixed(1)}" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2"/>
        <text x="${(x0 - 8).toFixed(1)}" y="${(yHi + yMaxOff).toFixed(1)}" text-anchor="end" fill="currentColor" font-family="'IBM Plex Mono', monospace" font-size="12.5" font-weight="600">${lblMax}</text>

        <line x1="${(x0 - 4).toFixed(1)}" y1="${yLo.toFixed(1)}" x2="${(x0 + 4).toFixed(1)}" y2="${yLo.toFixed(1)}" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.2"/>
        <text x="${(x0 - 8).toFixed(1)}" y="${(yLo + yMinOff).toFixed(1)}" text-anchor="end" fill="currentColor" font-family="'IBM Plex Mono', monospace" font-size="12.5" font-weight="600">${lblMin}</text>

        <!-- Exact 1-period curve -->
        <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  `;
}
