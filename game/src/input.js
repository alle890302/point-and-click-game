// input.js — THE LAST LIGHT: mouse, keyboard, and the walk-then-use rule.
//
// One click does both: Mara walks to the hotspot and the answer happens the
// moment she arrives. No separate walk-then-use waits, no dead time.

function pointIn(r, x, y) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function handleMouseMove(x, y) {
  G.mouse.x = x;
  G.mouse.y = y;
  G.mouse.inside = true;
  if (G.state === 'play' && !G.dialogue && !G.panel) {
    const h = hotspotAt(x, y);
    G.hover = h ? h.id : null;
  } else {
    G.hover = null;
  }
}

function handleClick(x, y) {
  if (G.state === 'title') {
    if (pointIn(UI.beginRect, x, y)) newGame();
    return;
  }
  if (G.state === 'ending') {
    if (pointIn(UI.playAgainRect, x, y)) newGame();
    return;
  }
  // Panels close on their own terms.
  if (G.panel) {
    if (pointIn(UI.closeRect, x, y)) { G.panel = null; return; }
    if (G.panel.type === 'code') {
      for (const r of UI.codeRects) {
        if (pointIn(r, x, y)) { enterCode(r.n); return; }
      }
      return; // clicks outside the dial do nothing while the lamp asks
    }
    G.panel = null; // logbook: click anywhere to close
    return;
  }
  // Dialogue choices.
  if (G.dialogue) {
    for (const r of UI.choiceRects) {
      if (pointIn(r, x, y)) {
        const c = G.dialogue.choices[r.index];
        if (c && c.run) c.run();
        return;
      }
    }
    return; // clicks outside the dialogue do nothing while talking
  }
  // Inventory: click an object to pick it up, click it again to put it away.
  const slot = inventorySlotAt(x, y);
  if (slot) {
    G.selectedItem = G.selectedItem === slot.id ? null : slot.id;
    return;
  }
  // Hotspots: walk there, then use — one click.
  const h = hotspotAt(x, y);
  if (h) {
    G.keeper.tx = h.stand.x;
    G.keeper.ty = h.stand.y;
    G.keeper.dir = h.stand.x >= G.keeper.x ? 1 : -1;
    G.keeper.walking = true;
    G.keeper.pending = () => useHotspot(h);
    // Already standing close: answer at once, no walk at all.
    const dx = h.stand.x - G.keeper.x, dy = h.stand.y - G.keeper.y;
    if (dx * dx + dy * dy < 60 * 60) {
      G.keeper.walking = false;
      const p = G.keeper.pending;
      G.keeper.pending = null;
      p();
    }
    return;
  }
  // Clicked empty floor: walk there, nothing else.
  G.keeper.tx = Math.max(60, Math.min(W - 60, x));
  G.keeper.ty = 455;
  G.keeper.dir = G.keeper.tx >= G.keeper.x ? 1 : -1;
  G.keeper.walking = true;
  G.keeper.pending = null;
  G.selectedItem = null;
}

function handleKey(key) {
  if (key === 'Escape') {
    if (G.panel) G.panel = null;
    else if (G.dialogue) G.dialogue = null;
    else G.selectedItem = null;
    return;
  }
  if (key === 'r' || key === 'R') {
    if (G.state === 'ending') newGame();
    return;
  }
  if (G.dialogue && ['1', '2', '3'].includes(key)) {
    const i = Number(key) - 1;
    const c = G.dialogue.choices[i];
    if (c && c.run) c.run();
  }
}

// The keeper's walk: 700 px/s, so no walk ever leaves the player waiting.
function updateKeeper(dt) {
  const k = G.keeper;
  if (!k.walking) return;
  const dx = k.tx - k.x, dy = k.ty - k.y;
  const d = Math.hypot(dx, dy);
  const step = 700 * dt;
  if (d <= step) {
    k.x = k.tx; k.y = k.ty;
    k.walking = false;
    if (k.pending) { const p = k.pending; k.pending = null; p(); }
  } else {
    k.x += (dx / d) * step;
    k.y += (dy / d) * step;
  }
}
