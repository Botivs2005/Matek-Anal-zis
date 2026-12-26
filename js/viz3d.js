// ============================================================
// INTERACTIVE 3D & 2D MATHEMATICAL ANALYSIS VISUALIZER ENGINE
// + Subtle Animated Mathematical Background Canvas
// ============================================================

const ACTIVE_VIZ = new Map(); // canvasId -> { draw, setMode, resetCam, mode }

function getVizPalette() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return dark ? {
    bg: '#14161B',
    grid: 'rgba(255,255,255,0.065)',
    axis: 'rgba(237,235,230,0.48)',
    axisLabel: '#B9B6AE',
    ink: '#EDEBE6',
    muted: '#9C9990',
    primary: '#7FA8E6',
    primaryFill: 'rgba(127,168,230,0.22)',
    secondary: '#E67E8A',
    secondaryFill: 'rgba(230,126,138,0.20)',
    ok: '#5EC295',
    okFill: 'rgba(94,194,149,0.22)',
    warn: '#DFB06A',
    warnFill: 'rgba(223,176,106,0.22)',
    wire: 'rgba(237,235,230,0.16)',
    surfaceLow: [46, 92, 160],
    surfaceMid: [58, 158, 146],
    surfaceHigh: [223, 176, 106],
    domainBad: 'rgba(230,126,138,0.14)',
    domainOk: 'rgba(94,194,149,0.13)'
  } : {
    bg: '#FAF9F6',
    grid: 'rgba(22,22,20,0.065)',
    axis: 'rgba(22,22,20,0.42)',
    axisLabel: '#57534E',
    ink: '#161614',
    muted: '#78746B',
    primary: '#1C3D6E',
    primaryFill: 'rgba(28,61,110,0.15)',
    secondary: '#9E2A38',
    secondaryFill: 'rgba(158,42,56,0.15)',
    ok: '#1B5E42',
    okFill: 'rgba(27,94,66,0.16)',
    warn: '#A66312',
    warnFill: 'rgba(166,99,18,0.16)',
    wire: 'rgba(22,22,20,0.16)',
    surfaceLow: [34, 72, 128],
    surfaceMid: [44, 128, 108],
    surfaceHigh: [198, 126, 42],
    domainBad: 'rgba(142,36,48,0.11)',
    domainOk: 'rgba(27,94,66,0.11)'
  };
}

function lerpColor(c1, c2, t) {
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return [r, g, b];
}

function heightColor(t, pal, alpha = 0.84) {
  const clamped = Math.max(0, Math.min(1, t));
  const rgb = clamped < 0.5
    ? lerpColor(pal.surfaceLow, pal.surfaceMid, clamped * 2)
    : lerpColor(pal.surfaceMid, pal.surfaceHigh, (clamped - 0.5) * 2);
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;
}

