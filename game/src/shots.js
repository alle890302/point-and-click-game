// shots.js — THE LAST LIGHT: the four screenshot states.
//
// ?shot=cover | dialogue | puzzle | ending — each one sets the game to a real,
// reachable state and freezes the animation clock, so a screenshot is the same
// render every time. These are the game's own states, not composites.

function applyShot(shot) {
  // A fixed animation time: rain, fire and the lamp are steady in every shot.
  window.__shotTime = 1.7;
  newGame();
  G.startedAt = performance.now() - 4 * 60 * 1000; // a played-for-a-while clock
  if (shot === 'cover') {
    // The game at its richest: coat given, wick dried, Tomas remembering,
    // the code known, two objects in the strip, the lamp waiting.
    G.coatGiven = true;
    G.hasDryCloth = true;
    G.wickDry = true;
    G.codeKnown = true;
    G.puzzlesSolved = 1;
    G.itemsUsed = 2;
    G.minutesLeft = 61;
    noteBranch('give-coat');
    noteBranch('ask-code');
    G.inventory = ['dry-wick', 'dry-cloth'];
    G.keeper.x = 930; G.keeper.y = 445; G.keeper.tx = 930; G.keeper.ty = 445;
    G.keeper.dir = 1;
    G.mouse.x = 640; G.mouse.y = 185; G.mouse.inside = true;
    G.hover = 'lamp';
    G.message = 'The wick is dry. The lens is fogged. Tomas remembers the coat.';
    G.dialogue = {
      speaker: 'TOMAS, THE SAILOR',
      text: 'You gave me your coat when the storm was at its worst. I won\'t forget it, ' +
        'keeper — the code is the 14th, the day the Albatross went down.',
      choices: [
        { label: 'Then light it with me', id: 'light', run: closeDialogue },
        { label: 'Say goodbye', id: 'bye', run: closeDialogue },
      ],
    };
  } else if (shot === 'dialogue') {
    // The memory moment: Tomas, warm in your coat, telling you the code.
    G.coatGiven = true;
    G.hasDryCloth = true;
    G.codeKnown = true;
    G.minutesLeft = 65;
    G.itemsUsed = 1;
    noteBranch('give-coat');
    G.inventory = ['wet-wick', 'dry-cloth'];
    G.keeper.x = 930; G.keeper.y = 445; G.keeper.tx = 930; G.keeper.ty = 445;
    G.keeper.dir = 1;
    G.mouse.x = 280; G.mouse.y = 597; G.mouse.inside = true;
    G.message = 'Tomas remembers the coat. Ask him — he knows the code.';
    G.dialogue = {
      speaker: 'TOMAS, THE SAILOR',
      text: 'You gave me your coat when the storm was at its worst. I won\'t forget it, ' +
        'keeper. The lamp needs a dry wick and a clear lens — and the code is the ' +
        'day the last ship went down.',
      choices: [
        { label: 'Ask him for the code', id: 'ask-code', run: closeDialogue },
        { label: 'Ask him about the wick', id: 'ask-wick', run: closeDialogue },
        { label: 'Say goodbye', id: 'bye', run: closeDialogue },
      ],
    };
  } else if (shot === 'puzzle') {
    // The lens-clearing moment, frozen mid-use: the dry cloth in hand, the
    // cursor saying USE on the lamp, the fog gone, the logbook's line on screen.
    G.coatGiven = true;
    G.hasDryCloth = true;
    G.wickDry = true;
    G.wickInstalled = true;
    G.lensClear = true;
    G.codeKnown = true;
    G.puzzlesSolved = 2;
    G.itemsUsed = 3;
    G.minutesLeft = 57;
    noteBranch('give-coat');
    noteBranch('ask-wick');
    G.inventory = ['dry-cloth'];
    G.selectedItem = 'dry-cloth';
    G.keeper.x = 540; G.keeper.y = 430; G.keeper.tx = 540; G.keeper.ty = 430;
    G.mouse.x = 640; G.mouse.y = 185; G.mouse.inside = true;
    G.hover = 'lamp';
    G.message = '“Lens fogged — wipe it with a dry cloth, never the rag.” — the logbook';
    G.panel = null;
    G.dialogue = null;
  } else if (shot === 'ending') {
    // The ledger: the light is lit, the ship is saved, Tomas remembers.
    G.coatGiven = true;
    G.hasDryCloth = false;
    G.wickDry = true;
    G.wickInstalled = true;
    G.lensClear = true;
    G.codeKnown = true;
    G.lampLit = true;
    G.puzzlesSolved = 3;
    G.itemsUsed = 4;
    G.minutesLeft = 41;
    noteBranch('give-coat');
    noteBranch('ask-code');
    noteBranch('ask-wick');
    G.inventory = [];
    G.keeper.x = 540; G.keeper.y = 430; G.keeper.tx = 540; G.keeper.ty = 430;
    G.mouse.x = 640; G.mouse.y = 360; G.mouse.inside = false;
    G.message = '';
    endGame('saved-kind');
  }
}
