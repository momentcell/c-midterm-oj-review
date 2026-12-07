/* C11 OJ · 圣诞节 AC 专属 3D 粒子螺旋圣诞树特效引擎（零依赖纯 Canvas 2D）
 * 数学与视觉灵感参考：
 * - anvaka/atree (3D 圆锥透视双螺旋发光丝带)
 * - SVBIN/christmas-tree-canvas (星尘聚合成树 + 树顶星芒辉光 + 树底旋转星轨)
 * - wangxj26/starlit-christmas-tree (星尘聚散三段式生命周期)
 */
(function () {
  'use strict';

  const TAU = Math.PI * 2;
  let activeRun = null;
  let audioCtx = null;

  function getAudioCtx() {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) {
      try { audioCtx = new Ctor(); } catch { return null; }
    }
    return audioCtx;
  }

  function unlockAudio() {
    const ctx = getAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      try { ctx.resume(); } catch {}
    }
  }

  /* 清脆八音盒 / 水晶风铃 4 连音 + 高音泛音星芒（纯 Web Audio 合成，零外部音频文件） */
  function playChime() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch {}
    }
    const now = ctx.currentTime + 0.015;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.15, now);
    master.connect(ctx.destination);

    // C-major winter celesta sparkle: G5 -> C6 -> E6 -> G6 (+ soft C7 overtone shimmer)
    const notes = [
      { f: 783.99, t: 0.00, dur: 0.36, vol: 0.68 },
      { f: 1046.50, t: 0.08, dur: 0.40, vol: 0.78 },
      { f: 1318.51, t: 0.16, dur: 0.46, vol: 0.85 },
      { f: 1567.98, t: 0.25, dur: 0.72, vol: 1.00 },
      { f: 2093.00, t: 0.33, dur: 0.60, vol: 0.42 }
    ];

    for (let i = 0; i < notes.length; i++) {
      const n = notes[i];
      const start = now + n.t;
      const end = start + n.dur;

      // Fundamental pure sine tone
      const osc1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(n.f, start);
      g1.gain.setValueAtTime(0.0001, start);
      g1.gain.linearRampToValueAtTime(n.vol, start + 0.005);
      g1.gain.exponentialRampToValueAtTime(0.0001, end);
      osc1.connect(g1);
      g1.connect(master);
      osc1.start(start);
      osc1.stop(end + 0.02);

      // Crisp metallic/crystal 2x bell harmonic with faster decay
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(n.f * 2, start);
      g2.gain.setValueAtTime(0.0001, start);
      g2.gain.linearRampToValueAtTime(n.vol * 0.24, start + 0.004);
      g2.gain.exponentialRampToValueAtTime(0.0001, start + n.dur * 0.48);
      osc2.connect(g2);
      g2.connect(master);
      osc2.start(start);
      osc2.stop(start + n.dur * 0.52);
    }
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function easeOutCubic(t) {
    const x = clamp(t, 0, 1);
    return 1 - Math.pow(1 - x, 3);
  }

  function easeInOutQuad(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function drawFivePointStar(ctx, cx, cy, outerR, innerR, rot) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function dismiss() {
    if (!activeRun) return;
    const run = activeRun;
    activeRun = null;
    if (run.rafId) cancelAnimationFrame(run.rafId);
    if (run.timerId) clearTimeout(run.timerId);
    if (run.onKeyDown) document.removeEventListener('keydown', run.onKeyDown);
    if (run.onResize) window.removeEventListener('resize', run.onResize);
    if (run.root && run.root.parentNode) {
      run.root.classList.add('is-leaving');
      setTimeout(() => {
        if (run.root && run.root.parentNode) run.root.parentNode.removeChild(run.root);
      }, 280);
    }
  }

  function celebrate(opts) {
    const cfg = opts || {};
    dismiss();
    if (cfg.sound !== false) playChime();

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = document.createElement('div');
    root.className = 'xmas-layer';
    root.setAttribute('role', 'status');
    root.setAttribute('aria-live', 'polite');

    const titleText = cfg.preview
      ? 'Merry Christmas'
      : ('Accepted · ' + (cfg.problemId || 'AC'));
    const subText = cfg.preview
      ? '圣诞 AC 粒子特效预览 · 点击任意处关闭'
      : ('Merry Christmas · 已通过第 ' + (cfg.acTotal || 1) + ' 题');

    if (reducedMotion) {
      root.innerHTML = `
        <div class="xmas-card is-reduced" tabindex="0" title="点击关闭">
          <div class="xmas-static-tree" aria-hidden="true">
            <svg width="72" height="84" viewBox="0 0 72 84" fill="none">
              <polygon points="36,4 39,13 48,13 41,18 43,27 36,22 29,27 31,18 24,13 33,13" fill="#fbbf24"/>
              <polygon points="36,18 16,44 56,44" fill="#10b981" fill-opacity="0.88"/>
              <polygon points="36,30 12,60 60,60" fill="#059669" fill-opacity="0.92"/>
              <polygon points="36,44 8,74 64,74" fill="#047857"/>
              <rect x="32" y="74" width="8" height="8" rx="1.5" fill="#92400e"/>
              <circle cx="30" cy="40" r="2.5" fill="#fb7185"/>
              <circle cx="44" cy="52" r="2.5" fill="#fbbf24"/>
              <circle cx="24" cy="64" r="2.5" fill="#93c5fd"/>
              <circle cx="48" cy="67" r="2.5" fill="#fb7185"/>
            </svg>
          </div>
          <div class="xmas-caption">
            <strong>${titleText.replace(/</g, '&lt;')}</strong>
            <span>${subText.replace(/</g, '&lt;')}</span>
          </div>
        </div>
      `;
      document.body.appendChild(root);
      const card = root.querySelector('.xmas-card');
      card.addEventListener('click', dismiss);
      const onKeyDown = (e) => { if (e.key === 'Escape') dismiss(); };
      document.addEventListener('keydown', onKeyDown);
      const timerId = setTimeout(dismiss, 2800);
      activeRun = { root, onKeyDown, timerId };
      requestAnimationFrame(() => root.classList.add('is-visible'));
      return;
    }

    // Full-viewport gentle ambient snowfall canvas (pointer-events: none) + Midnight Obsidian Tree Medallion
    root.innerHTML = `
      <canvas class="xmas-snow-canvas" aria-hidden="true"></canvas>
      <div class="xmas-card" title="点击或按 Esc 立即关闭">
        <canvas class="xmas-tree-canvas" width="320" height="340" aria-hidden="true"></canvas>
        <div class="xmas-caption">
          <div class="xmas-caption-top">
            <span class="xmas-dot" aria-hidden="true"></span>
            <strong></strong>
          </div>
          <span class="xmas-sub"></span>
        </div>
      </div>
    `;
    root.querySelector('.xmas-caption strong').textContent = titleText;
    root.querySelector('.xmas-sub').textContent = subText;
    document.body.appendChild(root);

    const card = root.querySelector('.xmas-card');
    const snowCanvas = root.querySelector('.xmas-snow-canvas');
    const treeCanvas = root.querySelector('.xmas-tree-canvas');
    const sCtx = snowCanvas.getContext('2d');
    const tCtx = treeCanvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const TW = 320;
    const TH = 340;
    treeCanvas.width = Math.round(TW * dpr);
    treeCanvas.height = Math.round(TH * dpr);
    tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let SW = window.innerWidth;
    let SH = window.innerHeight;
    function resizeSnow() {
      SW = window.innerWidth;
      SH = window.innerHeight;
      snowCanvas.width = Math.round(SW * dpr);
      snowCanvas.height = Math.round(SH * dpr);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeSnow();

    // Ambient viewport snowflakes (gentle, non-distracting)
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const flakes = Array.from({ length: 48 }, () => ({
      x: Math.random() * SW,
      y: Math.random() * SH * 0.85 - SH * 0.15,
      r: 1.2 + Math.random() * 2.4,
      vy: 24 + Math.random() * 38,
      vx: (Math.random() - 0.5) * 16,
      phase: Math.random() * TAU,
      alpha: 0.35 + Math.random() * 0.45
    }));

    // Build 3D conical Christmas tree particles (pine foliage + festive bokeh ornaments)
    const PINE_COLORS = ['#34d399', '#10b981', '#059669', '#6ee7b7', '#a7f3d0', '#e2e8f0'];
    const ORN_COLORS = ['#fbbf24', '#fcd34d', '#fb7185', '#93c5fd', '#ffffff'];
    const CX = TW / 2;
    const TOP_Y = 48;
    const BOT_Y = 286;
    const TREE_H = BOT_Y - TOP_Y;
    const MAX_R = 96;

    const particles = [];
    for (let i = 0; i < 290; i++) {
      // Slightly denser near base for authentic pine silhouette
      const h = Math.pow(Math.random(), 0.72); // 0 = apex, 1 = base
      const tierWave = 1 + 0.11 * Math.sin(h * Math.PI * 11);
      const radius = (0.04 + 0.96 * h) * MAX_R * tierWave * (0.78 + 0.25 * Math.random());
      const angle = Math.random() * TAU;
      const isOrn = i % 7 === 0;
      const color = isOrn
        ? ORN_COLORS[i % ORN_COLORS.length]
        : PINE_COLORS[i % PINE_COLORS.length];

      // Scattered start position (swirling stardust around lower canvas)
      const sAngle = angle + (Math.random() - 0.5) * 2.4;
      const sRad = 120 + Math.random() * 140;
      const scatterAngle = Math.random() * TAU;
      const scatterDist = 90 + Math.random() * 130;

      particles.push({
        h,
        radius,
        angle,
        ty: TOP_Y + h * TREE_H,
        sx: Math.cos(sAngle) * sRad,
        sy: BOT_Y + 40 - Math.random() * 110,
        sz: Math.sin(sAngle) * sRad,
        dx: Math.cos(scatterAngle) * scatterDist,
        dy: -35 - Math.random() * 95,
        size: isOrn ? (2.1 + Math.random() * 1.4) : (1.1 + Math.random() * 1.3),
        color,
        isOrn,
        twinkleOffset: Math.random() * TAU,
        twinkleSpeed: 3.5 + Math.random() * 4.5,
        delay: (1 - h) * 0.22 + Math.random() * 0.14
      });
    }

    // Ground stardust halo particles (SVBIN/christmas-tree-canvas style)
    const groundRing = Array.from({ length: 46 }, (_, i) => ({
      angle: (i / 46) * TAU + Math.random() * 0.15,
      r: 44 + Math.random() * 68,
      size: 0.9 + Math.random() * 1.3,
      phase: Math.random() * TAU
    }));

    // Star apex burst sparkles
    const starSparks = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * TAU + (Math.random() - 0.5) * 0.25;
      return {
        vx: Math.cos(a) * (24 + Math.random() * 42),
        vy: Math.sin(a) * (24 + Math.random() * 42),
        size: 1.2 + Math.random() * 1.4,
        color: i % 2 === 0 ? '#fde68a' : '#ffffff'
      };
    });

    // Helper: 3D perspective projection inspired by anvaka/atree
    const FOV = 360;
    function project(x, y, z) {
      const scale = FOV / (FOV + z + 110);
      return {
        px: CX + x * scale,
        py: y + (y - (TOP_Y + TREE_H * 0.5)) * (scale - 1) * 0.35,
        scale,
        z
      };
    }

    // Draw anvaka/atree style glowing double-helix 3D spiral ribbon
    function drawHelixSpiral(ctx, progress, rot, angleOffset, color, width, alpha) {
      if (progress <= 0.01) return;
      const turns = 4.6;
      const steps = 110;
      const maxStep = Math.floor(steps * clamp(progress, 0, 1));
      ctx.save();
      ctx.lineCap = 'round';
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 1; i <= maxStep; i++) {
        const u0 = (i - 1) / steps; // 0 = base, 1 = apex
        const u1 = i / steps;
        const h0 = 1 - u0;
        const h1 = 1 - u1;
        const r0 = (0.04 + 0.98 * h0) * (MAX_R + 4);
        const r1 = (0.04 + 0.98 * h1) * (MAX_R + 4);
        const th0 = u0 * turns * TAU + rot + angleOffset;
        const th1 = u1 * turns * TAU + rot + angleOffset;

        const p0 = project(Math.cos(th0) * r0, TOP_Y + h0 * TREE_H, Math.sin(th0) * r0);
        const p1 = project(Math.cos(th1) * r1, TOP_Y + h1 * TREE_H, Math.sin(th1) * r1);

        // Depth shading: front segments shine bright, back segments dim smoothly
        const depthAlpha = clamp(0.24 + (1 - (p1.z / (MAX_R + 20))) * 0.48, 0.14, 0.95);
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha * depthAlpha;
        ctx.lineWidth = Math.max(0.7, width * p1.scale);
        ctx.beginPath();
        ctx.moveTo(p0.px, p0.py);
        ctx.lineTo(p1.px, p1.py);
        ctx.stroke();
      }
      ctx.restore();
    }

    const TOTAL_SEC = 4.5;
    const ASSEMBLE_END = 1.05;
    const SCATTER_START = 3.45;
    const startTime = performance.now();

    function frame(now) {
      if (!activeRun || activeRun.root !== root) return;
      const t = (now - startTime) / 1000;
      const dt = 1 / 60;

      if (t >= TOTAL_SEC) {
        dismiss();
        return;
      }

      const globalFade = t < 0.22
        ? easeOutCubic(t / 0.22)
        : (t > SCATTER_START ? 1 - easeInOutQuad((t - SCATTER_START) / (TOTAL_SEC - SCATTER_START)) : 1);

      // 1) Render ambient snowfall across viewport
      sCtx.clearRect(0, 0, SW, SH);
      sCtx.save();
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(t * 1.4 + f.phase) * 14) * dt;
        if (f.y > SH + 8) { f.y = -8; f.x = Math.random() * SW; }
        if (f.x < -8) f.x = SW + 8;
        if (f.x > SW + 8) f.x = -8;
        sCtx.globalAlpha = f.alpha * globalFade * (isDark ? 0.85 : 0.65);
        sCtx.fillStyle = isDark ? '#e2e8f0' : '#94a3b8';
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, TAU);
        sCtx.fill();
      }
      sCtx.restore();

      // 2) Render 3D Particle + Spiral Christmas Tree inside obsidian glass medallion
      tCtx.clearRect(0, 0, TW, TH);

      // Soft nocturnal aurora vignette inside tree canvas
      const bgGrad = tCtx.createRadialGradient(CX, TOP_Y + TREE_H * 0.45, 10, CX, TOP_Y + TREE_H * 0.5, 175);
      bgGrad.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
      bgGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.06)');
      bgGrad.addColorStop(1, 'rgba(9, 13, 22, 0)');
      tCtx.fillStyle = bgGrad;
      tCtx.fillRect(0, 0, TW, TH);

      const rot = t * 0.95;
      const scatterP = t > SCATTER_START ? easeInOutQuad((t - SCATTER_START) / (TOTAL_SEC - SCATTER_START)) : 0;

      // Ground swirling halo
      const ringAlpha = easeOutCubic(clamp((t - 0.25) / 0.7, 0, 1)) * (1 - scatterP);
      if (ringAlpha > 0.01) {
        tCtx.save();
        for (let i = 0; i < groundRing.length; i++) {
          const g = groundRing[i];
          const a = g.angle - rot * 0.65;
          const gx = Math.cos(a) * g.r;
          const gz = Math.sin(a) * g.r;
          const gp = project(gx, BOT_Y + 8, gz);
          const tw = 0.45 + 0.55 * Math.sin(t * 3 + g.phase);
          tCtx.globalAlpha = ringAlpha * tw * 0.65;
          tCtx.fillStyle = i % 3 === 0 ? '#fbbf24' : '#a7f3d0';
          tCtx.beginPath();
          tCtx.arc(gp.px, gp.py, g.size * gp.scale, 0, TAU);
          tCtx.fill();
        }
        tCtx.restore();
      }

      // Subtle tree trunk glow
      const trunkA = easeOutCubic(clamp((t - 0.5) / 0.5, 0, 1)) * (1 - scatterP);
      if (trunkA > 0.01) {
        tCtx.save();
        tCtx.globalAlpha = trunkA * 0.72;
        const tg = tCtx.createLinearGradient(CX, BOT_Y - 4, CX, BOT_Y + 20);
        tg.addColorStop(0, '#92400e');
        tg.addColorStop(1, 'rgba(146, 64, 14, 0.15)');
        tCtx.fillStyle = tg;
        tCtx.fillRect(CX - 6, BOT_Y - 2, 12, 20);
        tCtx.restore();
      }

      // Project & depth-sort all tree particles
      const drawList = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pForm = easeOutCubic(clamp((t - p.delay) / (ASSEMBLE_END - p.delay * 0.5), 0, 1));
        const curA = p.angle + rot + (1 - pForm) * 2.2;
        const tx = Math.cos(curA) * p.radius;
        const tz = Math.sin(curA) * p.radius;

        let x = p.sx + (tx - p.sx) * pForm;
        let y = p.sy + (p.ty - p.sy) * pForm;
        let z = p.sz + (tz - p.sz) * pForm;

        if (scatterP > 0) {
          x += p.dx * scatterP;
          y += p.dy * scatterP;
        }

        const pr = project(x, y, z);
        const twinkle = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.twinkleOffset);
        drawList.push({
          px: pr.px,
          py: pr.py,
          z: pr.z,
          r: Math.max(0.6, p.size * pr.scale * (p.isOrn ? (0.9 + 0.25 * twinkle) : 1)),
          color: p.color,
          isOrn: p.isOrn,
          alpha: clamp((0.35 + (1 - pr.z / (MAX_R + 30)) * 0.55) * twinkle, 0.15, 1) * (1 - scatterP) * globalFade
        });
      }
      drawList.sort((a, b) => b.z - a.z);

      // Draw back-half tree particles
      tCtx.save();
      tCtx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < drawList.length; i++) {
        const d = drawList[i];
        if (d.alpha <= 0.01) continue;
        tCtx.globalAlpha = d.alpha;
        tCtx.fillStyle = d.color;
        if (d.isOrn) {
          tCtx.shadowColor = d.color;
          tCtx.shadowBlur = 9;
        } else {
          tCtx.shadowBlur = 0;
        }
        tCtx.beginPath();
        tCtx.arc(d.px, d.py, d.r, 0, TAU);
        tCtx.fill();
      }
      tCtx.restore();

      // Double-helix glowing ribbons (anvaka/atree inspiration) sweeping base -> apex
      const spiralProgress = easeOutCubic(clamp((t - 0.55) / 0.85, 0, 1));
      const spiralAlpha = (1 - scatterP) * globalFade;
      drawHelixSpiral(tCtx, spiralProgress, rot * 1.15, 0, '#fbbf24', 2.2, spiralAlpha * 0.92);
      drawHelixSpiral(tCtx, spiralProgress, rot * 1.15, Math.PI, '#34d399', 1.8, spiralAlpha * 0.78);

      // Apex 5-point Star ignition when spiral reaches the top!
      const starT = clamp((t - 1.25) / 0.45, 0, 1);
      if (starT > 0) {
        const starScale = easeOutCubic(starT) * (1 - scatterP * 0.6);
        const pulse = 1 + 0.08 * Math.sin(t * 7);
        const starAlpha = starScale * (1 - scatterP);
        const sy = TOP_Y - 4;

        // Warm radial aura bloom
        tCtx.save();
        tCtx.globalCompositeOperation = 'lighter';
        const aura = tCtx.createRadialGradient(CX, sy, 1, CX, sy, 38 * starScale * pulse);
        aura.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
        aura.addColorStop(0.3, 'rgba(251, 191, 36, 0.55)');
        aura.addColorStop(0.7, 'rgba(251, 191, 36, 0.12)');
        aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
        tCtx.globalAlpha = starAlpha;
        tCtx.fillStyle = aura;
        tCtx.beginPath();
        tCtx.arc(CX, sy, 38 * starScale * pulse, 0, TAU);
        tCtx.fill();

        // Crisp 5-point golden star
        tCtx.shadowColor = '#fbbf24';
        tCtx.shadowBlur = 14;
        tCtx.fillStyle = '#fef3c7';
        drawFivePointStar(tCtx, CX, sy, 12.5 * starScale * pulse, 5.4 * starScale * pulse, Math.sin(t * 2) * 0.12);
        tCtx.fill();

        // Ignition burst sparkles (0.0s -> 0.8s after ignition)
        const sparkAge = clamp((t - 1.25) / 0.85, 0, 1);
        if (sparkAge < 1) {
          const spFade = (1 - sparkAge) * (1 - scatterP);
          tCtx.shadowBlur = 0;
          for (let i = 0; i < starSparks.length; i++) {
            const sp = starSparks[i];
            const dist = easeOutCubic(sparkAge);
            tCtx.globalAlpha = spFade * 0.9;
            tCtx.fillStyle = sp.color;
            tCtx.beginPath();
            tCtx.arc(CX + sp.vx * dist, sy + sp.vy * dist, sp.size * (1 - sparkAge * 0.5), 0, TAU);
            tCtx.fill();
          }
        }
        tCtx.restore();
      }

      activeRun.rafId = requestAnimationFrame(frame);
    }

    card.addEventListener('click', dismiss);
    const onKeyDown = (e) => { if (e.key === 'Escape') dismiss(); };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', resizeSnow);

    activeRun = {
      root,
      onKeyDown,
      onResize: resizeSnow,
      rafId: requestAnimationFrame(frame)
    };
    requestAnimationFrame(() => root.classList.add('is-visible'));
  }

  window.C_XMAS_FX = { celebrate, dismiss, playChime, unlockAudio };
})();
