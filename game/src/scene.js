// scene.js — THE LAST LIGHT: the painted lamp room.
//
// One palette, one line style, through every screen: storm-lamp / brass-and-ink.
// Deep navy walls, brass fittings, ink-black silhouettes, one strong light source
// — the lamp and its beam — with the rest of the room falling into shadow.

function drawRoom(ctx, t) {
  // Walls: cold navy, darker toward the edges.
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#1b2740');
  wall.addColorStop(0.62, '#141d31');
  wall.addColorStop(1, '#0b101f');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, H);

  // Wall panels and rivets — brass-and-ink line work.
  ctx.strokeStyle = 'rgba(196,154,74,0.28)';
  ctx.lineWidth = 2;
  for (const x of [70, 1210]) {
    ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, 560); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(196,154,74,0.16)';
  ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(W, 60); ctx.stroke();
  ctx.fillStyle = 'rgba(196,154,74,0.5)';
  for (const x of [70, 1210]) for (const y of [90, 200, 310, 420, 520]) {
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }

  drawWindow(ctx, t);
  drawFloor(ctx, t);
  drawStove(ctx, t);
  drawLectern(ctx, t);
  drawLamp(ctx, t);
}

// The round storm window, left: the sea, the rocks, the ship that must not die.
function drawWindow(ctx, t) {
  const cx = 178, cy = 175, r = 110;
  // Brass ring.
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath(); ctx.arc(cx, cy, r + 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c49a4a';
  ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.fill();
  // The storm sea.
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  const sea = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sea.addColorStop(0, '#232c42');
  sea.addColorStop(0.55, '#1a2438');
  sea.addColorStop(1, '#0e1626');
  ctx.fillStyle = sea;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Rain-lashed waves.
  ctx.strokeStyle = 'rgba(160,190,230,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const yy = cy - 30 + i * 26 + Math.sin(t * 1.7 + i * 2.1) * 4;
    ctx.beginPath();
    for (let x = cx - r; x <= cx + r; x += 14) {
      const y = yy + Math.sin(x * 0.05 + t * 3 + i) * 5;
      x === cx - r ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // The rocks and the ship, small and far and in trouble.
  ctx.fillStyle = '#05080f';
  ctx.beginPath();
  ctx.moveTo(cx - 95, cy + 92); ctx.lineTo(cx - 45, cy + 38);
  ctx.lineTo(cx - 8, cy + 92); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 30, cy + 92); ctx.lineTo(cx + 62, cy + 55);
  ctx.lineTo(cx + 95, cy + 92); ctx.closePath(); ctx.fill();
  // Ship hull + broken mast, listing toward the rocks.
  ctx.save();
  ctx.translate(cx + 12, cy + 52); ctx.rotate(0.16);
  ctx.fillRect(-26, -4, 52, 9);
  ctx.fillRect(4, -26, 3, 24);
  ctx.fillStyle = 'rgba(220,190,120,0.85)';
  ctx.fillRect(-30, -8, 4, 4); // a lantern on the ship, waiting for ours
  ctx.restore();
  // Lightning now and then — a blink of the storm, seeded so shots are steady.
  const flash = Math.sin(t * 0.9) > 0.985 ? 0.25 : 0;
  if (flash > 0) { ctx.fillStyle = `rgba(210,225,255,${flash})`; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  // Window mullions.
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
  ctx.restore();
  // Glass shine.
  ctx.strokeStyle = 'rgba(200,220,255,0.18)';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(cx - 70, cy + 80); ctx.lineTo(cx + 10, cy - 70); ctx.stroke();
}

function drawFloor(ctx, t) {
  const fl = ctx.createLinearGradient(0, 400, 0, 470);
  fl.addColorStop(0, '#2a2118');
  fl.addColorStop(1, '#171208');
  ctx.fillStyle = fl;
  ctx.fillRect(0, 400, W, 70);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 2;
  for (let y = 420; y < 470; y += 24) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // A worn rug under the lamp — brass border, ink centre.
  ctx.fillStyle = '#3d2f1c';
  ctx.fillRect(500, 428, 280, 34);
  ctx.strokeStyle = '#c49a4a';
  ctx.lineWidth = 3;
  ctx.strokeRect(508, 434, 264, 22);
  ctx.strokeStyle = 'rgba(196,154,74,0.5)';
  ctx.beginPath(); ctx.moveTo(520, 445); ctx.lineTo(760, 445); ctx.stroke();
}

// The iron stove, bottom-left: low fire, warm glow, the sea-bag beside it.
function drawStove(ctx, t) {
  const x = 150, y = 360;
  // Warm glow on the floor.
  const glow = ctx.createRadialGradient(x, y + 60, 8, x, y + 60, 150);
  glow.addColorStop(0, 'rgba(255,140,50,0.28)');
  glow.addColorStop(1, 'rgba(255,140,50,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 160, y - 40, 320, 220);
  // Body.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.roundRect(x - 78, y - 10, 156, 118, 12);
  ctx.fill();
  ctx.strokeStyle = '#c49a4a';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Flue pipe up.
  ctx.fillStyle = '#26262e';
  ctx.fillRect(x - 14, y - 150, 28, 142);
  ctx.strokeStyle = 'rgba(196,154,74,0.5)';
  ctx.beginPath(); ctx.moveTo(x - 14, y - 150); ctx.lineTo(x - 14, y - 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, y - 150); ctx.lineTo(x + 14, y - 10); ctx.stroke();
  // Fire mouth.
  ctx.fillStyle = '#0a0503';
  ctx.beginPath(); ctx.roundRect(x - 52, y + 28, 104, 52, 8); ctx.fill();
  const fl = Math.sin(t * 9) * 4 + Math.sin(t * 23) * 2;
  ctx.fillStyle = '#ff7a26';
  ctx.beginPath();
  ctx.moveTo(x - 44, y + 76);
  ctx.quadraticCurveTo(x - 30, y + 34 + fl, x - 12, y + 76);
  ctx.quadraticCurveTo(x + 8, y + 44 - fl, x + 20, y + 76);
  ctx.quadraticCurveTo(x + 34, y + 40 + fl, x + 44, y + 76);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd27a';
  ctx.beginPath();
  ctx.moveTo(x - 24, y + 76);
  ctx.quadraticCurveTo(x - 10, y + 52 + fl, x + 4, y + 76);
  ctx.quadraticCurveTo(x + 14, y + 58 - fl, x + 24, y + 76);
  ctx.closePath(); ctx.fill();
  // The sea-bag, leaning on the stove — Tomas's bag, when he points you at it.
  ctx.fillStyle = '#4a3a26';
  ctx.beginPath();
  ctx.moveTo(x + 92, y + 108); ctx.lineTo(x + 88, y + 62);
  ctx.quadraticCurveTo(x + 112, y + 44, x + 138, y + 60);
  ctx.lineTo(x + 136, y + 108); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2e2415';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 92, y + 74); ctx.lineTo(x + 136, y + 72); ctx.stroke();
}

// The lectern under the lamp: the keeper's logbook hangs here, chained in brass.
function drawLectern(ctx, t) {
  const x = 810, y = 380;
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.moveTo(x - 52, y + 96); ctx.lineTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.lineTo(x + 52, y + 96); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c49a4a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#3a2c18';
  ctx.fillRect(x - 58, y - 8, 116, 12);
  // The logbook, open: two cream pages, ink lines.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.moveTo(x - 52, y - 10); ctx.lineTo(x, y - 26); ctx.lineTo(x, y - 6); ctx.lineTo(x - 52, y + 8); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 52, y - 10); ctx.lineTo(x, y - 26); ctx.lineTo(x, y - 6); ctx.lineTo(x + 52, y + 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,30,15,0.75)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x - 46, y - 12 + i * 7); ctx.lineTo(x - 8, y - 20 + i * 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, y - 20 + i * 7); ctx.lineTo(x + 46, y - 12 + i * 7); ctx.stroke();
  }
}

// The Fresnel lamp — the focal point. One strong light source; everything else
// falls into shadow around it.
function drawLamp(ctx, t) {
  const cx = 640, cy = 185;
  const lit = G.lampLit;
  const core = lit ? 1 : (G.wickInstalled ? 0.45 : 0.16);
  // Halo.
  const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, 260);
  halo.addColorStop(0, `rgba(255,200,90,${0.5 * core + 0.06})`);
  halo.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - 270, cy - 270, 540, 540);
  // Brass frame.
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath(); ctx.arc(cx, cy, 108, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c49a4a';
  ctx.beginPath(); ctx.arc(cx, cy, 100, 0, Math.PI * 2); ctx.fill();
  // Fresnel rings.
  for (let r = 88; r > 12; r -= 15) {
    ctx.fillStyle = r % 30 === 13 ? 'rgba(255,220,130,0.9)' : 'rgba(255,235,170,0.55)';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,85,20,0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // The glowing core.
  const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 34);
  cg.addColorStop(0, `rgba(255,246,200,${0.35 + 0.65 * core})`);
  cg.addColorStop(0.6, `rgba(255,205,90,${0.25 + 0.6 * core})`);
  cg.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();
  // The wick, once installed — a small dark thread at the heart of the lens.
  if (G.wickInstalled) {
    ctx.strokeStyle = '#241a08';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 8, cy + 26); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx + 8, cy + 26); ctx.stroke();
  }
  // Fog on the lens until it is wiped — a grey veil with a handprint of clear glass.
  if (!G.lensClear) {
    ctx.fillStyle = 'rgba(180,190,205,0.28)';
    ctx.beginPath(); ctx.arc(cx, cy, 88, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(220,230,245,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 30, cy - 20, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 34, cy + 26, 18, 0, Math.PI * 2); ctx.stroke();
  }
  // The pedestal and the lamp-room floor hatch.
  ctx.fillStyle = '#6b5220';
  ctx.fillRect(cx - 16, cy + 100, 32, 120);
  ctx.fillStyle = '#8a6a2a';
  ctx.fillRect(cx - 46, cy + 214, 92, 12);
  // The beam, once lit — it sweeps the storm through the window.
  if (lit) {
    const a = -0.5 + Math.sin(t * 0.6) * 0.22;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const beam = ctx.createLinearGradient(0, 0, -560, 0);
    beam.addColorStop(0, 'rgba(255,225,130,0.55)');
    beam.addColorStop(1, 'rgba(255,225,130,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -26); ctx.lineTo(-560, -150); ctx.lineTo(-560, 150); ctx.lineTo(0, 26);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

// Rain against the glass, seeded so a screenshot is the same every time.
function drawRain(ctx, t) {
  ctx.strokeStyle = 'rgba(170,200,240,0.30)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 42; i++) {
    const x = ((i * 173 + t * 260) % 1280 + 1280) % 1280;
    const y = ((i * 89 + t * 520) % 720 + 720) % 720;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 18); ctx.stroke();
  }
}