// ============================================================
// SUBTLE ANIMATED MATHEMATICAL BACKGROUND CANVAS
// Draws gentle, slowly evolving damped sine / Taylor waves & drifting tangent points
// ============================================================
function initBgAnimation() {
  const cvs = document.getElementById('bg-anim-canvas');
  if (!cvs) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cvs.getContext('2d');
  let W = 0, H = 0, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  function frame() {
    t += 0.0045;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.clearRect(0, 0, W, H);

    // 3 ultra-subtle flowing analytic wave ribbons in the background
    const waveStroke = dark ? 'rgba(130, 168, 224, 0.075)' : 'rgba(28, 61, 110, 0.055)';
    const waveStroke2 = dark ? 'rgba(94, 194, 149, 0.065)' : 'rgba(27, 94, 66, 0.045)';
    const dotCol = dark ? 'rgba(223, 176, 106, 0.16)' : 'rgba(28, 61, 110, 0.12)';

    const bands = [
      { yBase: H * 0.22, amp: 34, freq: 0.0052, speed: 1.0, col: waveStroke },
      { yBase: H * 0.56, amp: 44, freq: 0.0038, speed: -0.75, col: waveStroke2 },
      { yBase: H * 0.84, amp: 28, freq: 0.0064, speed: 0.6, col: waveStroke }
    ];

    for (let b = 0; b < bands.length; b++) {
      const bd = bands[b];
      ctx.beginPath();
      ctx.strokeStyle = bd.col;
      ctx.lineWidth = 1.4;
      for (let x = 0; x <= W; x += 18) {
        const env = 0.65 + 0.35 * Math.sin(x * 0.002 + t * 0.6 + b);
        const y = bd.yBase + Math.sin(x * bd.freq + t * bd.speed + b * 2.1) * bd.amp * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Sliding tangent point + tiny tangent segment on the wave
      const px = ((t * 58 * (b === 1 ? -1 : 1) + b * 410) % (W + 120) + (W + 120)) % (W + 120) - 60;
      const envP = 0.65 + 0.35 * Math.sin(px * 0.002 + t * 0.6 + b);
      const py = bd.yBase + Math.sin(px * bd.freq + t * bd.speed + b * 2.1) * bd.amp * envP;
      const slope = Math.cos(px * bd.freq + t * bd.speed + b * 2.1) * bd.amp * bd.freq * envP;
      ctx.strokeStyle = dotCol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px - 28, py - 28 * slope);
      ctx.lineTo(px + 28, py + 28 * slope);
      ctx.stroke();
      ctx.fillStyle = dotCol;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ============================================================
// 3D CAMERA & PRIMITIVES
// ============================================================
function create3DCamera(yaw = 0.68, pitch = 0.48, scale = 34) {
  return { yaw, pitch, scale, cx: 0, cy: 0 };
}

function project3D(p, cam) {
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const x1 = p[0] * cy - p[1] * sy;
  const y1 = p[0] * sy + p[1] * cy;
  const z1 = p[2];
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  return { x: cam.cx + x1 * cam.scale, y: cam.cy - z2 * cam.scale, depth: y2 };
}

function draw3DAxes(ctx, cam, pal, extent = 3.6, labels = ['x', 'y', 'z']) {
  ctx.save();
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  const gMax = Math.ceil(extent);
  for (let i = -gMax; i <= gMax; i++) {
    const a1 = project3D([i, -gMax, 0], cam), b1 = project3D([i, gMax, 0], cam);
    ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
    const a2 = project3D([-gMax, i, 0], cam), b2 = project3D([gMax, i, 0], cam);
    ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
  }
  const axes = [
    { from: [-extent, 0, 0], to: [extent * 1.15, 0, 0], lbl: labels[0] },
    { from: [0, -extent, 0], to: [0, extent * 1.15, 0], lbl: labels[1] },
    { from: [0, 0, -extent * 0.65], to: [0, 0, extent * 0.95], lbl: labels[2] }
  ];
  ctx.strokeStyle = pal.axis;
  ctx.fillStyle = pal.axisLabel;
  ctx.font = '600 12px "IBM Plex Mono", monospace';
  ctx.lineWidth = 1.3;
  for (const ax of axes) {
    const p0 = project3D(ax.from, cam), p1 = project3D(ax.to, cam);
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
    ctx.fillText(ax.lbl, p1.x + 5, p1.y + 4);
  }
  ctx.restore();
}

function draw3DArrow(ctx, a, b, cam, color, width = 2.4, label = '') {
  const pa = project3D(a, cam), pb = project3D(b, cam);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
  const ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
  const hl = 8.5;
  ctx.beginPath();
  ctx.moveTo(pb.x, pb.y);
  ctx.lineTo(pb.x - hl * Math.cos(ang - 0.36), pb.y - hl * Math.sin(ang - 0.36));
  ctx.lineTo(pb.x - hl * Math.cos(ang + 0.36), pb.y - hl * Math.sin(ang + 0.36));
  ctx.closePath();
  ctx.fill();
  if (label) {
    ctx.font = '600 11.5px "IBM Plex Mono", monospace';
    ctx.fillText(label, pb.x + 6, pb.y - 4);
  }
  ctx.restore();
}

function draw3DPoint(ctx, p, cam, color, label = '', radius = 5.5) {
  const pp = project3D(p, cam);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(pp.x, pp.y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  if (label) {
    ctx.font = '600 11.5px "IBM Plex Mono", monospace';
    ctx.fillStyle = color;
    ctx.fillText(label, pp.x + 8, pp.y - 6);
  }
  ctx.restore();
}

function drawVizCaption(ctx, W, H, pal, text) {
  ctx.save();
  ctx.fillStyle = pal.bg;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(0, H - 26, W, 26);
  ctx.globalAlpha = 1;
  ctx.font = '500 11px "IBM Plex Mono", monospace';
  ctx.fillStyle = pal.muted;
  ctx.fillText(text, 12, H - 9);
  ctx.restore();
}

// ============================================================
// 3D SURFACE RENDERER FOR z = f(x, y) (Painter's Algorithm + Domain Clipping)
// ============================================================
function draw3DSurface(ctx, W, H, pal, cam, spec) {
  const fn = typeof spec.fn === 'function' ? spec.fn : compileExpr2D(spec.expr);
  if (!fn) return;
  const xMin = spec.xRange ? spec.xRange[0] : -3.5;
  const xMax = spec.xRange ? spec.xRange[1] : 3.5;
  const yMin = spec.yRange ? spec.yRange[0] : -3.5;
  const yMax = spec.yRange ? spec.yRange[1] : 3.5;
  const N = spec.gridN || 26;
  const xMid = (xMin + xMax) / 2, yMid = (yMin + yMax) / 2;
  const span = Math.max(xMax - xMin, yMax - yMin, 1);
  const normXY = 6.2 / span;

  // Sample grid & compute robust z range (clamping singular spikes cleanly)
  const zVals = [];
  const finiteZ = [];
  const zCap = spec.zCap || 12;

  for (let i = 0; i <= N; i++) {
    const row = [];
    const x = xMin + (i / N) * (xMax - xMin);
    for (let j = 0; j <= N; j++) {
      const y = yMin + (j / N) * (yMax - yMin);
      let z = NaN;
      try {
        if (!spec.domainCheck || spec.domainCheck(x, y)) {
          const v = fn(x, y);
          if (Number.isFinite(v) && Math.abs(v) <= zCap * 2.5) {
            const vc = Math.max(-zCap, Math.min(zCap, v));
            z = vc;
            finiteZ.push(vc);
          }
        }
      } catch (e) {}
      row.push({ x, y, z });
    }
    zVals.push(row);
  }

  finiteZ.sort((a, b) => a - b);
  let zLow = finiteZ.length ? finiteZ[Math.floor(finiteZ.length * 0.04)] : -2;
  let zHigh = finiteZ.length ? finiteZ[Math.floor(finiteZ.length * 0.96)] : 2;
  if (Math.abs(zHigh - zLow) < 0.25) { zLow -= 1; zHigh += 1; }
  const zMid = (zLow + zHigh) / 2;
  const normZ = 3.2 / (zHigh - zLow);

  const toWorld = (x, y, z) => [(x - xMid) * normXY, (y - yMid) * normXY, (z - zMid) * normZ];
  const zBaseWorld = spec.baseZero ? (0 - zMid) * normZ : -1.9;

  draw3DAxes(ctx, cam, pal, 3.3, ['x', 'y', 'z']);

  // Build quad list & sort back-to-front by camera depth
  const quads = [];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const p00 = zVals[i][j], p10 = zVals[i + 1][j], p11 = zVals[i + 1][j + 1], p01 = zVals[i][j + 1];
      if (!Number.isFinite(p00.z) || !Number.isFinite(p10.z) || !Number.isFinite(p11.z) || !Number.isFinite(p01.z)) continue;
      // Avoid vertical wall artifacts across poles/asymptotes
      const zJump = Math.max(Math.abs(p00.z - p10.z), Math.abs(p10.z - p11.z), Math.abs(p11.z - p01.z), Math.abs(p01.z - p00.z));
      if (zJump > (zHigh - zLow) * 0.72) continue;

      const c00 = project3D(toWorld(p00.x, p00.y, p00.z), cam);
      const c10 = project3D(toWorld(p10.x, p10.y, p10.z), cam);
      const c11 = project3D(toWorld(p11.x, p11.y, p11.z), cam);
      const c01 = project3D(toWorld(p01.x, p01.y, p01.z), cam);
      const avgDepth = (c00.depth + c10.depth + c11.depth + c01.depth) * 0.25;
      const avgZ = (p00.z + p10.z + p11.z + p01.z) * 0.25;
      const t = (avgZ - zLow) / (zHigh - zLow);
      quads.push({ pts: [c00, c10, c11, c01], depth: avgDepth, t });
    }
  }

  // Optional 3D volume side walls for double integrals
  if (spec.showVolume) {
    const drawSide = (ptsTop) => {
      for (let k = 0; k < ptsTop.length - 1; k++) {
        const a = ptsTop[k], b = ptsTop[k + 1];
        if (!Number.isFinite(a.z) || !Number.isFinite(b.z)) continue;
        const p1 = project3D(toWorld(a.x, a.y, 0), cam);
        const p2 = project3D(toWorld(b.x, b.y, 0), cam);
        const p3 = project3D(toWorld(b.x, b.y, b.z), cam);
        const p4 = project3D(toWorld(a.x, a.y, a.z), cam);
        quads.push({
          pts: [p1, p2, p3, p4],
          depth: (p1.depth + p2.depth + p3.depth + p4.depth) * 0.25,
          customFill: pal.primaryFill,
          customStroke: pal.primary
        });
      }
    };
    drawSide(zVals[0]);
    drawSide(zVals[N]);
    drawSide(zVals.map(r => r[0]));
    drawSide(zVals.map(r => r[N]));
  }

  quads.sort((a, b) => a.depth - b.depth);

  ctx.save();
  for (const q of quads) {
    ctx.beginPath();
    ctx.moveTo(q.pts[0].x, q.pts[0].y);
    ctx.lineTo(q.pts[1].x, q.pts[1].y);
    ctx.lineTo(q.pts[2].x, q.pts[2].y);
    ctx.lineTo(q.pts[3].x, q.pts[3].y);
    ctx.closePath();
    ctx.fillStyle = q.customFill || heightColor(q.t, pal, 0.80);
    ctx.fill();
    ctx.strokeStyle = q.customStroke || pal.wire;
    ctx.lineWidth = q.customStroke ? 0.9 : 0.65;
    ctx.stroke();
  }
  ctx.restore();

  // Draw highlighted point P, tangent plane, and gradient arrows!
  if (spec.pointP) {
    const [px, py] = spec.pointP;
    const pz = Number.isFinite(fn(px, py)) ? fn(px, py) : 0;
    const wP = toWorld(px, py, pz);
    const wBase = toWorld(px, py, zMid + zBaseWorld / normZ);

    // Vertical drop line from P to base
    const pTop = project3D(wP, cam), pBot = project3D([wP[0], wP[1], 0], cam);
    ctx.save();
    ctx.strokeStyle = pal.muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(pTop.x, pTop.y); ctx.lineTo(pBot.x, pBot.y); ctx.stroke();
    ctx.restore();

    if (spec.grad) {
      const [gx, gy] = spec.grad;
      const gLen = Math.hypot(gx, gy) || 1;
      const ux = gx / gLen, uy = gy / gLen;
      const arrowLen = 1.45;
      // Tangent plane patch at P
      const d = 0.65 / normXY;
      const corners = [[-d, -d], [d, -d], [d, d], [-d, d]].map(([dx, dy]) =>
        project3D(toWorld(px + dx, py + dy, pz + gx * dx + gy * dy), cam)
      );
      ctx.save();
      ctx.fillStyle = pal.warnFill;
      ctx.strokeStyle = pal.warn;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(corners[0].x, corners[0].y);
      for (let k = 1; k < 4; k++) ctx.lineTo(corners[k].x, corners[k].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Steepest ascent (∇f) and descent (-∇f) arrows on the base plane z=0
      const baseOrigin = [wP[0], wP[1], 0];
      draw3DArrow(ctx, baseOrigin, [wP[0] + ux * arrowLen, wP[1] + uy * arrowLen, 0], cam, pal.ok, 2.5, '+∇f (max nő)');
      draw3DArrow(ctx, baseOrigin, [wP[0] - ux * arrowLen, wP[1] - uy * arrowLen, 0], cam, pal.secondary, 2.5, '-∇f (max csökken)');
    }
    draw3DPoint(ctx, wP, cam, pal.warn, `P(${px},${py})`, 6);
  }

  // Draw critical points (min / max / saddle)
  if (spec.critPoints && spec.critPoints.length) {
    for (const cp of spec.critPoints) {
      const cz = Number.isFinite(cp.z) ? cp.z : fn(cp.x, cp.y);
      if (!Number.isFinite(cz) || Math.abs(cz) > zCap) continue;
      const col = cp.kind === 'min' ? pal.ok : (cp.kind === 'max' ? pal.secondary : pal.warn);
      const tag = cp.label || `${cp.kind === 'min' ? 'MIN' : cp.kind === 'max' ? 'MAX' : 'NYEREG'}(${cp.x},${cp.y})`;
      draw3DPoint(ctx, toWorld(cp.x, cp.y, cz), cam, col, tag, 6);
    }
  }

  const caption = spec.caption3D || '3D felület (húzd az egérrel a forgatáshoz, görgővel nagyíthatsz) · Szín: z-magasság';
  drawVizCaption(ctx, W, H, pal, caption);
}

// ============================================================
// 2D TOP-DOWN DOMAIN & CONTOUR MAP (for 2-variable functions!)
// ============================================================
function draw2DDomainContour(ctx, W, H, pal, spec) {
  const fn = typeof spec.fn === 'function' ? spec.fn : compileExpr2D(spec.expr);
  if (!fn) return;
  const padL = 44, padR = 24, padT = 20, padB = 38;
  const xMin = spec.xRange ? spec.xRange[0] : -5;
  const xMax = spec.xRange ? spec.xRange[1] : 5;
  const yMin = spec.yRange ? spec.yRange[0] : -5;
  const yMax = spec.yRange ? spec.yRange[1] : 5;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const sx = x => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = y => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  // Shade domain valid/invalid cells
  const nx = 68, ny = 48;
  const cw = plotW / nx, ch = plotH / ny;
  for (let i = 0; i < nx; i++) {
    const x = xMin + ((i + 0.5) / nx) * (xMax - xMin);
    for (let j = 0; j < ny; j++) {
      const y = yMin + ((j + 0.5) / ny) * (yMax - yMin);
      let ok = true;
      if (spec.domainCheck) ok = spec.domainCheck(x, y);
      else ok = Number.isFinite(fn(x, y));
      ctx.fillStyle = ok ? pal.domainOk : pal.domainBad;
      ctx.fillRect(padL + i * cw, padT + plotH - (j + 1) * ch, cw + 0.6, ch + 0.6);
    }
  }

  // Grid & Axes
  ctx.save();
  ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
  const xStep = Math.max(1, Math.round((xMax - xMin) / 8));
  const yStep = Math.max(1, Math.round((yMax - yMin) / 6));
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    ctx.beginPath(); ctx.moveTo(sx(x), padT); ctx.lineTo(sx(x), H - padB); ctx.stroke();
  }
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += yStep) {
    ctx.beginPath(); ctx.moveTo(padL, sy(y)); ctx.lineTo(W - padR, sy(y)); ctx.stroke();
  }
  ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.4;
  if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(padL, sy(0)); ctx.lineTo(W - padR, sy(0)); ctx.stroke(); }
  if (xMin <= 0 && xMax >= 0) { ctx.beginPath(); ctx.moveTo(sx(0), padT); ctx.lineTo(sx(0), H - padB); ctx.stroke(); }

  // Point P + Gradient half-plane separator line + vectors
  if (spec.pointP) {
    const [px, py] = spec.pointP;
    const cx = sx(px), cy = sy(py);
    if (spec.grad) {
      const [gx, gy] = spec.grad;
      const len = Math.hypot(gx, gy) || 1;
      const ux = gx / len, uy = gy / len;
      // Tangent line perpendicular to gradient: gx*(x-px) + gy*(y-py) = 0
      const tx = -uy, ty = ux;
      ctx.strokeStyle = pal.warn; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - tx * 120, cy + ty * 120);
      ctx.lineTo(cx + tx * 120, cy - ty * 120);
      ctx.stroke();
      ctx.setLineDash([]);

      // +grad (increase) and -grad (decrease) arrows
      const draw2DArrow = (dx, dy, col, lbl) => {
        const ex = cx + dx * 62, ey = cy - dy * 62;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
        const a = Math.atan2(ey - cy, ex - cx);
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 9 * Math.cos(a - 0.35), ey - 9 * Math.sin(a - 0.35));
        ctx.lineTo(ex - 9 * Math.cos(a + 0.35), ey - 9 * Math.sin(a + 0.35));
        ctx.closePath(); ctx.fill();
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.fillText(lbl, ex + 6, ey - 5);
      };
      draw2DArrow(ux, uy, pal.ok, '+∇f (nő)');
      draw2DArrow(-ux, -uy, pal.secondary, '-∇f (csökken)');
    }
    ctx.fillStyle = pal.warn;
    ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = pal.ink; ctx.font = '600 11.5px "IBM Plex Mono", monospace';
    ctx.fillText(`P(${px},${py})`, cx + 8, cy - 7);
  }

  if (spec.critPoints) {
    for (const cp of spec.critPoints) {
      const col = cp.kind === 'min' ? pal.ok : (cp.kind === 'max' ? pal.secondary : pal.warn);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(sx(cp.x), sy(cp.y), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(cp.label || `(${cp.x},${cp.y})`, sx(cp.x) + 7, sy(cp.y) - 6);
    }
  }
  ctx.restore();
  drawVizCaption(ctx, W, H, pal, '2D felülnézet: zöld = értelmezési tartomány (D_f), piros = kizárt rész · Szaggatott: szintvonal érintője');
}

