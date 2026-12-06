// inventory.js — THE LAST LIGHT: the inventory strip and the objects in it.
//
// The game opens with two objects: a wet wick and a wool coat. Objects are used
// on hotspots — the strip is the second half of every puzzle.

const ITEMS = {
  'wet-wick': { name: 'Wet Wick', hint: 'Soaked through. The stove will dry it.' },
  'dry-wick': { name: 'Dry Wick', hint: 'Dry at last. It belongs in the lamp.' },
  'coat': { name: 'Wool Coat', hint: 'Warm. Tomas is shaking.' },
  'dry-cloth': { name: 'Dry Cloth', hint: 'For the fogged lens — never the rag.' },
};

const INV = { x: 420, y: 660, slot: 48, gap: 8 };

// Inventory slot rects, for clicks (recomputed every frame in render).
function inventorySlots() {
  return G.inventory.map((id, i) => ({
    id,
    x: INV.x + i * (INV.slot + INV.gap),
    y: INV.y,
    w: INV.slot,
    h: INV.slot,
  }));
}

function inventorySlotAt(x, y) {
  for (const s of inventorySlots()) {
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
  }
  return null;
}

function takeItem(id) {
  if (!G.inventory.includes(id)) G.inventory.push(id);
}

function dropItem(id) {
  G.inventory = G.inventory.filter((i) => i !== id);
  if (G.selectedItem === id) G.selectedItem = null;
}

function drawInventory(ctx, t) {
  // The strip: a brass-framed tray along the bottom.
  ctx.fillStyle = 'rgba(6,8,14,0.78)';
  ctx.beginPath(); ctx.roundRect(240, 656, 800, 56, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(196,154,74,0.7)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#d9c48a';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 256, 672);
  ctx.font = '11px Georgia, serif';
  ctx.fillStyle = '#9a8a62';
  ctx.fillText(G.selectedItem ? 'Click a hotspot to USE ' + ITEMS[G.selectedItem].name.toUpperCase() : 'Click an object, then a hotspot', 256, 698);

  const slots = inventorySlots();
  for (const s of slots) {
    const selected = G.selectedItem === s.id;
    ctx.fillStyle = selected ? 'rgba(255,210,110,0.25)' : 'rgba(255,255,255,0.06)';
    ctx.beginPath(); ctx.roundRect(s.x, s.y, s.w, s.h, 8); ctx.fill();
    ctx.strokeStyle = selected ? '#ffd26e' : 'rgba(196,154,74,0.55)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, s.id, s.x + s.w / 2, s.y + s.h / 2 - 5, 0.85, t);
    ctx.fillStyle = selected ? '#ffe9a8' : '#e8dcc0';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[s.id].name, s.x + s.w / 2, s.y + s.h - 6);
  }
  // Empty slots, ghosted, so the strip reads as a strip even with one object.
  for (let i = slots.length; i < 4; i++) {
    const x = INV.x + i * (INV.slot + INV.gap);
    ctx.strokeStyle = 'rgba(196,154,74,0.18)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.roundRect(x, INV.y, INV.slot, INV.slot, 8); ctx.stroke();
    ctx.setLineDash([]);
  }
}

// One icon per object, drawn in the brass-and-ink style.
function drawItemIcon(ctx, id, cx, cy, scale, t) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (id === 'wet-wick' || id === 'dry-wick') {
    const dry = id === 'dry-wick';
    ctx.strokeStyle = dry ? '#e8c96a' : '#7a8a9a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0.4, Math.PI * 2 - 0.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0.6, Math.PI * 2 - 0.6);
    ctx.stroke();
    ctx.strokeStyle = dry ? '#ffd26e' : '#5a6a7a';
    ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(24, -18); ctx.stroke();
    if (dry) {
      ctx.fillStyle = 'rgba(255,210,110,0.9)';
      ctx.beginPath(); ctx.arc(24, -20, 3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(140,170,210,0.9)';
      ctx.beginPath(); ctx.arc(10, 14, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-12, 10, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (id === 'coat') {
    ctx.fillStyle = '#3d5a3a';
    ctx.beginPath();
    ctx.moveTo(-14, -16); ctx.lineTo(14, -16); ctx.lineTo(20, 14); ctx.lineTo(-20, 14);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c49a4a';
    ctx.fillRect(-2, -14, 4, 28);
    ctx.beginPath(); ctx.arc(-8, -16, 6, 0, Math.PI); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -16, 6, 0, Math.PI); ctx.fill();
  } else if (id === 'dry-cloth') {
    ctx.fillStyle = '#e8e0cc';
    ctx.beginPath(); ctx.roundRect(-16, -12, 32, 24, 4); ctx.fill();
    ctx.strokeStyle = '#a33327';
    ctx.lineWidth = 2;
    ctx.strokeRect(-16, -12, 32, 24);
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke();
  }
  ctx.restore();
}
