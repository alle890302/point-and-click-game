// cursor.js — THE LAST LIGHT: a cursor that says what answers back.
//
// The game hides the system cursor over the canvas and draws its own: a brass
// ring with the verb — LOOK, TALK, TAKE, USE, LIGHT — and the object in hand.
// What the cursor says is what the click will do.

function drawCursor(ctx) {
  if (!G.mouse.inside || G.state !== 'play') return;
  const x = G.mouse.x, y = G.mouse.y;
  let verb = null;
  if (G.dialogue || G.panel) {
    verb = null; // panels use the plain pointer
  } else {
    const slot = inventorySlotAt(x, y);
    if (slot) verb = G.selectedItem === slot.id ? 'PUT AWAY' : 'TAKE';
    else {
      const h = hotspotAt(x, y);
      verb = hotspotVerb(h);
    }
  }
  ctx.save();
  // Brass ring, with a dark halo so it reads on the bright lens too.
  ctx.strokeStyle = 'rgba(0,0,0,0.65)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffd26e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd26e';
  ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  // The object in hand, riding beside the cursor.
  if (G.selectedItem) {
    drawItemIcon(ctx, G.selectedItem, x + 24, y - 6, 0.55, 0);
  }
  // The verb, in a small brass plate.
  if (verb) {
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(verb).width + 18;
    ctx.fillStyle = 'rgba(8,10,18,0.92)';
    ctx.beginPath(); ctx.roundRect(x + 16, y + 12, w, 24, 5); ctx.fill();
    ctx.strokeStyle = '#ffd26e';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(verb, x + 25, y + 25);
  }
  ctx.restore();
}