// ============================================================
// 1-VARIABLE FUNCTION PLOTTER (2D Analytic + 3D Interactive Ribbon / Solid of Revolution!)
// ============================================================
function draw1DFunction2D(ctx, W, H, pal, spec) {
  const fn = typeof spec.fn === 'function' ? spec.fn : compileExpr1D(spec.expr);
  if (!fn) return;
  const padL = 48, padR = 24, padT = 22, padB = 40;
  const xMin = spec.xRange ? spec.xRange[0] : -5;
  const xMax = spec.xRange ? spec.xRange[1] : 5;
  const plotW = W - padL - padR, plotH = H - padT - padB;

  const N = 260;
  const samples = [];
  const finiteY = [];
  const yCap = spec.yCap || 30;
  for (let i = 0; i <= N; i++) {
    const x = xMin + (i / N) * (xMax - xMin);
    let y = NaN;
    try {
      const v = fn(x);
      if (Number.isFinite(v) && Math.abs(v) <= yCap) { y = v; finiteY.push(v); }
    } catch (e) {}
    samples.push({ x, y });
  }

  let yMin, yMax;
  if (spec.yRange) {
    [yMin, yMax] = spec.yRange;
  } else {
    finiteY.sort((a, b) => a - b);
    yMin = finiteY.length ? Math.min(0, finiteY[Math.floor(finiteY.length * 0.03)]) : -4;
    yMax = finiteY.length ? Math.max(0, finiteY[Math.floor(finiteY.length * 0.97)]) : 4;
    const pad = Math.max(0.6, (yMax - yMin) * 0.16);
    yMin -= pad; yMax += pad;
  }

  const sx = x => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = y => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  ctx.save();
  // Clip to plot box
  ctx.beginPath(); ctx.rect(padL, padT, plotW, plotH); ctx.clip();

  // Grid
  ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
  const xTick = Math.max(0.5, Math.round((xMax - xMin) / 8 * 2) / 2);
  const yTick = Math.max(0.5, Math.round((yMax - yMin) / 6 * 2) / 2);
  for (let x = Math.ceil(xMin / xTick) * xTick; x <= xMax; x += xTick) {
    ctx.beginPath(); ctx.moveTo(sx(x), padT); ctx.lineTo(sx(x), padT + plotH); ctx.stroke();
  }
  for (let y = Math.ceil(yMin / yTick) * yTick; y <= yMax; y += yTick) {
    ctx.beginPath(); ctx.moveTo(padL, sy(y)); ctx.lineTo(padL + plotW, sy(y)); ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.4;
  if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(padL, sy(0)); ctx.lineTo(padL + plotW, sy(0)); ctx.stroke(); }
  if (xMin <= 0 && xMax >= 0) { ctx.beginPath(); ctx.moveTo(sx(0), padT); ctx.lineTo(sx(0), padT + plotH); ctx.stroke(); }

  // Shaded Integral Area (single curve or between f and g)
  if (spec.shadeInterval) {
    const [a, b] = spec.shadeInterval;
    const gFn = spec.fn2 ? (typeof spec.fn2 === 'function' ? spec.fn2 : compileExpr1D(spec.fn2)) : () => 0;
    ctx.fillStyle = pal.primaryFill;
    ctx.beginPath();
    const M = 100;
    for (let i = 0; i <= M; i++) {
      const x = a + (i / M) * (b - a);
      const y = fn(x);
      if (i === 0) ctx.moveTo(sx(x), sy(y));
      else ctx.lineTo(sx(x), sy(y));
    }
    for (let i = M; i >= 0; i--) {
      const x = a + (i / M) * (b - a);
      const y = gFn(x);
      ctx.lineTo(sx(x), sy(y));
    }
    ctx.closePath();
    ctx.fill();
  }

  // Asymptotes (vertical & horizontal)
  if (spec.vAsym) {
    ctx.strokeStyle = pal.secondary; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
    for (const xv of spec.vAsym) {
      ctx.beginPath(); ctx.moveTo(sx(xv), padT); ctx.lineTo(sx(xv), padT + plotH); ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  if (spec.hAsym) {
    ctx.strokeStyle = pal.warn; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
    for (const yh of spec.hAsym) {
      ctx.beginPath(); ctx.moveTo(padL, sy(yh)); ctx.lineTo(padL + plotW, sy(yh)); ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  // Helper to plot any continuous curve safely (breaking across jumps/poles)
  const plotCurve = (f, color, width = 2.4, dashed = false) => {
    ctx.strokeStyle = color; ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([6, 4]);
    ctx.beginPath();
    let started = false, prevY = null;
    for (let i = 0; i <= N; i++) {
      const x = xMin + (i / N) * (xMax - xMin);
      let y = NaN;
      try { y = f(x); } catch (e) {}
      if (!Number.isFinite(y) || Math.abs(y) > yCap * 2 || (prevY !== null && Math.abs(y - prevY) > (yMax - yMin) * 0.75)) {
        started = false; prevY = null; continue;
      }
      if (!started) { ctx.moveTo(sx(x), sy(y)); started = true; }
      else ctx.lineTo(sx(x), sy(y));
      prevY = y;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  };

  // Optional envelope curves (damped oscillation)
  if (spec.envelopes) {
    for (const ef of spec.envelopes) {
      const fEnv = typeof ef === 'function' ? ef : compileExpr1D(ef);
      if (fEnv) plotCurve(fEnv, pal.muted, 1.3, true);
    }
  }

  // Main curve f(x)
  plotCurve(fn, pal.primary, 2.6, false);

  // Secondary curve (Taylor polynomial / tangent line / g(x) / inverse)
  if (spec.fn2) {
    const f2 = typeof spec.fn2 === 'function' ? spec.fn2 : compileExpr1D(spec.fn2);
    if (f2) plotCurve(f2, pal.secondary, 2.2, !!spec.fn2Dashed);
  }
  if (spec.fn3) {
    const f3 = typeof spec.fn3 === 'function' ? spec.fn3 : compileExpr1D(spec.fn3);
    if (f3) plotCurve(f3, pal.ok, 1.8, true);
  }

  // Highlighted points (extrema, inflection, tangent point, evaluation point)
  if (spec.points) {
    for (const pt of spec.points) {
      const col = pt.color === 'ok' ? pal.ok : (pt.color === 'err' ? pal.secondary : pal.warn);
      const px = sx(pt.x), py = sy(pt.y);
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.bg; ctx.lineWidth = 1.6; ctx.stroke();
      if (pt.label) {
        ctx.fillStyle = col; ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.fillText(pt.label, px + 7, py - 7);
      }
    }
  }
  ctx.restore();

  // Axis tick labels outside clip
  ctx.save();
  ctx.fillStyle = pal.axisLabel;
  ctx.font = '500 10px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  for (let x = Math.ceil(xMin / xTick) * xTick; x <= xMax; x += xTick) {
    if (Math.abs(x) < 1e-6) continue;
    ctx.fillText(String(Math.round(x * 10) / 10), sx(x), padT + plotH + 13);
  }
  ctx.textAlign = 'right';
  for (let y = Math.ceil(yMin / yTick) * yTick; y <= yMax; y += yTick) {
    if (Math.abs(y) < 1e-6) continue;
    ctx.fillText(String(Math.round(y * 10) / 10), padL - 6, sy(y) + 3);
  }
  ctx.restore();

  drawVizCaption(ctx, W, H, pal, spec.caption || '2D függvénygrafikon · Kattints a „3D nézet” gombra térbeli forgatáshoz!');
}

// 3D Interactive View for 1-variable functions (Extruded ribbon OR Solid of revolution!)
function draw1DFunction3D(ctx, W, H, pal, cam, spec) {
  const fn = typeof spec.fn === 'function' ? spec.fn : compileExpr1D(spec.expr);
  if (!fn) return;
  const xMin = spec.xRange ? spec.xRange[0] : -3.5;
  const xMax = spec.xRange ? spec.xRange[1] : 3.5;
  const N = 46;
  const yCap = spec.yCap || 12;

  const vals = [];
  const finite = [];
  for (let i = 0; i <= N; i++) {
    const x = xMin + (i / N) * (xMax - xMin);
    let y = NaN;
    try { const v = fn(x); if (Number.isFinite(v) && Math.abs(v) <= yCap) { y = v; finite.push(v); } } catch (e) {}
    vals.push({ x, y });
  }
  finite.sort((a, b) => a - b);
  let yLow = finite.length ? Math.min(0, finite[Math.floor(finite.length * 0.05)]) : -2;
  let yHigh = finite.length ? Math.max(0.5, finite[Math.floor(finite.length * 0.95)]) : 2;
  if (Math.abs(yHigh - yLow) < 0.2) { yLow -= 1; yHigh += 1; }
  const xMid = (xMin + xMax) / 2;
  const sx = 6.0 / (xMax - xMin);
  const sz = 2.8 / (yHigh - yLow);

  draw3DAxes(ctx, cam, pal, 3.3, ['x', 'y (tér)', 'f(x)']);

  const quads = [];
  if (spec.shadeInterval) {
    // Render 3D Solid of Revolution around x-axis on [a,b] + extruded profile!
    const [a, b] = spec.shadeInterval;
    const M = 28, Rseg = 16;
    for (let i = 0; i < M; i++) {
      const xa = a + (i / M) * (b - a), xb = a + ((i + 1) / M) * (b - a);
      const ra = Math.min(2.2, Math.abs(fn(xa)) * sz), rb = Math.min(2.2, Math.abs(fn(xb)) * sz);
      if (!Number.isFinite(ra) || !Number.isFinite(rb)) continue;
      for (let j = 0; j < Rseg; j++) {
        const t0 = (j / Rseg) * Math.PI * 2, t1 = ((j + 1) / Rseg) * Math.PI * 2;
        const p0 = project3D([(xa - xMid) * sx, ra * Math.cos(t0), ra * Math.sin(t0)], cam);
        const p1 = project3D([(xb - xMid) * sx, rb * Math.cos(t0), rb * Math.sin(t0)], cam);
        const p2 = project3D([(xb - xMid) * sx, rb * Math.cos(t1), rb * Math.sin(t1)], cam);
        const p3 = project3D([(xa - xMid) * sx, ra * Math.cos(t1), ra * Math.sin(t1)], cam);
        quads.push({ pts: [p0, p1, p2, p3], depth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25, t: (ra + rb) / 4.4 });
      }
    }
  } else {
    // 3D Extruded Analytical Ribbon (shows height + slope + optional secondary Taylor/tangent ribbon!)
    const drawRibbon = (f, yOff, halfW, colMode) => {
      for (let i = 0; i < N; i++) {
        const xa = xMin + (i / N) * (xMax - xMin);
        const xb = xMin + ((i + 1) / N) * (xMax - xMin);
        let za = NaN, zb = NaN;
        try { za = f(xa); zb = f(xb); } catch (e) {}
        if (!Number.isFinite(za) || !Number.isFinite(zb) || Math.abs(za) > yCap || Math.abs(zb) > yCap) continue;
        if (Math.abs(za - zb) > (yHigh - yLow) * 0.65) continue;
        const wx0 = (xa - xMid) * sx, wx1 = (xb - xMid) * sx;
        const wz0 = (za - yLow) * sz - 1.1, wz1 = (zb - yLow) * sz - 1.1;
        const p0 = project3D([wx0, yOff - halfW, wz0], cam);
        const p1 = project3D([wx1, yOff - halfW, wz1], cam);
        const p2 = project3D([wx1, yOff + halfW, wz1], cam);
        const p3 = project3D([wx0, yOff + halfW, wz0], cam);
        const t = ((za + zb) * 0.5 - yLow) / (yHigh - yLow);
        quads.push({
          pts: [p0, p1, p2, p3],
          depth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25,
          t,
          customFill: colMode === 'sec' ? pal.secondaryFill : null,
          customStroke: colMode === 'sec' ? pal.secondary : null
        });
      }
    };
    drawRibbon(fn, 0, 0.75, 'main');
    if (spec.fn2) {
      const f2 = typeof spec.fn2 === 'function' ? spec.fn2 : compileExpr1D(spec.fn2);
      if (f2) drawRibbon(f2, 1.15, 0.42, 'sec');
    }
  }

  quads.sort((a, b) => a.depth - b.depth);
  ctx.save();
  for (const q of quads) {
    ctx.beginPath();
    ctx.moveTo(q.pts[0].x, q.pts[0].y);
    ctx.lineTo(q.pts[1].x, q.pts[1].y);
    ctx.lineTo(q.pts[2].x, q.pts[2].y);
    ctx.lineTo(q.pts[3].x, q.pts[3].y);
    ctx.closePath();
    ctx.fillStyle = q.customFill || heightColor(q.t, pal, 0.80);
    ctx.fill();
    ctx.strokeStyle = q.customStroke || pal.wire;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
  ctx.restore();

  if (spec.points && !spec.shadeInterval) {
    for (const pt of spec.points) {
      const col = pt.color === 'ok' ? pal.ok : (pt.color === 'err' ? pal.secondary : pal.warn);
      draw3DPoint(ctx, [(pt.x - xMid) * sx, 0, (pt.y - yLow) * sz - 1.1], cam, col, pt.label || '', 5.5);
    }
  }

  drawVizCaption(ctx, W, H, pal, spec.shadeInterval
    ? '3D forgástest nézet (húzd az egérrel a forgatáshoz) · Az integrálási intervallum térbeli forgatása'
    : '3D térbeli szalagnézet (húzd az egérrel a forgatáshoz) · Kék-zöld: f(x), piros: közelítés / érintő');
}

// ============================================================
// SEQUENCE VISUALIZER (a_n dots + limit A + epsilon-tube + threshold N)
// ============================================================
function drawSequence2D(ctx, W, H, pal, spec) {
  const fn = typeof spec.fn === 'function' ? spec.fn : compileExpr1D(spec.expr);
  if (!fn) return;
  const padL = 50, padR = 24, padT = 22, padB = 40;
  const nStart = spec.nStart || 1;
  const nEnd = spec.nEnd || 32;
  const plotW = W - padL - padR, plotH = H - padT - padB;

  const pts = [];
  for (let n = nStart; n <= nEnd; n++) {
    const v = fn(n);
    if (Number.isFinite(v)) pts.push({ n, y: v });
  }
  let yVals = pts.map(p => p.y);
  if (Number.isFinite(spec.limit)) yVals.push(spec.limit);
  let yMin = Math.min(...yVals), yMax = Math.max(...yVals);
  if (Math.abs(yMax - yMin) < 0.2) { yMin -= 0.5; yMax += 0.5; }
  const pad = (yMax - yMin) * 0.18;
  yMin -= pad; yMax += pad;

  const sx = n => padL + ((n - nStart) / Math.max(1, nEnd - nStart)) * plotW;
  const sy = y => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  ctx.save();
  ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
  for (let i = 0; i <= 6; i++) {
    const yy = padT + (i / 6) * plotH;
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
  }
  ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + plotH); ctx.lineTo(padL + plotW, padT + plotH); ctx.stroke();

  // Epsilon band around limit A
  if (Number.isFinite(spec.limit)) {
    const epsVisual = spec.epsBand || (yMax - yMin) * 0.08;
    const yTop = sy(spec.limit + epsVisual), yBot = sy(spec.limit - epsVisual);
    ctx.fillStyle = pal.okFill;
    ctx.fillRect(padL, yTop, plotW, yBot - yTop);
    ctx.strokeStyle = pal.ok; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(padL, sy(spec.limit)); ctx.lineTo(padL + plotW, sy(spec.limit)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = pal.ok; ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(`A = ${Math.round(spec.limit * 1000) / 1000}`, padL + 8, sy(spec.limit) - 6);
  }

  // Dots
  for (const p of pts) {
    const inside = Number.isFinite(spec.limit) && Math.abs(p.y - spec.limit) <= (spec.epsBand || (yMax - yMin) * 0.08);
    ctx.fillStyle = inside ? pal.ok : pal.primary;
    ctx.beginPath(); ctx.arc(sx(p.n), sy(p.y), 3.8, 0, Math.PI * 2); ctx.fill();
  }

  // Labels
  ctx.fillStyle = pal.axisLabel; ctx.font = '500 10px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(yMax.toFixed(2), padL - 6, padT + 6);
  ctx.fillText(yMin.toFixed(2), padL - 6, padT + plotH);
  ctx.textAlign = 'center';
  ctx.fillText(`n=${nStart}`, sx(nStart), padT + plotH + 14);
  ctx.fillText(`n=${Math.round((nStart + nEnd) / 2)}`, sx(Math.round((nStart + nEnd) / 2)), padT + plotH + 14);
  ctx.fillText(`n=${nEnd}`, sx(nEnd), padT + plotH + 14);
  ctx.restore();

  drawVizCaption(ctx, W, H, pal, spec.caption || 'Sorozat tagjai (aₙ) és a határérték A körüli ε-sáv · A küszöbindex (N) után minden tag a sávban marad');
}

// ============================================================
// 3D VECTOR FIELD VISUALIZER (Divergence & Curl)
// ============================================================
function drawVectorField3D(ctx, W, H, pal, cam, spec) {
  draw3DAxes(ctx, cam, pal, 3.0, ['x', 'y', 'z']);
  const F = spec.fieldFn;
  if (!F) return;
  const coords = [-1.6, 0, 1.6];
  const arrows = [];
  for (const x of coords) {
    for (const y of coords) {
      for (const z of [-1.2, 0, 1.2]) {
        const [fx, fy, fz] = F(x, y, z);
        const mag = Math.hypot(fx, fy, fz);
        if (mag < 1e-4) continue;
        const sc = Math.min(0.9, 0.35 + mag * 0.14) / mag;
        const pMid = project3D([x, y, z], cam);
        arrows.push({ a: [x, y, z], b: [x + fx * sc, y + fy * sc, z + fz * sc], mag, depth: pMid.depth });
      }
    }
  }
  arrows.sort((a, b) => a.depth - b.depth);
  for (const ar of arrows) {
    const col = heightColor(Math.min(1, ar.mag / 4), pal, 0.92);
    draw3DArrow(ctx, ar.a, ar.b, cam, col, 1.9);
  }
  drawVizCaption(ctx, W, H, pal, spec.caption || '3D vektormező F(x,y,z) (húzd az egérrel a forgatáshoz) · Szín: mező erőssége');
}

// ============================================================
// MAIN CANVAS MOUNTING & INTERACTION CONTROLLER
// ============================================================
function mountVizCanvas(canvasId, spec) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !spec) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const W = Math.max(320, Math.round(rect.width || 640));
  const H = Math.round(rect.height || 360);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const default3D = spec.kind === 'surface_3d' || spec.kind === 'double_int_3d' || spec.kind === 'vector_field_3d' || spec.start3D;
  let mode = default3D ? '3d' : '2d';
  const defaultYaw = spec.yaw !== undefined ? spec.yaw : 0.66;
  const defaultPitch = spec.pitch !== undefined ? spec.pitch : 0.46;
  const defaultScale = spec.scale || Math.min(W, H) * 0.115;

  const cam = create3DCamera(defaultYaw, defaultPitch, defaultScale);
  cam.cx = W * 0.5;
  cam.cy = H * 0.50;

  function draw() {
    const pal = getVizPalette();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    if (spec.kind === 'surface_3d' || spec.kind === 'double_int_3d') {
      if (mode === '3d') {
        draw3DSurface(ctx, W, H, pal, cam, Object.assign({}, spec, { showVolume: spec.kind === 'double_int_3d' }));
      } else {
        draw2DDomainContour(ctx, W, H, pal, spec);
      }
    } else if (spec.kind === 'vector_field_3d') {
      drawVectorField3D(ctx, W, H, pal, cam, spec);
    } else if (spec.kind === 'func_1d') {
      if (mode === '3d') draw1DFunction3D(ctx, W, H, pal, cam, spec);
      else draw1DFunction2D(ctx, W, H, pal, spec);
    } else if (spec.kind === 'sequence') {
      drawSequence2D(ctx, W, H, pal, spec);
    }
  }

  let dragging = false, lx = 0, ly = 0;
  function updateCursor() {
    canvas.style.cursor = mode === '3d' ? (dragging ? 'grabbing' : 'grab') : 'default';
  }
  updateCursor();

  canvas.onpointerdown = (e) => {
    if (mode !== '3d') return;
    dragging = true; lx = e.clientX; ly = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    updateCursor();
  };
  canvas.onpointermove = (e) => {
    if (!dragging || mode !== '3d') return;
    cam.yaw += (e.clientX - lx) * 0.011;
    cam.pitch = Math.max(-1.35, Math.min(1.35, cam.pitch + (e.clientY - ly) * 0.011));
    lx = e.clientX; ly = e.clientY;
    draw();
  };
  canvas.onpointerup = () => { dragging = false; updateCursor(); };
  canvas.onwheel = (e) => {
    if (mode !== '3d') return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.09 : 0.92;
    cam.scale = Math.max(16, Math.min(110, cam.scale * factor));
    draw();
  };

  draw();
  ACTIVE_VIZ.set(canvasId, {
    draw,
    getMode: () => mode,
    setMode: (m) => { mode = m; updateCursor(); draw(); },
    resetCam: () => { cam.yaw = defaultYaw; cam.pitch = defaultPitch; cam.scale = defaultScale; draw(); }
  });
}

function switchVizMode(canvasId, btnId) {
  const entry = ACTIVE_VIZ.get(canvasId);
  if (!entry) return;
  const next = entry.getMode() === '3d' ? '2d' : '3d';
  entry.setMode(next);
  const btn = document.getElementById(btnId);
  if (btn) btn.textContent = next === '3d' ? '2D nézet' : '3D nézet';
}

function resetVizCam(canvasId) {
  const entry = ACTIVE_VIZ.get(canvasId);
  if (entry) entry.resetCam();
}

function redrawAllVisibleViz() {
  for (const [, entry] of ACTIVE_VIZ.entries()) {
    try { entry.draw(); } catch (e) {}
  }
}
