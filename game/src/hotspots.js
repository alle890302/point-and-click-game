// hotspots.js — THE LAST LIGHT: the three usable hotspots.
//
// Exactly three: the LAMP, the STOVE, the SAILOR. Each one shows a glow ring and
// a label so it reads as usable at a glance, and each one answers a cursor verb
// — LOOK, TALK, TAKE, USE, LIGHT — that says what answers back.

const HOTSPOTS = [
  {
    id: 'lamp',
    name: 'THE LAMP',
    x: 640, y: 185, r: 100,
    stand: { x: 540, y: 430 },
    label: 'THE LAMP',
  },
  {
    id: 'stove',
    name: 'THE STOVE',
    x: 150, y: 385, r: 85,
    stand: { x: 300, y: 440 },
    label: 'THE STOVE',
    labelAbove: true,
  },
  {
    id: 'sailor',
    name: 'TOMAS, THE SAILOR',
    x: 1065, y: 395, r: 85,
    stand: { x: 930, y: 445 },
    label: 'TOMAS',
    labelAbove: true,
  },
];

function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const dx = x - h.x, dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

// The verb the cursor shows for this hotspot right now.
function hotspotVerb(h) {
  if (!h) return null;
  if (G.selectedItem) return 'USE';
  if (h.id === 'sailor') return 'TALK';
  if (h.id === 'stove' && G.clothFromBag && !G.hasDryCloth) return 'TAKE';
  if (h.id === 'lamp' && G.wickInstalled && G.lensClear && !G.lampLit) return 'LIGHT';
  return 'LOOK';
}

function drawHotspots(ctx, t) {
  for (const h of HOTSPOTS) {
    const hovered = G.hover === h.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + h.x);
    const alpha = hovered ? 0.95 : 0.45 + 0.2 * pulse;
    // Glow ring.
    ctx.strokeStyle = `rgba(255,210,110,${alpha})`;
    ctx.lineWidth = hovered ? 4 : 2.5;
    ctx.beginPath(); ctx.arc(h.x, h.y, h.r * (hovered ? 1.02 : 0.97), 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = `rgba(255,210,110,${alpha * 0.35})`;
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(h.x, h.y, h.r * 1.06, 0, Math.PI * 2); ctx.stroke();
    // Label plate under the ring — or above it, where the dialogue panel
    // would cover a plate below (the stove and the sailor).
    const labelY = h.labelAbove ? h.y - h.r - 32 : h.y + h.r + 14;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(h.label).width + 22;
    ctx.fillStyle = 'rgba(8,10,18,0.82)';
    ctx.beginPath(); ctx.roundRect(h.x - w / 2, labelY, w, 26, 6); ctx.fill();
    ctx.strokeStyle = `rgba(196,154,74,${hovered ? 1 : 0.6})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = hovered ? '#ffe9a8' : '#d9c48a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.label, h.x, labelY + 14);
    // A small pulsing dot marks the exact click point.
    ctx.fillStyle = `rgba(255,220,130,${0.5 + 0.5 * pulse})`;
    ctx.beginPath(); ctx.arc(h.x, h.y - h.r - 2, 4, 0, Math.PI * 2); ctx.fill();
  }
}
