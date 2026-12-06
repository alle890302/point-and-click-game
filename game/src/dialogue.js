// dialogue.js — THE LAST LIGHT: what Tomas remembers, and what he says.
//
// The rule of this game: Tomas remembers what you gave him. Give him your coat
// and he hands you his dry cloth and the logbook's code later; leave him cold
// and he keeps both, and the puzzle chain changes. Every choice is a branch the
// ending ledger counts.

function openSailorDialogue() {
  const hasCoat = G.inventory.includes('coat');
  if (!G.coatGiven && !G.refusedCoat) {
    G.dialogue = {
      speaker: 'TOMAS, THE SAILOR',
      text: 'The Albatross went down on the rocks an hour ago. I swam for the light ' +
        'and found the door. My hands won\'t stop shaking, keeper. It\'s cold in here.',
      choices: [
        { label: 'Give him your wool coat', id: 'give-coat', run: giveCoat },
        { label: 'Ask him about the lamp', id: 'ask-lamp', run: askAboutLamp },
        { label: 'Leave him to the cold', id: 'leave-him', run: leaveHimCold },
      ],
    };
    return;
  }
  if (G.coatGiven) {
    G.dialogue = {
      speaker: 'TOMAS, THE SAILOR',
      text: 'You gave me your coat when the storm was at its worst. I won\'t forget it, ' +
        'keeper. The lamp needs a dry wick and a clear lens — and the code is the ' +
        'day the last ship went down.',
      choices: [
        { label: 'Ask him for the code', id: 'ask-code', run: askForCode },
        { label: 'Ask him about the wick', id: 'ask-wick', run: askAboutWick },
        { label: 'Say goodbye', id: 'bye', run: closeDialogue },
      ],
    };
    return;
  }
  // Refused him: the chain changes.
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'Still cold, keeper. You left me to freeze and I remember that too. ' +
      'My dry cloth stays in my sea-bag, and the code stays in my head.',
    choices: [
      { label: 'Ask where his dry cloth is', id: 'ask-cloth', run: askAboutCloth },
      { label: 'Offer him the coat now', id: 'give-coat-late', run: hasCoat ? giveCoatLate : null },
      { label: 'Walk away', id: 'bye', run: closeDialogue },
    ].filter((c) => c.run),
  };
}

function giveCoat() {
  noteBranch('give-coat');
  G.coatGiven = true;
  G.inventory = G.inventory.filter((i) => i !== 'coat');
  G.inventory.push('dry-cloth');
  G.hasDryCloth = true;
  G.itemsUsed++;
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'A warm coat. You\'re a decent soul, keeper. Take my dry cloth — the lens ' +
      'fogs in this weather, and the logbook says to wipe it with a dry cloth, ' +
      'never the rag. And the code is the 14th, the day the Albatross went down.',
    choices: [{ label: 'Thank him', id: 'thanks', run: closeDialogue }],
  };
  G.codeKnown = true;
  say('Tomas gives you his dry cloth. He will remember the coat.');
}

function giveCoatLate() {
  noteBranch('give-coat');
  G.coatGiven = true;
  G.refusedCoat = false;
  G.inventory = G.inventory.filter((i) => i !== 'coat');
  G.inventory.push('dry-cloth');
  G.hasDryCloth = true;
  G.itemsUsed++;
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'Changed your mind, then. A warm coat, late — still a warm coat. Take my ' +
      'dry cloth. The code is the 14th, the day the Albatross went down.',
    choices: [{ label: 'Thank him', id: 'thanks', run: closeDialogue }],
  };
  G.codeKnown = true;
  say('Tomas gives you his dry cloth. Better late than never.');
}

function askAboutLamp() {
  noteBranch('ask-lamp');
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'The logbook hangs by the lamp, keeper. It knows more than I do — the wick, ' +
      'the cloth, the code. But my hands are shaking, and that\'s the truth of it.',
    choices: [
      { label: 'Give him your wool coat', id: 'give-coat', run: giveCoat },
      { label: 'Leave him to the cold', id: 'leave-him', run: leaveHimCold },
    ],
  };
}

function leaveHimCold() {
  noteBranch('leave-him');
  G.refusedCoat = true;
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'Suit yourself, keeper. The cold keeps me honest. My cloth stays in my ' +
      'sea-bag by the stove, and the code stays where I left it — in my head.',
    choices: [{ label: 'Walk away', id: 'bye', run: closeDialogue }],
  };
  say('Tomas pulls his blanket tighter. He will remember this.');
}

function askForCode() {
  noteBranch('ask-code');
  G.codeKnown = true;
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'The 14th. The day the Albatross went down — the logbook says the same, ' +
      'in the keeper\'s own hand. Fourteen. Don\'t forget it when the lamp asks.',
    choices: [{ label: 'Thank him', id: 'thanks', run: closeDialogue }],
  };
}

function askAboutWick() {
  noteBranch('ask-wick');
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'A wet wick? Dry it slow on the stove — never in the flame, the logbook ' +
      'says so, and the logbook is never wrong about fire. Then set it in the lamp.',
    choices: [{ label: 'Thank him', id: 'thanks', run: closeDialogue }],
  };
}

function askAboutCloth() {
  noteBranch('ask-cloth');
  G.clothFromBag = true;
  spendTime(ACTION_COST);
  G.dialogue = {
    speaker: 'TOMAS, THE SAILOR',
    text: 'You want my dry cloth? It\'s in my sea-bag, leaning on the stove. Take it — ' +
      'I won\'t stop you. But I won\'t hand it to you either. That\'s the difference ' +
      'a coat makes.',
    choices: [{ label: 'Walk away', id: 'bye', run: closeDialogue }],
  };
  say('The sea-bag by the stove — take the cloth from it.');
}

function closeDialogue() {
  G.dialogue = null;
}

// The logbook, read at the lamp: every puzzle is a line in it.
function openLogbook() {
  G.logbookReads++;
  G.codeKnown = true;
  spendTime(ACTION_COST);
  const secondRead = G.logbookReads > 1
    ? ' Second reading: the ink under "14th" is newer than the rest — someone changed the code once, long ago.'
    : '';
  G.panel = {
    type: 'logbook',
    title: 'THE KEEPER\'S LOGBOOK',
    lines: [
      '“Wick wet — dry it slow on the stove, never in the flame.”',
      '“Lens fogged — wipe it with a dry cloth, never the rag, it smears.”',
      '“The lamp code is the day the last ship went down — the 14th.”',
      'Margin note: “The gulls left before the storm. The sea knows first.”' + secondRead,
    ],
  };
  say('The logbook knows every answer. The code is the 14th.');
}
