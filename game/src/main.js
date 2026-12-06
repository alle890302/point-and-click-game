// main.js — THE LAST LIGHT: boot, the frame loop, and the debug hook.
//
// The loop is the only thing here that runs every frame: it advances the keeper's
// walk, then renders. A ?shot= query freezes the game into a screenshot state
// (see shots.js) and pins the animation clock, so renders are deterministic.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let lastT = performance.now();

// The animation clock: pinned in screenshot mode, live in play.
function animTime() {
  if (typeof window.__shotTime === 'number') return window.__shotTime;
  return performance.now() / 1000;
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (G.state === 'play' && !G.dialogue && !G.panel) updateKeeper(dt);
  render(ctx, animTime());
  requestAnimationFrame(frame);
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (W / r.width),
    y: (e.clientY - r.top) * (H / r.height),
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  handleMouseMove(p.x, p.y);
});
canvas.addEventListener('mouseleave', () => { G.mouse.inside = false; });
canvas.addEventListener('click', (e) => {
  const p = canvasPos(e);
  handleClick(p.x, p.y);
});
window.addEventListener('keydown', (e) => {
  if (['1', '2', '3', 'r', 'R', 'Escape'].includes(e.key)) handleKey(e.key);
});

// A read-only hook for play-testing: the state a test can assert on.
window.__LASTLIGHT__ = {
  state: () => G.state,
  flags: () => ({
    coatGiven: G.coatGiven,
    refusedCoat: G.refusedCoat,
    clothFromBag: G.clothFromBag,
    hasDryCloth: G.hasDryCloth,
    wickDry: G.wickDry,
    wickInstalled: G.wickInstalled,
    lensClear: G.lensClear,
    codeKnown: G.codeKnown,
    lampLit: G.lampLit,
    puzzlesSolved: G.puzzlesSolved,
    branches: [...G.branchesFound],
    inventory: [...G.inventory],
    minutesLeft: G.minutesLeft,
    ending: G.ending ? G.ending.kind : null,
  }),
  dialogue: () => (G.dialogue ? { speaker: G.dialogue.speaker, text: G.dialogue.text, choices: G.dialogue.choices.map((c) => c.label) } : null),
  panel: () => (G.panel ? G.panel.type : null),
};

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(shot);
} else {
  G.state = 'title';
}

requestAnimationFrame(frame);
