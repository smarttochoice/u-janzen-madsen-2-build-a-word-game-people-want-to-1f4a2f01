// Vowel Heist — the vowels were stolen; put them back.
// One rule: fill each blank with the right vowel, left to right, before the clock runs out.
// 10 words, 3 lives, streaks multiply the score. Fully offline, no assets, no network.
import { WORDS, VOWELS, skeleton, vowelSlots } from './words.js';
import { stageShot } from './shots.js';

export const ROUNDS = 10;
export const WORD_SECONDS = 20;
export const WRONG_PENALTY_SECONDS = 2;
export const HINT_COST = 25;
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;
export const STREAK_BONUS = 10;
export const BEST_KEY = 'vowel-heist.best';

const $ = (id) => document.getElementById(id);
const screens = { title: $('screen-title'), play: $('screen-play'), over: $('screen-over') };
const statusEl = $('status');

const game = {
  round: 0,
  score: 0,
  lives: 3,
  streak: 0,
  bestStreak: 0,
  solved: 0,
  word: '',
  slots: [],        // vowel indexes, in order
  filled: [],       // filled vowel per slot, '' when empty
  nextSlot: 0,      // which blank gets the next vowel
  timeLeft: WORD_SECONDS,
  timerId: null,
  locked: false,    // input locked during the between-words pause
  deck: [],
  shotMode: false,
};

function show(name) {
  for (const [key, el] of Object.entries(screens)) el.classList.toggle('hidden', key !== name);
}
function announce(msg) { statusEl.textContent = msg; }

/** Tiny WebAudio blips — no audio files, no network. Silently off when unavailable. */
let audioCtx = null;
function blip(freq, ms = 90, type = 'sine', gain = 0.05) {
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + ms / 1000);
  } catch { /* sound is decoration; the game plays fine without it */ }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Difficulty ramp: short words early, long words late. */
function buildDeck() {
  const byLen = (min, max) => WORDS.filter(([w]) => w.length >= min && w.length <= max);
  const early = shuffle(byLen(5, 6)).slice(0, 3);
  const mid = shuffle(byLen(6, 7)).slice(0, 4);
  const late = shuffle(byLen(7, 10)).slice(0, 3);
  return [...early, ...mid, ...late];
}

export function startGame() {
  game.deck = buildDeck();
  game.round = 0;
  game.score = 0;
  game.lives = 3;
  game.streak = 0;
  game.bestStreak = 0;
  game.solved = 0;
  show('play');
  nextWord();
}

function nextWord() {
  game.round += 1;
  if (game.round > ROUNDS || game.lives <= 0) return endGame();
  const [word, category] = game.deck[game.round - 1];
  game.word = word;
  game.slots = vowelSlots(word);
  game.filled = game.slots.map(() => '');
  game.nextSlot = 0;
  game.timeLeft = WORD_SECONDS;
  game.locked = false;
  $('word-category').textContent = category;
  $('word-length').textContent = `${word.length} letters · ${game.slots.length} vowels stolen`;
  setFeedback('', 'info');
  renderWord();
  renderHud();
  renderTimer();
  startTimer();
  announce(`Round ${game.round} of ${ROUNDS}. ${category}, ${word.length} letters. ${skeleton(word)}`);
}

function renderWord() {
  const row = $('word-row');
  row.innerHTML = '';
  [...game.word].forEach((ch, i) => {
    const tile = document.createElement('div');
    const slotIndex = game.slots.indexOf(i);
    if (slotIndex === -1) {
      tile.className = 'tile';
      tile.textContent = ch;
    } else if (game.filled[slotIndex]) {
      tile.className = 'tile filled';
      tile.textContent = game.filled[slotIndex];
    } else {
      tile.className = 'tile blank' + (slotIndex === game.nextSlot ? ' next' : '');
      tile.textContent = '_';
      tile.setAttribute('aria-label', 'missing vowel');
    }
    row.appendChild(tile);
  });
}

function renderHud() {
  $('hud-score').textContent = game.score;
  $('hud-round').textContent = `${Math.min(game.round, ROUNDS)} / ${ROUNDS}`;
  $('hud-streak').textContent = `×${game.streak}`;
  $('hud-lives').textContent = '♥'.repeat(Math.max(0, game.lives)) + '♡'.repeat(Math.max(0, 3 - game.lives));
  $('btn-hint').disabled = game.locked || game.nextSlot >= game.slots.length;
}

function renderTimer() {
  const bar = $('timer-bar');
  const pct = Math.max(0, (game.timeLeft / WORD_SECONDS) * 100);
  bar.style.width = `${pct}%`;
  bar.classList.toggle('low', game.timeLeft <= 5);
  $('timer-text').textContent = `${Math.ceil(game.timeLeft)}s`;
}

function setFeedback(msg, kind) {
  const el = $('feedback');
  el.textContent = msg;
  el.className = kind;
}

function startTimer() {
  stopTimer();
  if (game.shotMode) return; // screenshots freeze the clock
  game.timerId = window.setInterval(() => {
    game.timeLeft = Math.max(0, game.timeLeft - 0.1);
    renderTimer();
    if (game.timeLeft <= 0) onTimeout();
  }, 100);
}
function stopTimer() {
  if (game.timerId !== null) { window.clearInterval(game.timerId); game.timerId = null; }
}

