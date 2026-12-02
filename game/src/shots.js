// Deterministic screenshot scenes for ?shot=start|play|end.
// Each stages the real game UI from a fixed state (no timer runs, no randomness),
// so the frame is what a real play session looks like at that moment.
import { vowelSlots } from './words.js';

export function stageShot(shot, game, ui) {
  const { show, renderWord, renderHud, renderTimer, setFeedback } = ui;
  if (shot === 'start') {
    document.getElementById('best-title').textContent = '1240';
    show('title');
    return;
  }
  if (shot === 'play') {
    // Mid-game: round 4, COMPUTER with O and U already recovered, one blank left.
    game.deck = [['COMPUTER', 'Science']];
    game.round = 4;
    game.score = 420;
    game.lives = 3;
    game.streak = 3;
    game.bestStreak = 3;
    game.solved = 3;
    game.word = 'COMPUTER';
    game.slots = vowelSlots('COMPUTER'); // [1, 4, 6]
    game.filled = ['O', 'U', ''];
    game.nextSlot = 2;
    game.timeLeft = 12;
    game.locked = false;
    document.getElementById('word-category').textContent = 'Science';
    document.getElementById('word-length').textContent = '8 letters · 3 vowels stolen';
    setFeedback('Nice — O and U are back. One vowel left…', 'good');
    show('play');
    renderWord();
    renderHud();
    renderTimer();
    return;
  }
  if (shot === 'end') {
    document.getElementById('over-title').textContent = 'Perfect heist!';
    document.getElementById('over-sub').textContent = 'You returned the vowels to their rightful words.';
    document.getElementById('over-score').textContent = '1840';
    document.getElementById('over-solved').textContent = '10 / 10';
    document.getElementById('over-streak').textContent = '×7';
    document.getElementById('over-best').textContent = '1840';
    document.getElementById('over-verdict').textContent = 'A perfect heist — every vowel home safe. 🏆';
    show('over');
    return;
  }
  show('title');
}
