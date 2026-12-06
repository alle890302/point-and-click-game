// npc.js — THE LAST LIGHT: the two characters, drawn by silhouette.
//
// Mara Venn, the keeper — tall, oilskin coat, brass lantern at her hip, hair
// tied back. Tomas Rook, the stranded sailor — seated, wrapped in a blanket,
// a red scarf at his throat so you know him at a glance. One silhouette each,
// drawn once, used everywhere.

// Mara, the keeper. x, y is her feet; she faces dir (-1 left, 1 right).
function drawKeeper(ctx, x, y, dir, walking, t) {
  const bob = walking ? Math.sin(t * 14) * 3 : Math.sin(t * 2) * 1;
  const legSwing = walking ? Math.sin(t * 14) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(dir, 1);
  // Long oilskin coat — the silhouette is a bell with a collar.
  ctx.fillStyle = '#2e3a2f';
  ctx.beginPath();
  ctx.moveTo(-16, -96);
  ctx.quadraticCurveTo(-20, -58, -24, -6);
  ctx.lineTo(-10, 0); ctx.lineTo(-6, -14); ctx.lineTo(6, -14); ctx.lineTo(10, 0); ctx.lineTo(24, -6);
  ctx.quadraticCurveTo(20, -58, 16, -96);
  ctx.closePath(); ctx.fill();
  // Brass buttons down the coat.
  ctx.fillStyle = '#c49a4a';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, -84 + i * 16, 2.5, 0, Math.PI * 2); ctx.fill(); }
  // Legs and boots.
  ctx.strokeStyle = '#1c241d';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(-8 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -14); ctx.lineTo(8 - legSwing, 0); ctx.stroke();
  // Head, hair tied back.
  ctx.fillStyle = '#d9b48f';
  ctx.beginPath(); ctx.arc(0, -108, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath(); ctx.arc(-1, -112, 11, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-10, -114); ctx.quadraticCurveTo(-20, -100, -14, -92); ctx.lineTo(-8, -102); ctx.closePath(); ctx.fill();
  // Her brass lantern, swinging at her hip.
  const swing = walking ? Math.sin(t * 14) * 0.3 : Math.sin(t * 2) * 0.08;
  ctx.save();
  ctx.translate(-22, -58); ctx.rotate(swing);
  ctx.strokeStyle = '#c49a4a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,200,90,0.9)';
  ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // A shadow to ground her.
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
}

// Tomas, the sailor — seated on a crate by the stove, blanket over his shoulders,
// red scarf at his throat. He never stands; his memory is in his words.
function drawSailor(ctx, t) {
  const x = 1065, y = 455;
  const shiver = G.coatGiven ? 0 : Math.sin(t * 6) * 1.5;
  // Crate.
  ctx.fillStyle = '#4a3419';
  ctx.fillRect(x - 44, y - 34, 88, 34);
  ctx.strokeStyle = '#2e2010';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 44, y - 34, 88, 34);
  ctx.beginPath(); ctx.moveTo(x - 44, y - 34); ctx.lineTo(x + 44, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 44, y - 34); ctx.lineTo(x - 44, y); ctx.stroke();
  ctx.save();
  ctx.translate(x, y - 34 + shiver);
  // Blanket over the shoulders — a heavy grey wrap.
  ctx.fillStyle = '#5a5a62';
  ctx.beginPath();
  ctx.moveTo(-30, -58);
  ctx.quadraticCurveTo(-34, -20, -30, 0);
  ctx.lineTo(30, 0);
  ctx.quadraticCurveTo(34, -20, 30, -58);
  ctx.quadraticCurveTo(0, -70, -30, -58);
  ctx.closePath(); ctx.fill();
  // The red scarf — his one colour, his silhouette.
  ctx.fillStyle = '#a33327';
  ctx.beginPath(); ctx.arc(0, -62, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-16, -62, 10, 34);
  ctx.fillRect(6, -62, 10, 30);
  // Head, weathered, looking at the lamp.
  ctx.fillStyle = '#c99a76';
  ctx.beginPath(); ctx.arc(0, -82, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.arc(0, -88, 12, Math.PI, Math.PI * 2); ctx.fill();
  // A beard, salt-grey.
  ctx.fillStyle = '#8a8078';
  ctx.beginPath(); ctx.arc(2, -74, 7, 0, Math.PI); ctx.fill();
  // Knees drawn up under the blanket.
  ctx.fillStyle = '#4a4a52';
  ctx.beginPath(); ctx.arc(-14, -6, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(14, -6, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // His shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, 52, 7, 0, 0, Math.PI * 2); ctx.fill();
  // A small "!" when he has something new to say.
  if (!G.coatGiven && !G.refusedCoat) {
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', x + 34, y - 108 + Math.sin(t * 3) * 3);
  }
}
