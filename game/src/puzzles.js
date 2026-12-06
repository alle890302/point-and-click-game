// puzzles.js — THE LAST LIGHT: the three puzzles, each solved from the story.
//
// 1. The wick is wet — dry it slow on the stove (the logbook's first line).
// 2. The lens is fogged — wipe it with a dry cloth, never the rag (line two).
// 3. The lamp asks its code — the day the last ship went down (line three).
// Nothing is solved by combining everything with everything.

// One click on a hotspot: Mara walks there, then the answer happens at once.
function useHotspot(h) {
  const item = G.selectedItem;
  if (h.id === 'lamp') return useLamp(item);
  if (h.id === 'stove') return useStove(item);
  if (h.id === 'sailor') return useSailor(item);
}

function useLamp(item) {
  // Using an object on the lamp.
  if (item === 'dry-wick' && !G.wickInstalled) {
    dropItem('dry-wick');
    G.wickInstalled = true;
    G.itemsUsed++;
    spendTime(ACTION_COST);
    say('The wick is set in the lamp. Now the lens — it is still fogged.');
    return;
  }
  if (item === 'dry-wick' && G.wickInstalled) {
    say('The wick is already in the lamp.');
    return;
  }
  if (item === 'dry-cloth' && !G.lensClear) {
    dropItem('dry-cloth');
    G.lensClear = true;
    G.itemsUsed++;
    spendTime(ACTION_COST);
    solvePuzzle('The lens clears. The logbook was right: a dry cloth, never the rag.');
    return;
  }
  if (item === 'dry-cloth' && G.lensClear) {
    say('The lens is already clear.');
    return;
  }
  if (item === 'wet-wick') {
    say('The wick is soaked. Dry it on the stove first — the logbook says slow heat.');
    return;
  }
  if (item === 'coat') {
    say('The coat belongs on a cold sailor, not on the lamp.');
    return;
  }
  // No object: look, or light.
  if (G.wickInstalled && G.lensClear && !G.lampLit) {
    G.panel = { type: 'code', title: 'THE LAMP ASKS ITS CODE' };
    say('The lamp is ready. It asks for its code — the day the last ship went down.');
    return;
  }
  if (G.lampLit) {
    say('The lamp burns bright. The beam is already sweeping the storm.');
    return;
  }
  openLogbook();
}

function useStove(item) {
  if (item === 'wet-wick' && !G.wickDry) {
    dropItem('wet-wick');
    takeItem('dry-wick');
    G.wickDry = true;
    G.itemsUsed++;
    spendTime(ACTION_COST);
    solvePuzzle('The wick dries slow by the stove. The logbook was right: never in the flame.');
    return;
  }
  if (item) {
    say('The stove is for drying the wick — nothing else needs its heat.');
    return;
  }
  // No object: the sea-bag, when Tomas pointed you at it.
  if (G.clothFromBag && !G.hasDryCloth) {
    takeItem('dry-cloth');
    G.hasDryCloth = true;
    G.itemsUsed++;
    spendTime(ACTION_COST);
    say('You take the dry cloth from Tomas\'s sea-bag. He watches, and says nothing.');
    return;
  }
  say('The stove burns low and steady. Slow heat — that is what the logbook says.');
}

function useSailor(item) {
  if (item === 'coat' && !G.coatGiven) {
    giveCoat();
    return;
  }
  if (item) {
    say('Tomas has no use for that. He needs warmth, and answers.');
    return;
  }
  openSailorDialogue();
}

// The code dial: three days, one of them the day the Albatross went down.
function enterCode(n) {
  if (n === LAMP_CODE) {
    G.lampLit = true;
    G.panel = null;
    spendTime(ACTION_COST);
    solvePuzzle('The code holds — 14. The lamp flares, and the beam finds the storm.');
    endGame(G.coatGiven ? 'saved-kind' : 'saved-alone');
  } else {
    G.wrongCodes++;
    say('The lamp sputters. ' + n + ' is not the day the last ship went down.');
  }
}
