// render.js — THE LAST LIGHT: everything the player sees, in draw order.
//
// Room, hotspots, the two characters, the HUD banner with the one rule, the
// message line, the inventory strip, the dialogue / logbook / code panels, the
// ending ledger, and the cursor. HUD text is never smaller than 13px at 1280 wide.

let UI = {
  choiceRects: [], // { x, y, w, h, index }
  codeRects: [],   // { x, y, w, h, n }
  playAgainRect: null,
  beginRect: null,
  closeRect: null,
};

function render(ctx, t) {
  ctx.clearRect(0, 0, W, H);
  if (G.state === 'title') { renderTitle(ctx, t); return; }
  drawRoom(ctx, t);
  drawHotspots(ctx, t);
  drawSailor(ctx, t);
  drawKeeper(ctx, G.keeper.x, G.keeper.y, G.keeper.dir, G.keeper.walking, t);
  drawRain(ctx, t);
  renderHud(ctx, t);
  drawInventory(ctx, t);
  renderMessage(ctx);
  if (G.dialogue) renderDialogue(ctx);
  if (G.panel) renderPanel(ctx);
  if (G.state === 'ending') renderEnding(ctx, t);
  drawCursor(ctx);
}

function renderTitle(ctx, t) {
  drawRoom(ctx, t);
  drawSailor(ctx, t);
  drawKeeper(ctx, 320, 455, 1, false, t);
  drawRain(ctx, t);
  // Dark veil so the title reads.
  ctx.fillStyle = 'rgba(5,8,16,0.55)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('THE LAST LIGHT', W / 2, 220);
  ctx.strokeStyle = '#c49a4a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(390, 248); ctx.lineTo(890, 248); ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A lighthouse point-and-click — the lamp must burn before dawn.', W / 2, 292);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#d9c48a';
  ctx.fillText('1 scene · 1 NPC who remembers · 3 hotspots · 2 objects · 3 puzzles · 6 dialogue branches · 3 endings', W / 2, 336);
  ctx.fillStyle = '#ff9a4a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('LIGHT THE LAMP BEFORE DAWN — THE SHIP IS ON THE ROCKS', W / 2, 384);
  // Begin button.
  const bw = 260, bh = 56, bx = W / 2 - bw / 2, by = 440;
  UI.beginRect = { x: bx, y: by, w: bw, h: bh };
  const hov = G.mouse.inside && G.mouse.x >= bx && G.mouse.x <= bx + bw && G.mouse.y >= by && G.mouse.y <= by + bh;
  ctx.fillStyle = hov ? '#c49a4a' : '#8a6a2a';
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 10); ctx.fill();
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#0b101f';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('BEGIN THE NIGHT', W / 2, by + bh / 2 + 1);
  ctx.fillStyle = '#9a8a62';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click a hotspot to walk there and use it — one click does both.', W / 2, 540);
  ctx.fillText('Click an object in the inventory, then a hotspot, to use it there.', W / 2, 566);
}

function renderHud(ctx, t) {
  // The one-rule banner: the loop and the trade-off, as a sentence.
  ctx.fillStyle = 'rgba(6,8,14,0.82)';
  ctx.fillRect(0, 0, W, 44);
  ctx.strokeStyle = 'rgba(196,154,74,0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, 44); ctx.lineTo(W, 44); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ff9a4a';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('LIGHT THE LAMP BEFORE DAWN — THE SHIP IS ON THE ROCKS', 18, 23);
  ctx.textAlign = 'right';
  ctx.fillStyle = G.minutesLeft <= 16 ? '#ff6a4a' : '#ffe9a8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(clockText(), W - 18, 23);
  // Counters: depth as numbers, on screen.
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#d9c48a';
  const counters = 'PUZZLES ' + G.puzzlesSolved + '/3    BRANCHES ' + G.branchesFound.size + '/6    ITEMS USED ' + G.itemsUsed;
  ctx.fillText(counters, 18, 66);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#9a8a62';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(G.coatGiven ? 'TOMAS REMEMBERS THE COAT' : (G.refusedCoat ? 'TOMAS REMEMBERS THE COLD' : 'TOMAS IS WAITING'), W - 18, 66);
}

function renderMessage(ctx) {
  if (!G.message || G.dialogue || G.panel) return;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 16px Georgia, serif';
  const w = ctx.measureText(G.message).width + 30;
  ctx.fillStyle = 'rgba(6,8,14,0.78)';
  ctx.beginPath(); ctx.roundRect(W / 2 - w / 2, 626, w, 26, 8); ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.fillText(G.message, W / 2, 640);
}

function renderDialogue(ctx) {
  const d = G.dialogue;
  const px = 150, py = 500, pw = W - 300, ph = 122;
  ctx.fillStyle = 'rgba(6,8,14,0.92)';
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 12); ctx.fill();
  ctx.strokeStyle = '#c49a4a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#ff9a4a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(d.speaker, px + 24, py + 12);
  ctx.fillStyle = '#f0e8d0';
  ctx.font = '16px Georgia, serif';
  wrapText(ctx, d.text, px + 24, py + 34, pw - 48, 20);
  // Choices, as buttons.
  UI.choiceRects = [];
  const cy = py + 80;
  let cx = px + 24;
  ctx.font = 'bold 14px Georgia, serif';
  d.choices.forEach((c, i) => {
    const w = ctx.measureText(c.label).width + 28;
    const hov = G.mouse.inside && G.mouse.x >= cx && G.mouse.x <= cx + w && G.mouse.y >= cy && G.mouse.y <= cy + 34;
    ctx.fillStyle = hov ? '#c49a4a' : 'rgba(196,154,74,0.18)';
    ctx.beginPath(); ctx.roundRect(cx, cy, w, 34, 8); ctx.fill();
    ctx.strokeStyle = '#c49a4a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = hov ? '#0b101f' : '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((i + 1) + '. ' + c.label, cx + w / 2, cy + 18);
    UI.choiceRects.push({ x: cx, y: cy, w, h: 34, index: i });
    cx += w + 14;
  });
}

