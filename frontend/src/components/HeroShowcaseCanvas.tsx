"use client";

import { useEffect, useRef } from "react";

function drawHeroFrame(ctx: CanvasRenderingContext2D, w: number, h: number, f: number) {
  ctx.imageSmoothingEnabled = false;

  const setPx = (x: number, y: number, color: string) => {
    if (x >= 0 && x < w && y >= 0 && y < h) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    }
  };

  const fillRect = (x: number, y: number, rw: number, rh: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, rw, rh);
  };

  // 1. MULTI-BAND DUSK & SYNTHWAVE SKY (y = 0..45) WITH ORDERED DITHERING
  fillRect(0, 0, w, 12, "#060814");
  fillRect(0, 12, w, 11, "#0b1024");
  fillRect(0, 23, w, 11, "#141336");
  fillRect(0, 34, w, 12, "#241445");

  for (let x = 0; x < w; x += 2) {
    setPx(x, 12, "#060814");
    setPx(x + 1, 11, "#0b1024");
    setPx(x, 23, "#0b1024");
    setPx(x + 1, 22, "#141336");
    setPx(x, 34, "#141336");
    setPx(x + 1, 33, "#241445");
  }

  // Twinkling stars & constellations in upper sky
  const starCoords: [number, number][] = [
    [8, 4], [19, 7], [28, 3], [41, 6], [55, 4], [67, 8], [79, 3],
    [92, 6], [106, 4], [118, 7], [131, 3], [139, 9], [14, 15],
    [49, 14], [73, 13], [101, 15], [124, 12], [62, 18],
  ];
  starCoords.forEach(([sx, sy], idx) => {
    const twinkle = (idx + f) % 4 === 0;
    const col = idx % 4 === 0 ? "#3cffd0" : idx % 3 === 0 ? "#ffe600" : "#ffffff";
    setPx(sx, sy, twinkle ? "#ffffff" : col);
    if (twinkle && idx % 2 === 0) {
      setPx(sx - 1, sy, "#38bdf8");
      setPx(sx + 1, sy, "#38bdf8");
      setPx(sx, sy - 1, "#38bdf8");
      setPx(sx, sy + 1, "#38bdf8");
    }
  });

  // Distant ringed cyber-moon in upper-left sky (cx=22, cy=11)
  for (let py = -4; py <= 4; py++) {
    for (let px = -4; px <= 4; px++) {
      if (px * px + py * py <= 16) {
        setPx(22 + px, 11 + py, px + py < 0 ? "#3cffd0" : "#0284c7");
      }
    }
  }
  fillRect(15, 11, 14, 1, "#ffffff");
  fillRect(17, 12, 10, 1, "#3cffd0");

  // 2. RETRO SYNTHWAVE SEGMENTED SUN (cx=56, cy=28, r=14)
  const sunCx = 56;
  const sunCy = 28;
  const sunR = 14;
  for (let py = -sunR; py <= sunR; py++) {
    const absY = sunCy + py;
    if (py === 3 || py === 6 || py === 9 || py === 11 || py === 12) continue;
    const rowColor =
      py < -6 ? "#ffe600" : py < -1 ? "#ff9900" : py < 5 ? "#ff5500" : "#ff2a85";
    for (let px = -sunR; px <= sunR; px++) {
      if (px * px + py * py <= sunR * sunR) {
        setPx(sunCx + px, absY, rowColor);
      }
    }
  }

  // 3. PARALLAX CYBERPUNK MEGACITY SKYLINE (SCROLLS LEFT AS MECHA ADVANCES)
  const wrapX = (val: number) => ((val % w) + w) % w;
  const farScroll = Math.floor(f / 2);
  const midScroll = f;

  const farTowers: [number, number, number][] = [
    [2, 22, 10], [16, 18, 12], [32, 24, 9], [45, 20, 11],
    [60, 25, 9], [74, 21, 12], [90, 19, 10], [104, 24, 11],
    [120, 20, 11], [134, 16, 10],
  ];
  farTowers.forEach(([baseBx, by, bw], idx) => {
    const bx = wrapX(baseBx - farScroll);
    if (bx + bw <= w) {
      fillRect(bx, by, bw, 45 - by, "#11162b");
    } else {
      const w1 = w - bx;
      fillRect(bx, by, w1, 45 - by, "#11162b");
      fillRect(0, by, bw - w1, 45 - by, "#11162b");
    }
    const spireX = wrapX(bx + Math.floor(bw / 2));
    fillRect(spireX, by - 4, 1, 4, "#334155");
    setPx(spireX, by - 5, (idx + f) % 2 === 0 ? "#ff2a85" : "#3cffd0");
  });

  const midTowers = [
    { x: 0, y: 26, w: 10, trim: "#3cffd0" },
    { x: 14, y: 21, w: 11, trim: "#ff2a85" },
    { x: 29, y: 28, w: 10, trim: "#5200ff" },
    { x: 43, y: 24, w: 12, trim: "#ffe600" },
    { x: 59, y: 30, w: 10, trim: "#3cffd0" },
    { x: 73, y: 25, w: 12, trim: "#ff2a85" },
    { x: 89, y: 29, w: 10, trim: "#38bdf8" },
    { x: 103, y: 22, w: 12, trim: "#ffe600" },
    { x: 119, y: 24, w: 11, trim: "#3cffd0" },
    { x: 133, y: 27, w: 10, trim: "#ff2a85" },
  ];
  midTowers.forEach((t, idx) => {
    const tx = wrapX(t.x - midScroll);
    for (let dx = 0; dx < t.w; dx++) {
      const colX = wrapX(tx + dx);
      fillRect(colX, t.y, 1, 45 - t.y, "#171f3a");
      setPx(colX, t.y, t.trim);
    }
    if (idx % 2 === 1) {
      fillRect(wrapX(tx + t.w - 2), t.y + 3, 1, 9, t.trim);
    }
    for (let wy = t.y + 3; wy < 43; wy += 3) {
      for (let wxOff = 2; wxOff < t.w - 2; wxOff += 2) {
        if ((wxOff + wy + idx) % 3 !== 0) {
          const winCol =
            (wxOff + wy) % 5 === 0
              ? "#ffe600"
              : (wxOff + idx) % 2 === 0
                ? "#3cffd0"
                : "#ff2a85";
          setPx(wrapX(tx + wxOff), wy, winCol);
        }
      }
    }
  });

  // Flying cyber-spinner hovercars streaking through sky
  const car1X = (18 + f * 5) % w;
  fillRect(car1X, 16, 4, 2, "#38bdf8");
  setPx(car1X + 4, 16, "#ffffff");
  fillRect(Math.max(0, car1X - 5), 16, 5, 1, "#ff2a85");

  const car2X = wrapX(110 - f * 4);
  fillRect(car2X, 20, 4, 2, "#ffe600");
  fillRect(wrapX(car2X + 4), 20, 5, 1, "#3cffd0");

  // 4. FORWARD-SCROLLING NEON HIGHWAY GROUND (SCROLLS LEFT AT -2PX/FRAME)
  fillRect(0, 45, w, 19, "#090d1a");
  fillRect(0, 45, w, 1, "#ff2a85");
  fillRect(0, 46, w, 1, "#3cffd0");

  [48, 50, 53, 57, 62].forEach((gy, idx) => {
    fillRect(0, gy, w, 1, idx % 2 === 0 ? "#1e293b" : "#2e1065");
  });

  const groundShift = ((-f * 2) % 12 + 12) % 12;
  for (let gx = groundShift - 12; gx < w + 12; gx += 12) {
    const topX = gx + 5;
    for (let step = 0; step <= 16; step++) {
      const px = Math.round(topX + ((gx - topX) * step) / 16);
      const py = 47 + step;
      setPx(px, py, step > 10 ? "#5200ff" : "#312e81");
    }
    fillRect(gx, 55, 4, 1, "#38bdf8");
  }

  // 5. TOWERING MECHAGODZILLA MARCHING FORWARD (8-Frame Biomechanical Stride)
  const walkPhase = f % 8;
  const torsoBob = walkPhase % 4 === 1 ? 1 : walkPhase % 4 === 3 ? -1 : 0;
  const firingBeam =
    walkPhase === 2 || walkPhase === 3 || walkPhase === 4 || walkPhase === 5;
  const charging = walkPhase === 1;
  const mx = 74;
  const my = 6 + torsoBob;

  const getLegKinematics = (p: number) => {
    const table = [
      { kneeDx: 3, kneeDy: 0, footDx: 4, footDy: 0, stomp: true },
      { kneeDx: 2, kneeDy: 1, footDx: 2, footDy: 0, stomp: false },
      { kneeDx: 1, kneeDy: 0, footDx: 0, footDy: 0, stomp: false },
      { kneeDx: 0, kneeDy: 0, footDx: -2, footDy: 0, stomp: false },
      { kneeDx: 2, kneeDy: -2, footDx: -2, footDy: -3, stomp: false },
      { kneeDx: 5, kneeDy: -4, footDx: 1, footDy: -5, stomp: false },
      { kneeDx: 6, kneeDy: -3, footDx: 5, footDy: -4, stomp: false },
      { kneeDx: 4, kneeDy: -1, footDx: 5, footDy: -1, stomp: false },
    ];
    return table[p];
  };

  const nearLeg = getLegKinematics(walkPhase);
  const farLeg = getLegKinematics((walkPhase + 4) % 8);

  // --- A. Far Right Leg ---
  const farHipX = mx + 8;
  const farKneeX = farHipX + farLeg.kneeDx;
  const farKneeY = 44 + farLeg.kneeDy;
  const farFootX = farHipX + farLeg.footDx;
  const farFootY = 53 + farLeg.footDy;

  fillRect(farHipX, 36 + torsoBob, 8, farKneeY - (36 + torsoBob) + 2, "#0f172a");
  fillRect(farHipX + 1, 37 + torsoBob, 6, farKneeY - (37 + torsoBob) + 1, "#1e293b");
  fillRect(farKneeX, farKneeY, 7, farFootY - farKneeY + 1, "#1e293b");
  fillRect(
    farKneeX + 1,
    farKneeY + 1,
    5,
    Math.max(2, farFootY - farKneeY - 1),
    "#334155"
  );
  setPx(farKneeX + 5, farKneeY + 1, "#00d2ff");
  fillRect(farFootX - 1, farFootY, 11, 3, "#0f172a");
  fillRect(farFootX, farFootY + 1, 9, 2, "#334155");
  fillRect(farFootX + 9, farFootY + 1, 2, 2, "#94a3b8");
  if (farLeg.stomp) {
    fillRect(farFootX - 2, 56, 14, 1, "#3cffd0");
    setPx(farFootX + 12, 55, "#ffe600");
  }

  // --- B. Sweeping Segmented Mechanical Tail ---
  const tailSway =
    walkPhase === 1 || walkPhase === 2 || walkPhase === 5 || walkPhase === 6
      ? -1
      : 0;
  fillRect(mx - 24, 48 + tailSway, 6, 3, "#334155");
  fillRect(mx - 23, 48 + tailSway, 4, 1, "#94a3b8");
  fillRect(mx - 26, 47 + tailSway, 3, 2, "#3cffd0");

  fillRect(mx - 19, 46 + tailSway, 7, 4, "#1e293b");
  fillRect(mx - 18, 46 + tailSway, 5, 2, "#64748b");

  fillRect(mx - 13, 43 + torsoBob, 8, 6, "#1e293b");
  fillRect(mx - 12, 44 + torsoBob, 6, 4, "#475569");
  fillRect(mx - 12, 43 + torsoBob, 5, 1, "#94a3b8");

  fillRect(mx - 6, 39 + torsoBob, 9, 8, "#1e293b");
  fillRect(mx - 5, 40 + torsoBob, 7, 6, "#475569");
  fillRect(mx - 4, 40 + torsoBob, 5, 1, "#cbd5e1");

  // --- C. Jagged Godzilla Atomic Dorsal Plates ---
  const dorsalSpines = [
    { x: mx - 16, y: 43 + tailSway, w: 3, h: 3 },
    { x: mx - 10, y: 39 + torsoBob, w: 3, h: 4 },
    { x: mx - 5, y: 34 + torsoBob, w: 4, h: 5 },
    { x: mx - 4, y: 27 + torsoBob, w: 5, h: 5 },
    { x: mx - 3, y: 20 + torsoBob, w: 5, h: 5 },
    { x: mx - 2, y: 14 + torsoBob, w: 4, h: 4 },
    { x: mx, y: 9 + torsoBob, w: 3, h: 4 },
  ];
  dorsalSpines.forEach((sp, idx) => {
    const isCharged = firingBeam || (charging && idx < 5) || idx === f % 7;
    const outerCol = isCharged ? "#00d2ff" : "#475569";
    const innerCol = isCharged ? "#3cffd0" : "#94a3b8";
    fillRect(sp.x, sp.y, sp.w, sp.h, outerCol);
    fillRect(
      sp.x + 1,
      sp.y + 1,
      Math.max(1, sp.w - 1),
      Math.max(1, sp.h - 2),
      innerCol
    );
    setPx(sp.x, sp.y, isCharged ? "#ffffff" : "#e2e8f0");
    setPx(sp.x + 1, sp.y - 1, isCharged ? "#ffffff" : "#94a3b8");
  });

  // --- D. Upright Armored Kaiju Torso & Abdominal Hydraulics ---
  fillRect(mx + 1, my + 10, 16, 22, "#1e293b");
  fillRect(mx + 2, my + 11, 14, 20, "#334155");
  fillRect(mx + 3, my + 12, 13, 8, "#64748b");
  fillRect(mx + 4, my + 12, 11, 2, "#cbd5e1");
  for (let ay = my + 21; ay <= my + 29; ay += 3) {
    fillRect(mx + 4, ay, 11, 2, "#64748b");
    fillRect(mx + 5, ay, 9, 1, "#94a3b8");
  }

  // Twin Shoulder Missile Pods
  fillRect(mx + 2, my + 10, 6, 4, "#475569");
  fillRect(mx + 3, my + 9, 4, 1, "#e2e8f0");
  setPx(mx + 7, my + 11, "#ff2a85");
  setPx(mx + 7, my + 12, "#ffe600");

  // Chest Absolute Zero / Maser Cannon Core
  fillRect(mx + 13, my + 14, 5, 6, "#0f172a");
  fillRect(mx + 14, my + 15, 4, 4, firingBeam ? "#ff2a85" : "#00d2ff");
  fillRect(mx + 15, my + 16, 2, 2, firingBeam ? "#ffe600" : "#3cffd0");
  setPx(mx + 15, my + 16, "#ffffff");

  // --- E. Near Left Leg ---
  const nearHipX = mx + 3;
  const nearKneeX = nearHipX + nearLeg.kneeDx;
  const nearKneeY = 44 + nearLeg.kneeDy;
  const nearFootX = nearHipX + nearLeg.footDx;
  const nearFootY = 53 + nearLeg.footDy;

  fillRect(nearHipX, 35 + torsoBob, 9, nearKneeY - (35 + torsoBob) + 2, "#1e293b");
  fillRect(
    nearHipX + 1,
    36 + torsoBob,
    7,
    nearKneeY - (36 + torsoBob) + 1,
    "#475569"
  );
  fillRect(
    nearHipX + 2,
    37 + torsoBob,
    5,
    Math.max(2, nearKneeY - (37 + torsoBob)),
    "#64748b"
  );
  fillRect(nearHipX + 3, 37 + torsoBob, 4, 1, "#cbd5e1");

  fillRect(nearKneeX - 1, nearKneeY, 8, nearFootY - nearKneeY + 1, "#1e293b");
  fillRect(
    nearKneeX,
    nearKneeY + 1,
    6,
    Math.max(2, nearFootY - nearKneeY),
    "#475569"
  );
  fillRect(
    nearKneeX + 1,
    nearKneeY + 1,
    4,
    Math.max(2, nearFootY - nearKneeY - 1),
    "#94a3b8"
  );
  fillRect(nearKneeX + 2, nearKneeY, 4, 2, "#3cffd0");
  setPx(nearKneeX + 4, nearKneeY, "#ffffff");

  fillRect(nearFootX - 1, nearFootY, 12, 4, "#1e293b");
  fillRect(nearFootX, nearFootY + 1, 10, 2, "#64748b");
  fillRect(nearFootX + 1, nearFootY, 8, 1, "#cbd5e1");
  fillRect(nearFootX + 10, nearFootY + 1, 2, 2, "#ffffff");
  setPx(nearFootX + 11, nearFootY + 3, "#cbd5e1");

  if (nearLeg.stomp) {
    fillRect(nearFootX - 3, 57, 16, 1, "#3cffd0");
    setPx(nearFootX - 4, 56, "#ffe600");
    setPx(nearFootX + 13, 56, "#ff2a85");
  }

  // --- F. Sculpted Mechagodzilla Head, Crest & Glowing Cyber-Eyes ---
  fillRect(mx + 3, my + 6, 10, 5, "#334155");
  fillRect(mx + 4, my + 7, 8, 1, "#94a3b8");
  fillRect(mx + 4, my + 9, 8, 1, "#94a3b8");

  fillRect(mx + 3, my, 13, 6, "#475569");
  fillRect(mx + 4, my + 1, 12, 4, "#94a3b8");
  fillRect(mx + 5, my, 9, 1, "#e2e8f0");
  fillRect(mx + 4, my - 2, 3, 2, "#cbd5e1");
  setPx(mx + 4, my - 3, "#ffffff");

  fillRect(mx + 15, my + 2, 7, 4, "#64748b");
  fillRect(mx + 15, my + 2, 6, 2, "#cbd5e1");
  setPx(mx + 20, my + 3, "#0f172a");

  fillRect(mx + 10, my + 2, 4, 2, "#ff2a85");
  fillRect(mx + 11, my + 2, 3, 1, "#ffe600");
  setPx(mx + 12, my + 2, "#ffffff");
  setPx(mx + 11, my + 4, "#ff2a85");

  for (let tx = mx + 14; tx <= mx + 20; tx += 2) {
    setPx(tx, my + 6, "#ffffff");
  }

  const jawOpenOffset = firingBeam ? 3 : charging ? 1 : 0;
  fillRect(mx + 9, my + 6 + jawOpenOffset, 12, 3, "#334155");
  fillRect(mx + 10, my + 7 + jawOpenOffset, 10, 1, "#94a3b8");
  for (let tx = mx + 15; tx <= mx + 19; tx += 2) {
    setPx(tx, my + 5 + jawOpenOffset, "#ffffff");
  }

  // --- G. Locked Wrist-Laser Arms & Chrome Claws ---
  fillRect(mx + 7, my + 13, 5, 6, "#334155");
  fillRect(mx + 8, my + 14, 3, 4, "#94a3b8");
  fillRect(mx + 11, my + 16, 9, 4, "#475569");
  fillRect(mx + 12, my + 16, 7, 2, "#cbd5e1");
  fillRect(mx + 13, my + 18, 5, 1, "#00d2ff");
  fillRect(mx + 20, my + 16, 3, 1, "#ffffff");
  fillRect(mx + 20, my + 18, 3, 1, "#e2e8f0");
  setPx(mx + 22, my + 17, "#3cffd0");

  // --- H. PROTON SCREAM ATOMIC LASER BEAM ---
  if (charging) {
    fillRect(mx + 19, my + 5, 4, 3, "#3cffd0");
    fillRect(mx + 20, my + 6, 2, 1, "#ffffff");
  } else if (firingBeam) {
    const beamY = my + 6;
    const beamLen = w - (mx + 20);
    fillRect(mx + 19, beamY - 1, beamLen, 5, "#00d2ff");
    fillRect(mx + 18, beamY, beamLen, 3, "#3cffd0");
    fillRect(mx + 17, beamY + 1, beamLen, 1, "#ffffff");

    for (let rxRing = mx + 26 + (f % 2) * 4; rxRing < w - 4; rxRing += 10) {
      fillRect(rxRing, beamY - 3, 2, 9, "#ff2a85");
      fillRect(rxRing, beamY - 2, 2, 7, "#ffe600");
      fillRect(rxRing, beamY, 2, 3, "#ffffff");
    }
  }
}

export default function HeroShowcaseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameIndex = 0;
    drawHeroFrame(ctx, canvas.width, canvas.height, frameIndex);

    const interval = setInterval(() => {
      frameIndex += 1;
      drawHeroFrame(ctx, canvas.width, canvas.height, frameIndex);
    }, 140);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        width={144}
        height={64}
        aria-label="Animated Cyber Rex widescreen pixel art stage"
        className="absolute inset-0 w-full h-full object-cover [image-rendering:pixelated] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0)_0px,rgba(0,0,0,0)_2px,rgba(0,0,0,0.28)_3px)]"
      />
    </>
  );
}
