/* ==========================================================================
   Thibault Gindre | Standalone 60fps 3D Parametric CAD & Spatial Engine
   Zero external dependencies, HiDPI Canvas 2D with full 3D matrix projection,
   z-sorted shaded faces, wireframe X-ray mode, and live parametric morphing.
   ========================================================================== */
(function () {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") !== "light";
  }

  /* ------------------------------------------------------------------------
     3D Vector & Rotation Math Helpers
     ------------------------------------------------------------------------ */
  function rotatePoint(p, rx, ry) {
    // Rotate around Y then X
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = p[0] * cy + p[2] * sy;
    const z1 = -p[0] * sy + p[2] * cy;

    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y2 = p[1] * cx - z1 * sx;
    const z2 = p[1] * sx + z1 * cx;

    return [x1, y2, z2];
  }

  function projectPoint(p, cx, cy, fov, camDist, scale) {
    const z = p[2] + camDist;
    const f = fov / Math.max(0.45, z);
    return [cx + p[0] * f * scale, cy - p[1] * f * scale, z, f];
  }

  function sub3(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }

  function cross3(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }

  function norm3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  function dot3(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /* ========================================================================
     1. Ambient 3D Perspective Grid & Floating CAD Node Field (#bgCanvas3d)
     ======================================================================== */
  function initAmbientBackground3D(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return { refreshTheme: () => {} };
    const ctx = canvas.getContext("2d");
    if (!ctx) return { refreshTheme: () => {} };

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = null;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let time = 0;

    // 56 floating 3D CAD vertices
    const nodes = Array.from({ length: 56 }, (_, i) => ({
      x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 16 - 8,
      y: (Math.cos(i * 78.233) * 19341.21 % 1) * 9 - 4.5,
      z: (i / 56) * 18 + 1.5,
      vx: ((i % 7) - 3) * 0.0025,
      vy: (((i * 3) % 5) - 2) * 0.002,
      vz: -0.009 - (i % 4) * 0.003,
      accent: i % 3 === 0
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      ctx.clearRect(0, 0, w, h);
      const dark = isDarkTheme();
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, document.documentElement.scrollHeight - h));

      smoothPX = lerp(smoothPX, pointerX, 0.05);
      smoothPY = lerp(smoothPY, pointerY, 0.05);

      const cx = w * 0.5 + smoothPX * 26;
      const horizonY = h * 0.56 + smoothPY * 18 - scrollRatio * 48;
      const fov = Math.min(w, h) * 0.72;

      // Subtle 3D perspective engineering floor grid
      const gridColor = dark ? "rgba(56, 189, 248, 0.075)" : "rgba(37, 99, 235, 0.07)";
      const gridAccent = dark ? "rgba(52, 211, 153, 0.085)" : "rgba(5, 150, 105, 0.08)";
      const zShift = (time * 0.75 + window.scrollY * 0.006) % 1.4;
      const floorY = 3.6;

      ctx.lineWidth = 1;
      // Longitudinal lines
      for (let gx = -12; gx <= 12; gx += 1.5) {
        const nearZ = 1.1;
        const farZ = 18;
        const xNear = cx + (gx / nearZ) * fov;
        const yNear = horizonY + (floorY / nearZ) * fov;
        const xFar = cx + (gx / farZ) * fov;
        const yFar = horizonY + (floorY / farZ) * fov;

        const grad = ctx.createLinearGradient(xFar, yFar, xNear, yNear);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.45, gx === 0 ? gridAccent : gridColor);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(xFar, yFar);
        ctx.lineTo(xNear, yNear);
        ctx.stroke();
      }

      // Transverse depth lines
      for (let gz = 1; gz <= 14; gz++) {
        const z = gz * 1.4 - zShift;
        if (z < 1.15) continue;
        const y = horizonY + (floorY / z) * fov;
        const halfSpan = (12.5 / z) * fov;
        const alpha = clamp(1 - z / 18, 0, 1) * (dark ? 0.08 : 0.065);
        ctx.strokeStyle = dark
          ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
          : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(cx - halfSpan, y);
        ctx.lineTo(cx + halfSpan, y);
        ctx.stroke();
      }

      // Floating 3D CAD nodes & proximity filaments
      const projected = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced()) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          if (n.z < 1.3) {
            n.z = 18.5;
            n.x = ((Math.sin(time + i * 7.1) + 0.01) * 7.5);
          }
          if (n.x < -9) n.x = 9;
          if (n.x > 9) n.x = -9;
          if (n.y < -5) n.y = 4.5;
          if (n.y > 4.5) n.y = -5;
        }
        const z = n.z;
        const sx = cx + ((n.x + smoothPX * 0.6) / z) * fov;
        const sy = horizonY - 40 + ((n.y + smoothPY * 0.35 - scrollRatio * 1.6) / z) * fov;
        const depthAlpha = clamp(1 - z / 19, 0.05, 0.85);
        projected.push({ sx, sy, z, depthAlpha, accent: n.accent });
      }

      // Connect nearby 3D points
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14500 && Math.abs(a.z - b.z) < 4.5) {
            const strength = (1 - Math.sqrt(d2) / 120) * Math.min(a.depthAlpha, b.depthAlpha) * (dark ? 0.22 : 0.14);
            ctx.strokeStyle = dark
              ? `rgba(56, 189, 248, ${strength.toFixed(3)})`
              : `rgba(37, 99, 235, ${strength.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Render nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const r = clamp(2.8 / (p.z * 0.25), 0.9, 2.8);
        const col = p.accent
          ? dark
            ? `rgba(52, 211, 153, ${(p.depthAlpha * 0.72).toFixed(3)})`
            : `rgba(5, 150, 105, ${(p.depthAlpha * 0.45).toFixed(3)})`
          : dark
            ? `rgba(56, 189, 248, ${(p.depthAlpha * 0.65).toFixed(3)})`
            : `rgba(37, 99, 235, ${(p.depthAlpha * 0.42).toFixed(3)})`;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!document.hidden) {
        time += 0.014;
        drawFrame();
      }
      if (!prefersReduced()) {
        rafId = requestAnimationFrame(loop);
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        pointerX = (e.clientX / Math.max(1, w) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(1, h) - 0.5) * 2;
      },
      { passive: true }
    );
    window.addEventListener("resize", () => {
      resize();
      if (prefersReduced()) drawFrame();
    });

    resize();
    drawFrame();
    if (!prefersReduced()) {
      rafId = requestAnimationFrame(loop);
    }

    return {
      refreshTheme: () => drawFrame()
    };
  }

  /* ========================================================================
     2. Interactive 3D Parametric CAD Viewport (#cadViewport)
     ======================================================================== */
  function initCADViewport(canvasId, callbacks) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      return {
        setModel: () => {},
        setParams: () => {},
        triggerSweep: () => {},
        toggleWireframe: () => false,
        resetView: () => {},
        refreshTheme: () => {}
      };
    }
    const ctx = canvas.getContext("2d");

    const state = {
      model: "dlr_car",
      param1: 48,
      param2: 52,
      wireframe: false,
      rotX: 0.34,
      rotY: -0.62,
      targetRotX: 0.34,
      targetRotY: -0.62,
      velX: 0,
      velY: 0,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      lastInteractTime: 0,
      morphScale: 1,
      sweepActive: false,
      sweepStart: 0,
      time: 0,
      visible: true
    };

    let w = 640;
    let h = 410;
    let dpr = 1;

    // Pre-seeded particles for rocket plume & CNC sparks
    const rocketParticles = Array.from({ length: 88 }, (_, i) => ({
      phase: (i / 88) * 1.0,
      angle: (i * 2.39996) % (Math.PI * 2),
      kind: i % 3 === 0 ? "radial" : "axial",
      speed: 0.65 + (i % 5) * 0.14
    }));

    const cncSparks = Array.from({ length: 22 }, (_, i) => ({
      seed: i * 1.37,
      life: (i / 22)
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(280, Math.floor(rect.width));
      h = Math.max(280, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getPalette() {
      const dark = isDarkTheme();
      return dark
        ? {
            grid: "rgba(56, 189, 248, 0.12)",
            axisX: "#f87171",
            axisY: "#34d399",
            axisZ: "#60a5fa",
            shellStroke: "rgba(125, 211, 252, 0.88)",
            shellFillBase: [30, 64, 135],
            batteryStroke: "rgba(96, 165, 250, 0.95)",
            batteryFill: [37, 99, 235],
            h2Stroke: "rgba(52, 211, 153, 0.98)",
            h2Fill: [16, 185, 129],
            wvta: "rgba(250, 204, 21, 0.58)",
            wheelStroke: "rgba(148, 163, 184, 0.82)",
            nozzleStroke: "rgba(148, 163, 184, 0.85)",
            nozzleFill: [51, 65, 85],
            pintleStroke: "rgba(56, 189, 248, 0.95)",
            pintleFill: [14, 116, 144],
            woodStroke: "rgba(129, 140, 248, 0.88)",
            woodFill: [49, 46, 129],
            toolpath: "rgba(52, 211, 153, 0.92)",
            spindle: "rgba(248, 250, 252, 0.92)",
            scanline: "rgba(56, 189, 248, 0.45)",
            text: "rgba(226, 232, 240, 0.88)",
            muted: "rgba(148, 163, 184, 0.72)"
          }
        : {
            grid: "rgba(37, 99, 235, 0.12)",
            axisX: "#dc2626",
            axisY: "#059669",
            axisZ: "#2563eb",
            shellStroke: "rgba(29, 78, 216, 0.85)",
            shellFillBase: [59, 130, 246],
            batteryStroke: "rgba(37, 99, 235, 0.95)",
            batteryFill: [37, 99, 235],
            h2Stroke: "rgba(5, 150, 105, 0.96)",
            h2Fill: [16, 185, 129],
            wvta: "rgba(217, 119, 6, 0.65)",
            wheelStroke: "rgba(71, 85, 105, 0.85)",
            nozzleStroke: "rgba(51, 65, 85, 0.85)",
            nozzleFill: [100, 116, 139],
            pintleStroke: "rgba(2, 132, 199, 0.95)",
            pintleFill: [14, 165, 233],
            woodStroke: "rgba(79, 70, 229, 0.88)",
            woodFill: [99, 102, 241],
            toolpath: "rgba(5, 150, 105, 0.92)",
            spindle: "rgba(15, 23, 42, 0.9)",
            scanline: "rgba(37, 99, 235, 0.35)",
            text: "rgba(15, 23, 42, 0.88)",
            muted: "rgba(71, 85, 105, 0.78)"
          };
    }

    /* ----------------------------------------------------------------------
       Reusable Geometry Collectors (Quads + Lines + Points)
       ---------------------------------------------------------------------- */
    function createScene() {
      return {
        faces: [],
        lines: [],
        points: []
      };
    }

    function addQuad(scene, p0, p1, p2, p3, fillRgb, fillAlpha, stroke, lineWidth = 1) {
      scene.faces.push({
        pts: [p0, p1, p2, p3],
        fillRgb,
        fillAlpha,
        stroke,
        lineWidth
      });
    }

    function addBox(scene, cx, cy, cz, sx, sy, sz, fillRgb, fillAlpha, stroke, lineWidth = 1.1) {
      const hx = sx / 2;
      const hy = sy / 2;
      const hz = sz / 2;
      const v = [
        [cx - hx, cy - hy, cz - hz],
        [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz],
        [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz],
        [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz],
        [cx - hx, cy + hy, cz + hz]
      ];
      addQuad(scene, v[0], v[1], v[2], v[3], fillRgb, fillAlpha, stroke, lineWidth);
      addQuad(scene, v[5], v[4], v[7], v[6], fillRgb, fillAlpha, stroke, lineWidth);
      addQuad(scene, v[4], v[0], v[3], v[7], fillRgb, fillAlpha, stroke, lineWidth);
      addQuad(scene, v[1], v[5], v[6], v[2], fillRgb, fillAlpha, stroke, lineWidth);
      addQuad(scene, v[3], v[2], v[6], v[7], fillRgb, fillAlpha, stroke, lineWidth);
      addQuad(scene, v[4], v[5], v[1], v[0], fillRgb, fillAlpha, stroke, lineWidth);
    }

    function addCylinderZ(scene, cx, cy, z0, z1, radius, segs, fillRgb, fillAlpha, stroke) {
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        const x0 = cx + Math.cos(a0) * radius;
        const y0 = cy + Math.sin(a0) * radius;
        const x1 = cx + Math.cos(a1) * radius;
        const y1 = cy + Math.sin(a1) * radius;
        addQuad(
          scene,
          [x0, y0, z0],
          [x1, y1, z0],
          [x1, y1, z1],
          [x0, y0, z1],
          fillRgb,
          fillAlpha,
          stroke,
          0.95
        );
      }
    }

    function addWheel(scene, x, y, z, radius, width, stroke) {
      const segs = 14;
      const zIn = z > 0 ? z - width : z + width;
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2 + state.time * 1.1;
        const a1 = ((i + 1) / segs) * Math.PI * 2 + state.time * 1.1;
        const p0 = [x + Math.cos(a0) * radius, y + Math.sin(a0) * radius, z];
        const p1 = [x + Math.cos(a1) * radius, y + Math.sin(a1) * radius, z];
        const p2 = [x + Math.cos(a1) * radius, y + Math.sin(a1) * radius, zIn];
        const p3 = [x + Math.cos(a0) * radius, y + Math.sin(a0) * radius, zIn];
        addQuad(scene, p0, p1, p2, p3, [71, 85, 105], 0.16, stroke, 0.85);
        if (i % 3 === 0) {
          scene.lines.push({ a: [x, y, z], b: p0, stroke, width: 0.9, dashed: false });
        }
      }
    }

    /* ----------------------------------------------------------------------
       MODEL 1: DLR AI Parametric Vehicle + Battery + H2 Tanks + WVTA Cage
       ---------------------------------------------------------------------- */
    function buildDlrCar(scene, pal) {
      const p1 = state.param1 / 100; // Aero roofline & camber (coupe -> crossover)
      const p2 = state.param2 / 100; // Wheelbase & H2 packaging bay length

      const lenScale = lerp(0.88, 1.15, p2);
      const roofH = lerp(0.84, 1.24, p1);
      const cabinBack = lerp(0.32, 0.78, p1);
      const halfW = lerp(0.86, 0.95, p1 * 0.5 + p2 * 0.5);
      const floorY = -0.34;

      // Longitudinal ribs [x, bottomY, beltY, roofY, roofWidthFactor]
      const ribs = [
        [-2.05 * lenScale, floorY + 0.16, 0.12, 0.12, 0.56],
        [-1.68 * lenScale, floorY + 0.04, 0.34, 0.38, 0.78],
        [-1.02 * lenScale, floorY, 0.44, 0.48, 0.88],
        [-0.45 * lenScale, floorY, 0.52, roofH * 0.98, 0.68],
        [cabinBack * lenScale, floorY, 0.52, roofH, 0.66],
        [1.38 * lenScale, floorY + 0.02, 0.56, lerp(0.62, roofH * 0.9, p1), 0.72],
        [1.92 * lenScale, floorY + 0.14, 0.48, lerp(0.48, 0.68, p1), 0.66]
      ];

      // Loft exterior car body shell (translucent CAD skin)
      const shellAlpha = state.wireframe ? 0.03 : 0.18;
      for (let i = 0; i < ribs.length - 1; i++) {
        const r0 = ribs[i];
        const r1 = ribs[i + 1];
        const w0 = halfW * (i === 0 ? 0.76 : 1);
        const w1 = halfW * (i + 1 === ribs.length - 1 ? 0.84 : 1);
        const rw0 = halfW * r0[4];
        const rw1 = halfW * r1[4];

        // Roof / Hood center strip
        addQuad(
          scene,
          [r0[0], r0[3], -rw0],
          [r1[0], r1[3], -rw1],
          [r1[0], r1[3], rw1],
          [r0[0], r0[3], rw0],
          pal.shellFillBase,
          shellAlpha,
          pal.shellStroke,
          1.15
        );

        // Right & Left greenhouse slopes + lower flanks
        [-1, 1].forEach((side) => {
          addQuad(
            scene,
            [r0[0], r0[2], side * w0],
            [r1[0], r1[2], side * w1],
            [r1[0], r1[3], side * rw1],
            [r0[0], r0[3], side * rw0],
            pal.shellFillBase,
            shellAlpha * 0.85,
            pal.shellStroke,
            1.0
          );
          addQuad(
            scene,
            [r0[0], r0[1], side * (w0 * 0.94)],
            [r1[0], r1[1], side * (w1 * 0.94)],
            [r1[0], r1[2], side * w1],
            [r0[0], r0[2], side * w0],
            pal.shellFillBase,
            shellAlpha * 0.7,
            pal.shellStroke,
            0.9
          );
        });
      }

      // 4 Wheels dynamically tracking wheelbase
      const frontAxleX = -1.24 * lenScale;
      const rearAxleX = 1.24 * lenScale;
      const wheelR = lerp(0.36, 0.42, p1);
      addWheel(scene, frontAxleX, floorY + 0.04, halfW + 0.04, wheelR, 0.24, pal.wheelStroke);
      addWheel(scene, frontAxleX, floorY + 0.04, -halfW - 0.04, wheelR, 0.24, pal.wheelStroke);
      addWheel(scene, rearAxleX, floorY + 0.04, halfW + 0.04, wheelR, 0.24, pal.wheelStroke);
      addWheel(scene, rearAxleX, floorY + 0.04, -halfW - 0.04, wheelR, 0.24, pal.wheelStroke);

      // INTERNAL PACKAGING 1: Underfloor Battery Pack (blue glowing array)
      const batLen = (rearAxleX - frontAxleX) * 0.64;
      const batW = halfW * 1.28;
      const batAlpha = state.wireframe ? 0.14 : 0.42;
      addBox(
        scene,
        -0.1 * lenScale,
        floorY + 0.14,
        0,
        batLen,
        0.18,
        batW,
        pal.batteryFill,
        batAlpha,
        pal.batteryStroke,
        1.3
      );

      // INTERNAL PACKAGING 2: Dual Cylindrical Hydrogen Tanks refitted dynamically
      const tankR = lerp(0.16, 0.23, (p1 + p2) * 0.5);
      const tankSpan = halfW * 1.24;
      const h2Alpha = state.wireframe ? 0.18 : 0.48;
      addCylinderZ(
        scene,
        rearAxleX - 0.22 * lenScale,
        floorY + 0.36 + tankR * 0.4,
        -tankSpan / 2,
        tankSpan / 2,
        tankR,
        12,
        pal.h2Fill,
        h2Alpha,
        pal.h2Stroke
      );
      addCylinderZ(
        scene,
        rearAxleX + 0.26 * lenScale,
        floorY + 0.42 + tankR * 0.5,
        -tankSpan * 0.46,
        tankSpan * 0.46,
        tankR * 0.86,
        12,
        pal.h2Fill,
        h2Alpha,
        pal.h2Stroke
      );

      // WVTA 31-Rule Regulatory Approval Bounding Envelope (dashed amber)
      const bx = 2.15 * lenScale;
      const byTop = roofH + 0.14;
      const byBot = floorY - 0.28;
      const bz = halfW + 0.18;
      const corners = [
        [-bx, byBot, -bz], [bx, byBot, -bz], [bx, byBot, bz], [-bx, byBot, bz],
        [-bx, byTop, -bz], [bx, byTop, -bz], [bx, byTop, bz], [-bx, byTop, bz]
      ];
      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
      ];
      edges.forEach(([i, j]) => {
        scene.lines.push({ a: corners[i], b: corners[j], stroke: pal.wvta, width: 1, dashed: true });
      });

      // WVTA Driver Forward Sightline Ray
      scene.lines.push({
        a: [-0.2 * lenScale, roofH * 0.78, 0],
        b: [-2.45 * lenScale, floorY + 0.08, 0],
        stroke: pal.h2Stroke,
        width: 1.25,
        dashed: true
      });
    }

    /* ----------------------------------------------------------------------
       MODEL 2: Rocket Coaxial Pintle Injector & Bell Nozzle Cutaway
       ---------------------------------------------------------------------- */
    function buildPintleInjector(scene, pal) {
      const p1 = state.param1 / 100; // Pintle stroke / annular gap
      const p2 = state.param2 / 100; // Nozzle expansion ratio & swirl

      const exitR = lerp(0.85, 1.32, p2);
      const throatR = 0.42;
      const chamberR = 0.82;

      // Axisymmetric profile along X (left = manifold/injector, right = bell nozzle exit)
      const profile = [
        [-1.95, chamberR * 0.94],
        [-1.65, chamberR],
        [-0.75, chamberR],
        [-0.25, 0.66],
        [0.12, throatR],
        [0.42, lerp(0.58, 0.72, p2)],
        [1.05, lerp(0.76, 1.08, p2)],
        [1.82, exitR]
      ];

      // 270-degree cutaway revolution so internal pintle & flow are visible
      const segs = 16;
      const maxAngle = Math.PI * 1.5;
      const alpha = state.wireframe ? 0.04 : 0.24;

      for (let i = 0; i < profile.length - 1; i++) {
        const [x0, r0] = profile[i];
        const [x1, r1] = profile[i + 1];
        for (let s = 0; s < segs; s++) {
          const a0 = -Math.PI * 0.25 + (s / segs) * maxAngle;
          const a1 = -Math.PI * 0.25 + ((s + 1) / segs) * maxAngle;
          addQuad(
            scene,
            [x0, Math.cos(a0) * r0, Math.sin(a0) * r0],
            [x1, Math.cos(a0) * r1, Math.sin(a0) * r1],
            [x1, Math.cos(a1) * r1, Math.sin(a1) * r1],
            [x0, Math.cos(a1) * r0, Math.sin(a1) * r0],
            pal.nozzleFill,
            alpha,
            pal.nozzleStroke,
            0.95
          );
        }
      }

      // Central Coaxial Pintle Post & Movable Tip
      const pintleTipX = lerp(-1.22, -0.78, p1);
      const pintleR = 0.2;
      const pintleSegs = 12;
      for (let s = 0; s < pintleSegs; s++) {
        const a0 = (s / pintleSegs) * Math.PI * 2;
        const a1 = ((s + 1) / pintleSegs) * Math.PI * 2;
        addQuad(
          scene,
          [-2.05, Math.cos(a0) * pintleR, Math.sin(a0) * pintleR],
          [pintleTipX, Math.cos(a0) * (pintleR * 1.18), Math.sin(a0) * (pintleR * 1.18)],
          [pintleTipX, Math.cos(a1) * (pintleR * 1.18), Math.sin(a1) * (pintleR * 1.18)],
          [-2.05, Math.cos(a1) * pintleR, Math.sin(a1) * pintleR],
          pal.pintleFill,
          state.wireframe ? 0.14 : 0.56,
          pal.pintleStroke,
          1.2
        );
      }

      // Annular Outer Sleeve Collar
      const sleeveGap = lerp(0.06, 0.24, p1);
      const sleeveR = pintleR + 0.16 + sleeveGap * 0.3;
      for (let s = 0; s < pintleSegs; s++) {
        const a0 = (s / pintleSegs) * Math.PI * 2;
        const a1 = ((s + 1) / pintleSegs) * Math.PI * 2;
        addQuad(
          scene,
          [-1.95, Math.cos(a0) * sleeveR, Math.sin(a0) * sleeveR],
          [-1.42, Math.cos(a0) * sleeveR, Math.sin(a0) * sleeveR],
          [-1.42, Math.cos(a1) * sleeveR, Math.sin(a1) * sleeveR],
          [-1.95, Math.cos(a1) * sleeveR, Math.sin(a1) * sleeveR],
          pal.batteryFill,
          state.wireframe ? 0.1 : 0.35,
          pal.h2Stroke,
          1.0
        );
      }

      // Live Animated 3D Propellant Spray & Mach Exhaust Plume Particles
      const swirlRate = lerp(1.5, 4.5, p2);
      for (let i = 0; i < rocketParticles.length; i++) {
        const pt = rocketParticles[i];
        const t = (pt.phase + state.time * 0.42 * pt.speed) % 1.0;
        let x, r, col, size;
        if (t < 0.26) {
          // Injection zone around pintle tip
          const k = t / 0.26;
          x = lerp(pintleTipX - 0.35, -0.35, k);
          r = pt.kind === "radial"
            ? lerp(pintleR * 1.1, chamberR * 0.78, k)
            : lerp(sleeveR, chamberR * 0.62, k);
          col = pt.kind === "radial" ? "rgba(251, 191, 36, 0.92)" : "rgba(56, 189, 248, 0.92)";
          size = 2.4;
        } else if (t < 0.52) {
          // Converging combustion zone into throat
          const k = (t - 0.26) / 0.26;
          x = lerp(-0.35, 0.16, k);
          r = lerp(chamberR * 0.68, throatR * 0.72, k);
          col = "rgba(249, 115, 22, 0.92)";
          size = 2.7;
        } else {
          // Supersonic bell nozzle & Mach diamond exhaust plume
          const k = (t - 0.52) / 0.48;
          x = lerp(0.16, 2.55, k);
          const machWave = 1 + 0.18 * Math.sin(k * Math.PI * 4);
          r = lerp(throatR * 0.68, exitR * 0.82, Math.min(1, k * 1.15)) * machWave;
          col = k > 0.55 ? "rgba(129, 140, 248, 0.85)" : "rgba(52, 211, 153, 0.92)";
          size = lerp(2.8, 1.4, k);
        }
        const ang = pt.angle + t * swirlRate;
        scene.points.push({
          pos: [x, Math.cos(ang) * r, Math.sin(ang) * r],
          color: col,
          size
        });
      }
    }

    /* ----------------------------------------------------------------------
       MODEL 3: 5-Axis CNC Helical Twisted Surface & Live Milling Spindle
       ---------------------------------------------------------------------- */
    function buildCnc5Axis(scene, pal) {
      const p1 = state.param1 / 100; // Helical twist pitch
      const p2 = state.param2 / 100; // Profile fluting depth

      const twistTurns = lerp(1.0, 3.2, p1);
      const fluteAmp = lerp(0.05, 0.22, p2);
      const length = 3.5;
      const slices = 26;
      const radialSegs = 16;

      function surfacePoint(u, v) {
        // u in [0..1] along shaft X, v in [0..2*PI]
        const x = (u - 0.5) * length;
        const baseR = 0.46 + 0.12 * Math.sin(u * Math.PI) - 0.08 * u;
        const twist = u * Math.PI * 2 * twistTurns;
        const flute = fluteAmp * Math.cos(3 * (v - twist));
        const r = baseR + flute;
        return [x, Math.cos(v) * r, Math.sin(v) * r];
      }

      const alpha = state.wireframe ? 0.05 : 0.26;
      for (let i = 0; i < slices; i++) {
        const u0 = i / slices;
        const u1 = (i + 1) / slices;
        for (let j = 0; j < radialSegs; j++) {
          const v0 = (j / radialSegs) * Math.PI * 2;
          const v1 = ((j + 1) / radialSegs) * Math.PI * 2;
          addQuad(
            scene,
            surfacePoint(u0, v0),
            surfacePoint(u1, v0),
            surfacePoint(u1, v1),
            surfacePoint(u0, v1),
            pal.woodFill,
            alpha,
            pal.woodStroke,
            0.85
          );
        }
      }

      // Continuous glowing 3D spiral CAM toolpath ribbon
      const pathSteps = 96;
      let prevPt = null;
      for (let i = 0; i <= pathSteps; i++) {
        const t = i / pathSteps;
        const v = t * Math.PI * 2 * (twistTurns + 3.5);
        const pt = surfacePoint(t, v);
        // Offset slightly outward along radial vector
        const rad = Math.hypot(pt[1], pt[2]) || 1;
        const outPt = [pt[0], pt[1] * (1 + 0.06 / rad), pt[2] * (1 + 0.06 / rad)];
        if (prevPt) {
          scene.lines.push({ a: prevPt, b: outPt, stroke: pal.toolpath, width: 1.4, dashed: false });
        }
        prevPt = outPt;
      }

      // Live Animated 5-Axis Milling Tool & Tilted Spindle aligned to Surface Normal
      const cutU = 0.12 + ((state.time * 0.11) % 0.76);
      const cutV = cutU * Math.PI * 2 * (twistTurns + 3.5);
      const contact = surfacePoint(cutU, cutV);
      const du = surfacePoint(Math.min(1, cutU + 0.015), cutV);
      const dv = surfacePoint(cutU, cutV + 0.05);
      const nrm = norm3(cross3(sub3(du, contact), sub3(dv, contact)));
      // Ensure normal points outward from shaft centerline
      const outwardSign = dot3(nrm, [0, contact[1], contact[2]]) >= 0 ? 1 : -1;
      const n = [nrm[0] * outwardSign, nrm[1] * outwardSign, nrm[2] * outwardSign];

      const shankEnd = [contact[0] + n[0] * 0.72, contact[1] + n[1] * 0.72, contact[2] + n[2] * 0.72];
      const holderEnd = [contact[0] + n[0] * 1.25, contact[1] + n[1] * 1.25, contact[2] + n[2] * 1.25];

      // End-mill cutter & spindle axis vector
      scene.lines.push({ a: contact, b: shankEnd, stroke: "#f59e0b", width: 3.4, dashed: false });
      scene.lines.push({ a: shankEnd, b: holderEnd, stroke: pal.spindle, width: 7.5, dashed: false });
      scene.points.push({ pos: contact, color: "#fbbf24", size: 4.5 });

      // Tiny golden cutting sparks at contact point
      for (let i = 0; i < cncSparks.length; i++) {
        const sp = cncSparks[i];
        const age = (sp.life + state.time * 1.5) % 1.0;
        const spread = age * 0.42;
        const sx = contact[0] + Math.sin(sp.seed * 3.1) * spread;
        const sy = contact[1] + n[1] * spread + Math.cos(sp.seed * 5.7) * spread * 0.6;
        const sz = contact[2] + n[2] * spread + Math.sin(sp.seed * 7.3) * spread * 0.6;
        scene.points.push({
          pos: [sx, sy, sz],
          color: `rgba(251, 191, 36, ${(1 - age).toFixed(2)})`,
          size: lerp(2.4, 0.7, age)
        });
      }
    }

    /* ----------------------------------------------------------------------
       Main Viewport Render Frame
       ---------------------------------------------------------------------- */
    function render() {
      ctx.clearRect(0, 0, w, h);
      const pal = getPalette();
      const cx = w * 0.5;
      const cy = h * 0.44;
      const scale = Math.min(w, h) * 0.25 * state.morphScale;
      const fov = 4.6;
      const camDist = 6.2;

      // Draw subtle 3D CAD floor reference grid under the model
      const floorY = -1.05;
      ctx.lineWidth = 1;
      ctx.strokeStyle = pal.grid;
      for (let g = -2.4; g <= 2.41; g += 0.6) {
        const a = projectPoint(rotatePoint([g, floorY, -2.4], state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        const b = projectPoint(rotatePoint([g, floorY, 2.4], state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();

        const c = projectPoint(rotatePoint([-2.4, floorY, g], state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        const d = projectPoint(rotatePoint([2.4, floorY, g], state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        ctx.beginPath();
        ctx.moveTo(c[0], c[1]);
        ctx.lineTo(d[0], d[1]);
        ctx.stroke();
      }

      // Build current procedural 3D model
      const scene = createScene();
      if (state.model === "dlr_car") buildDlrCar(scene, pal);
      else if (state.model === "pintle_injector") buildPintleInjector(scene, pal);
      else buildCnc5Axis(scene, pal);

      // Transform & z-sort faces (painter's algorithm)
      const lightDir = norm3([0.55, 0.72, -0.45]);
      const projectedFaces = scene.faces.map((f) => {
        const rPts = f.pts.map((p) => rotatePoint(p, state.rotX, state.rotY));
        const pPts = rPts.map((p) => projectPoint(p, cx, cy, fov, camDist, scale));
        const avgZ = (rPts[0][2] + rPts[1][2] + rPts[2][2] + rPts[3][2]) * 0.25;
        const n = norm3(cross3(sub3(rPts[1], rPts[0]), sub3(rPts[2], rPts[0])));
        const shade = 0.55 + Math.abs(dot3(n, lightDir)) * 0.55;
        return { pPts, avgZ, shade, f };
      });
      projectedFaces.sort((a, b) => b.avgZ - a.avgZ);

      for (let i = 0; i < projectedFaces.length; i++) {
        const { pPts, shade, f } = projectedFaces[i];
        ctx.beginPath();
        ctx.moveTo(pPts[0][0], pPts[0][1]);
        ctx.lineTo(pPts[1][0], pPts[1][1]);
        ctx.lineTo(pPts[2][0], pPts[2][1]);
        ctx.lineTo(pPts[3][0], pPts[3][1]);
        ctx.closePath();

        if (f.fillAlpha > 0.005) {
          const r = Math.min(255, Math.round(f.fillRgb[0] * shade));
          const g = Math.min(255, Math.round(f.fillRgb[1] * shade));
          const b = Math.min(255, Math.round(f.fillRgb[2] * shade));
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${f.fillAlpha})`;
          ctx.fill();
        }
        if (f.stroke) {
          ctx.strokeStyle = f.stroke;
          ctx.lineWidth = f.lineWidth;
          ctx.stroke();
        }
      }

      // Draw 3D lines (WVTA envelope, CAM toolpaths, spindle, wheel spokes)
      for (let i = 0; i < scene.lines.length; i++) {
        const ln = scene.lines[i];
        const pa = projectPoint(rotatePoint(ln.a, state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        const pb = projectPoint(rotatePoint(ln.b, state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        ctx.save();
        ctx.strokeStyle = ln.stroke;
        ctx.lineWidth = ln.width || 1;
        if (ln.dashed) ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
        ctx.restore();
      }

      // Draw 3D particles (rocket plume / CNC sparks)
      for (let i = 0; i < scene.points.length; i++) {
        const pt = scene.points[i];
        const pp = projectPoint(rotatePoint(pt.pos, state.rotX, state.rotY), cx, cy, fov, camDist, scale);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pp[0], pp[1], pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Holographic AI Agent Sweep Scanline during automated morph
      if (state.sweepActive) {
        const elapsed = (performance.now() - state.sweepStart) / 2800;
        const scanX = (Math.sin(elapsed * Math.PI * 3) * 0.42 + 0.5) * w;
        const grad = ctx.createLinearGradient(scanX - 55, 0, scanX + 55, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, pal.scanline);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(scanX - 55, 0, 110, h);
      }

      // Bottom-left 3D Coordinate Axis Triad Gizmo (X, Y, Z)
      const gizmoX = 46;
      const gizmoY = h - 42;
      const axisLen = 24;
      const axes = [
        { v: [1, 0, 0], label: "X", color: pal.axisX },
        { v: [0, 1, 0], label: "Y", color: pal.axisY },
        { v: [0, 0, 1], label: "Z", color: pal.axisZ }
      ];
      ctx.font = '600 10px "JetBrains Mono", monospace';
      axes.forEach((ax) => {
        const rv = rotatePoint(ax.v, state.rotX, state.rotY);
        const ex = gizmoX + rv[0] * axisLen;
        const ey = gizmoY - rv[1] * axisLen;
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gizmoX, gizmoY);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.fillStyle = ax.color;
        ctx.fillText(ax.label, ex + 4, ey + 3);
      });
    }

    function stepAnimation(now) {
      if (!document.hidden && state.visible) {
        state.time += 0.016;
        state.morphScale = lerp(state.morphScale, 1, 0.14);

        // Automated AI Agent Sweep through 4 distinct design waypoints
        if (state.sweepActive) {
          const totalMs = 2800;
          const t = clamp((now - state.sweepStart) / totalMs, 0, 1);
          const waypoints = [
            [18, 22],
            [86, 34],
            [74, 88],
            [35, 65],
            [50, 52]
          ];
          const seg = Math.min(waypoints.length - 2, Math.floor(t * (waypoints.length - 1)));
          const localT = t * (waypoints.length - 1) - seg;
          const ease = localT < 0.5 ? 2 * localT * localT : 1 - Math.pow(-2 * localT + 2, 2) / 2;
          state.param1 = Math.round(lerp(waypoints[seg][0], waypoints[seg + 1][0], ease));
          state.param2 = Math.round(lerp(waypoints[seg][1], waypoints[seg + 1][1], ease));
          if (callbacks && callbacks.onParamsSync) {
            callbacks.onParamsSync(state.param1, state.param2);
          }
          if (t >= 1) {
            state.sweepActive = false;
            if (callbacks && callbacks.onSweepEnd) callbacks.onSweepEnd();
          }
        }

        if (!state.isDragging) {
          // Apply gentle rotational inertia
          state.targetRotY += state.velY;
          state.targetRotX = clamp(state.targetRotX + state.velX, -0.75, 1.05);
          state.velX *= 0.92;
          state.velY *= 0.92;

          // Resume slow turntable rotation 2.2s after last drag
          if (!prefersReduced() && now - state.lastInteractTime > 2200) {
            state.targetRotY += state.sweepActive ? 0.014 : 0.0055;
          }
        }

        state.rotX = lerp(state.rotX, state.targetRotX, 0.15);
        state.rotY = lerp(state.rotY, state.targetRotY, 0.15);
        render();
      }
      if (!prefersReduced()) {
        requestAnimationFrame(stepAnimation);
      }
    }

    // Pointer Drag Orbit (intentionally NO wheel hijacking so page scroll stays smooth!)
    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      state.isDragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.velX = 0;
      state.velY = 0;
      state.lastInteractTime = performance.now();
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!state.isDragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetRotY += dx * 0.009;
      state.targetRotX = clamp(state.targetRotX + dy * 0.008, -0.75, 1.05);
      state.velY = dx * 0.0018;
      state.velX = dy * 0.0015;
      state.lastInteractTime = performance.now();
      if (prefersReduced()) render();
    });

    const endDrag = () => {
      state.isDragging = false;
      state.lastInteractTime = performance.now();
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Pause when scrolled out of view
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          state.visible = entries[0].isIntersecting;
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    window.addEventListener("resize", () => {
      resize();
      render();
    });

    resize();
    render();
    if (!prefersReduced()) {
      requestAnimationFrame(stepAnimation);
    }

    return {
      setModel(modelId) {
        if (state.model !== modelId) {
          state.model = modelId;
          state.morphScale = 0.72;
          state.targetRotY += 0.95;
          if (modelId === "pintle_injector") state.targetRotX = 0.24;
          else if (modelId === "cnc_5axis") state.targetRotX = 0.42;
          else state.targetRotX = 0.32;
          render();
        }
      },
      setParams(p1, p2) {
        state.param1 = clamp(Number(p1), 0, 100);
        state.param2 = clamp(Number(p2), 0, 100);
        if (prefersReduced()) render();
      },
      triggerSweep() {
        state.sweepActive = true;
        state.sweepStart = performance.now();
        if (prefersReduced()) {
          state.param1 = 76;
          state.param2 = 68;
          state.sweepActive = false;
          if (callbacks && callbacks.onParamsSync) callbacks.onParamsSync(state.param1, state.param2);
          render();
        }
      },
      toggleWireframe() {
        state.wireframe = !state.wireframe;
        render();
        return state.wireframe;
      },
      resetView() {
        state.targetRotX = 0.34;
        state.targetRotY = -0.62;
        state.param1 = 48;
        state.param2 = 52;
        state.wireframe = false;
        state.morphScale = 0.86;
        if (callbacks && callbacks.onParamsSync) callbacks.onParamsSync(48, 52);
        render();
      },
      refreshTheme() {
        render();
      }
    };
  }

  window.TG_ENGINE_3D = {
    initAmbientBackground3D,
    initCADViewport
  };
})();