function renderPanel(ctx) {
  const p = G.panel;
  const px = 290, py = 150, pw = W - 580, ph = 330;
  ctx.fillStyle = 'rgba(4,6,12,0.6)';
  ctx.fillRect(0, 0, W, H);
  // The logbook page: cream paper, ink lines.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#241a08';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(p.title, px + 28, py + 22);
  ctx.strokeStyle = '#8a6a2a';
  ctx.beginPath(); ctx.moveTo(px + 28, py + 54); ctx.lineTo(px + pw - 28, py + 54); ctx.stroke();
  if (p.type === 'logbook') {
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillStyle = '#3a2c14';
    let y = py + 72;
    for (const line of p.lines) {
      y += wrapText(ctx, line, px + 28, y, pw - 56, 26);
    }
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#7a6a42';
    ctx.fillText('Click anywhere to close the logbook.', px + 28, py + ph - 34);
  } else if (p.type === 'code') {
    ctx.font = '17px Georgia, serif';
    ctx.fillStyle = '#3a2c14';
    wrapText(ctx, 'The lamp asks for the day the last ship went down. ' +
      'The logbook says the 14th — and Tomas says the same, if he trusts you.', px + 28, py + 72, pw - 56, 26);
    UI.codeRects = [];
    const cy = py + 190;
    let cx = px + 28;
    ctx.font = 'bold 28px Georgia, serif';
    for (const n of CODE_CHOICES) {
      const w = 110;
      const hov = G.mouse.inside && G.mouse.x >= cx && G.mouse.x <= cx + w && G.mouse.y >= cy && G.mouse.y <= cy + 64;
      ctx.fillStyle = hov ? '#c49a4a' : '#f4ead0';
      ctx.beginPath(); ctx.roundRect(cx, cy, w, 64, 10); ctx.fill();
      ctx.strokeStyle = '#8a6a2a';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = hov ? '#0b101f' : '#241a08';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(n), cx + w / 2, cy + 33);
      UI.codeRects.push({ x: cx, y: cy, w, h: 64, n });
      cx += w + 24;
    }
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#7a6a42';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('A wrong day only sputters the lamp — the night forgives once.', px + 28, py + ph - 34);
  }
  // Close button.
  const cbx = px + pw - 44, cby = py + 14;
  UI.closeRect = { x: cbx, y: cby, w: 30, h: 30 };
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath(); ctx.roundRect(cbx, cby, 30, 30, 6); ctx.fill();
  ctx.fillStyle = '#0b101f';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('×', cbx + 15, cby + 16);
}

function renderEnding(ctx, t) {
  const e = G.ending;
  ctx.fillStyle = 'rgba(4,6,12,0.72)';
  ctx.fillRect(0, 0, W, H);
  const px = 290, py = 110, pw = W - 580, ph = 500;
  ctx.fillStyle = '#101828';
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 14); ctx.fill();
  ctx.strokeStyle = e.kind === 'lost' ? '#a33327' : '#c49a4a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = e.kind === 'lost' ? '#ff8a6a' : '#ffe9a8';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(e.title, W / 2, py + 28);
  ctx.fillStyle = '#ff9a4a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText(e.sub, W / 2, py + 84);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, e.why, px + 48, py + 126, pw - 96, 26, 'center');
  // The ledger.
  const stats = [
    ['Puzzles solved', G.puzzlesSolved + ' / 3'],
    ['Time used', G.lampLit ? (DAWN_MINUTES - G.minutesLeft) + ' min of ' + DAWN_MINUTES : 'ran out'],
    ['Items used', String(G.itemsUsed)],
    ['Dialogue branches found', G.branchesFound.size + ' / 6'],
    ['Wrong codes tried', String(G.wrongCodes)],
    ['Ending', e.kind === 'saved-kind' ? 'Lit with Tomas' : (e.kind === 'saved-alone' ? 'Lit alone' : 'Lost to the dawn')],
  ];
  let y = py + 236;
  ctx.textAlign = 'left';
  for (const [k, v] of stats) {
    ctx.fillStyle = '#9a8a62';
    ctx.font = '15px Georgia, serif';
    ctx.fillText(k, px + 48, y);
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(v, px + pw - 48, y);
    ctx.textAlign = 'left';
    y += 28;
  }
  // Play again.
  const bw = 240, bh = 52, bx = W / 2 - bw / 2, by = py + ph - 72;
  UI.playAgainRect = { x: bx, y: by, w: bw, h: bh };
  const hov = G.mouse.inside && G.mouse.x >= bx && G.mouse.x <= bx + bw && G.mouse.y >= by && G.mouse.y <= by + bh;
  ctx.fillStyle = hov ? '#c49a4a' : '#8a6a2a';
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 10); ctx.fill();
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#0b101f';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PLAY AGAIN  (R)', W / 2, by + bh / 2 + 1);
}

// Word-wrap helper: returns the height used.
function wrapText(ctx, text, x, y, maxW, lineH, align) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  const prevAlign = ctx.textAlign;
  if (align) ctx.textAlign = align;
  const drawX = align === 'center' ? W / 2 : x;
  lines.forEach((l, i) => ctx.fillText(l, drawX, y + i * lineH));
  ctx.textAlign = prevAlign;
  return lines.length * lineH + 8;
}
