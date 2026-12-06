// game.js — THE LAST LIGHT: game state, constants, and the rules of the lamp room.
//
// The game: one storm night in the Greymere lighthouse lamp room. The lamp must
// be lit before dawn (06:00) or the ship on the rocks is lost. Three puzzles,
// each answered by a line in the keeper's logbook — never by combining everything
// with everything. One NPC, the stranded sailor Tomas, who remembers what you
// gave him. Three endings: lit with his help, lit alone, or lost to the dawn.

const W = 1280;
const H = 720;

// The clock: the game opens at 04:47, dawn breaks at 06:00 — 73 minutes.
const DAWN_MINUTES = 73;
const ACTION_COST = 4; // minutes each meaningful action costs

// The lamp code, and the logbook line that gives it away.
const LAMP_CODE = 14;
const CODE_CHOICES = [12, 14, 17];

// Every dialogue branch the game counts (6 in all).
const BRANCHES = [
  'give-coat',    // you gave Tomas your coat
  'ask-lamp',     // you asked him about the lamp
  'leave-him',    // you left him cold
  'ask-code',     // he told you the code
  'ask-wick',     // he told you how to dry the wick
  'ask-cloth',    // he pointed you at the sea-bag
];

const G = {
  state: 'title', // 'title' | 'play' | 'ending'
  minutesLeft: DAWN_MINUTES,
  actionsTaken: 0,
  itemsUsed: 0,
  puzzlesSolved: 0,
  branchesFound: new Set(),
  message: '',
  messageUntil: 0,

  // The puzzle chain, in story order.
  coatGiven: false,
  refusedCoat: false,
  clothFromBag: false, // Tomas pointed you at the sea-bag by the stove
  hasDryCloth: false,
  wickDry: false,
  wickInstalled: false,
  lensClear: false,
  codeKnown: false,
  lampLit: false,
  logbookReads: 0,
  wrongCodes: 0,

  inventory: ['wet-wick', 'coat'], // the game opens with two objects
  selectedItem: null,

  dialogue: null, // { speaker, text, choices: [{ label, run }] }
  panel: null,    // { type: 'logbook' } | { type: 'code' }

  keeper: { x: 640, y: 455, tx: 640, ty: 455, dir: 1, walking: false, pending: null },
  mouse: { x: 640, y: 360, inside: false },
  hover: null, // hotspot id under the mouse

  ending: null, // { kind, title, sub, why }
  startedAt: 0,
  elapsedMs: 0,
};

function newGame() {
  G.state = 'play';
  G.minutesLeft = DAWN_MINUTES;
  G.actionsTaken = 0;
  G.itemsUsed = 0;
  G.puzzlesSolved = 0;
  G.branchesFound = new Set();
  G.message = 'The storm is at its worst. Light the lamp before dawn.';
  G.coatGiven = false;
  G.refusedCoat = false;
  G.clothFromBag = false;
  G.hasDryCloth = false;
  G.wickDry = false;
  G.wickInstalled = false;
  G.lensClear = false;
  G.codeKnown = false;
  G.lampLit = false;
  G.logbookReads = 0;
  G.wrongCodes = 0;
  G.inventory = ['wet-wick', 'coat'];
  G.selectedItem = null;
  G.dialogue = null;
  G.panel = null;
  G.keeper = { x: 640, y: 455, tx: 640, ty: 455, dir: 1, walking: false, pending: null };
  G.ending = null;
  G.startedAt = performance.now();
  G.elapsedMs = 0;
}

function clockText() {
  const h = Math.floor(G.minutesLeft / 60);
  const m = G.minutesLeft % 60;
  return 'DAWN IN ' + h + 'h ' + String(m).padStart(2, '0') + 'm';
}

function spendTime(minutes, why) {
  G.minutesLeft -= minutes;
  G.actionsTaken++;
  if (G.minutesLeft <= 0 && !G.lampLit) {
    G.minutesLeft = 0;
    endGame('lost');
  }
}

function say(text) {
  G.message = text;
  G.messageUntil = performance.now() + 5200;
}

function noteBranch(id) {
  G.branchesFound.add(id);
}

function solvePuzzle(label) {
  G.puzzlesSolved++;
  say(label);
}

// The ending ledger: title, what happened, and the WHY report.
function endGame(kind) {
  G.state = 'ending';
  G.dialogue = null;
  G.panel = null;
  G.elapsedMs = performance.now() - G.startedAt;
  if (kind === 'saved-kind') {
    G.ending = {
      kind,
      title: 'THE LIGHT IS LIT',
      sub: 'THE SHIP IS SAVED — AND TOMAS REMEMBERS',
      why: 'You gave Tomas your coat, so he gave you his dry cloth and the code. ' +
        'The lamp caught on the first try, and the ship saw Greymere in time.',
    };
  } else if (kind === 'saved-alone') {
    G.ending = {
      kind,
      title: 'THE LIGHT IS LIT',
      sub: 'THE SHIP IS SAVED — LIT ALONE',
      why: 'You left Tomas to the cold, so he kept his cloth and his counsel. ' +
        'You found the sea-bag and read the logbook yourself — the light still caught.',
    };
  } else {
    G.ending = {
      kind,
      title: 'THE LIGHT WENT OUT',
      sub: 'THE SHIP IS LOST',
      why: 'Dawn broke with the lamp still dark. The ship on the rocks never saw ' +
        'Greymere. The logbook knew every answer — the wick, the cloth, the 14th — ' +
        'but the night ran out first.',
    };
  }
}