/** A vowel button (or key) was pressed: try it in the next empty blank. */
export function tryVowel(vowel) {
  if (game.locked || game.nextSlot >= game.slots.length) return;
  const slotIndex = game.nextSlot;
  const correct = game.word[game.slots[slotIndex]];
  if (vowel === correct) {
    game.filled[slotIndex] = vowel;
    game.nextSlot += 1;
    blip(660 + slotIndex * 60, 70);
    renderWord();
    renderHud();
    if (game.nextSlot >= game.slots.length) onWordSolved();
  } else {
    game.timeLeft = Math.max(0, game.timeLeft - WRONG_PENALTY_SECONDS);
    game.streak = 0;
    blip(160, 140, 'sawtooth', 0.04);
    const tiles = $('word-row').children;
    const tile = tiles[game.slots[slotIndex]];
    if (tile) { tile.classList.add('wrong'); window.setTimeout(() => tile.classList.remove('wrong'), 320); }
    setFeedback(`Not ${vowel} — −${WRONG_PENALTY_SECONDS}s, streak lost. Listen to the word in your head.`, 'bad');
    renderTimer();
    renderHud();
    if (game.timeLeft <= 0) onTimeout();
  }
}

export function undoVowel() {
  if (game.locked || game.nextSlot === 0) return;
  game.nextSlot -= 1;
  game.filled[game.nextSlot] = '';
  renderWord();
  renderHud();
}

export function useHint() {
  if (game.locked || game.nextSlot >= game.slots.length) return;
  if (game.score < HINT_COST) { setFeedback(`Hint costs ${HINT_COST} pts — you have ${game.score}.`, 'bad'); return; }
  game.score -= HINT_COST;
  const slotIndex = game.nextSlot;
  game.filled[slotIndex] = game.word[game.slots[slotIndex]];
  game.nextSlot += 1;
  blip(880, 90);
  setFeedback(`Hint: that blank is ${game.filled[slotIndex]}. (−${HINT_COST} pts)`, 'info');
  renderWord();
  renderHud();
  if (game.nextSlot >= game.slots.length) onWordSolved();
}

function onWordSolved() {
  stopTimer();
  game.locked = true;
  game.solved += 1;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const timeBonus = Math.round(game.timeLeft) * TIME_BONUS_PER_SECOND;
  const streakBonus = (game.streak - 1) * STREAK_BONUS;
  const gained = BASE_POINTS + timeBonus + streakBonus;
  game.score += gained;
  [...$('word-row').children].forEach((t) => t.classList.add('done'));
  blip(523, 90); window.setTimeout(() => blip(784, 120), 90);
  setFeedback(`✓ ${game.word} — +${gained} pts (${BASE_POINTS} + ${timeBonus} time + ${streakBonus} streak)`, 'good');
  announce(`Solved ${game.word}. Plus ${gained} points.`);
  renderHud();
  window.setTimeout(nextWord, 1100);
}

function onTimeout() {
  stopTimer();
  game.locked = true;
  game.lives -= 1;
  game.streak = 0;
  blip(120, 250, 'sawtooth', 0.05);
  setFeedback(`⏱ Time! The word was ${game.word}. ${game.lives > 0 ? 'Next word…' : ''}`, 'bad');
  announce(`Time up. The word was ${game.word}. ${game.lives} lives left.`);
  renderHud();
  window.setTimeout(nextWord, 1600);
}

function verdict(score, solved) {
  if (solved === ROUNDS) return 'A perfect heist — every vowel home safe. 🏆';
  if (solved >= 8) return 'Master thief. The dictionary barely noticed you.';
  if (solved >= 6) return 'Solid crew work. A few vowels got away.';
  if (solved >= 4) return 'The vowels put up a fight. Run it back.';
  return 'The vowels escaped this time. Your ears will be sharper next run.';
}

function endGame() {
  stopTimer();
  const best = Math.max(game.score, Number(localStorage.getItem(BEST_KEY) || 0));
  localStorage.setItem(BEST_KEY, String(best));
  $('over-title').textContent = game.solved === ROUNDS ? 'Perfect heist!' : 'Case closed!';
  $('over-sub').textContent = game.lives <= 0
    ? 'Out of lives — the vowel gang slipped away.'
    : 'You returned the vowels to their rightful words.';
  $('over-score').textContent = game.score;
  $('over-solved').textContent = `${game.solved} / ${ROUNDS}`;
  $('over-streak').textContent = `×${game.bestStreak}`;
  $('over-best').textContent = best;
  $('over-verdict').textContent = verdict(game.score, game.solved);
  show('over');
  announce(`Game over. Score ${game.score}, ${game.solved} of ${ROUNDS} words solved.`);
}

// ---- wiring ----
$('btn-start').addEventListener('click', () => { blip(523, 80); startGame(); });
$('btn-again').addEventListener('click', () => { blip(523, 80); startGame(); });
$('btn-quit').addEventListener('click', () => { stopTimer(); show('title'); $('best-title').textContent = localStorage.getItem(BEST_KEY) || '0'; });
$('btn-hint').addEventListener('click', useHint);
$('btn-undo').addEventListener('click', undoVowel);
document.querySelectorAll('.vowel').forEach((btn) => {
  btn.addEventListener('click', () => tryVowel(btn.dataset.vowel));
});
window.addEventListener('keydown', (e) => {
  if (screens.play.classList.contains('hidden')) {
    if (e.key === 'Enter' && !screens.title.classList.contains('hidden')) startGame();
    if (e.key === 'Enter' && !screens.over.classList.contains('hidden')) startGame();
    return;
  }
  const key = e.key.toUpperCase();
  if (VOWELS.has(key) && key.length === 1) tryVowel(key);
  else if (e.key === 'Backspace') { e.preventDefault(); undoVowel(); }
  else if (key === 'H') useHint();
});

// ---- boot ----
$('best-title').textContent = localStorage.getItem(BEST_KEY) || '0';
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  game.shotMode = true;
  stageShot(shot, game, { show, renderWord, renderHud, renderTimer, setFeedback });
  window.__shotReady = true;
} else {
  show('title');
  window.__shotReady = true;
}
