# KARTU GATE — u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

## Rank key
Judge win rate (head-to-head, Bradley-Terry fit) — fun + originality of the wordplay.
No numeric score floor; gate is a self-judge pass against the brief + zero-error play-test.

## Gate (must ALL pass before submit can be GO)
1. Playable offline in desktop Chrome: static files under `game/`, no network request, starts fast.
2. Clear rules + readable feedback visible in-game (how-to panel, screenshots carry rules).
3. Fresh wordplay twist (not a Wordle/Scrabble/anagram reskin).
4. Complete end-to-end: title → play → game over → restart, no errors.
5. Play-test with 0 console errors; dossier valid (main.ts run exits 0).
6. House checks that apply: repo created after 2026-12-02T19:40:12Z, public, LICENSE (MIT),
   README with 3 live make.fun badges, GitHub About (homepage + topics incl. makefun),
   3–4 real screenshots (≤256 KiB each, long side ≤1280, short side ≥480).

## Tempat berbayar
10 places, $100 USDC total (1st $30, 2nd $22, 3rd $15, 4th $11, 5th $7, 6th $5, 7th $4, 8th $3, 9th $2, 10th $1).

## Teknik
D — judge-format iteration (metric-first-win §3): ≥5 DIFFERENT game concepts generated,
self-judged against the brief, pick 1. (No published numeric floor exists for this bounty,
so no leaderboard-derived gate number can be honestly stated.)

## Fee
$0 (entry_fee null, verified via quota API). No capital decision needed — 99.99% rule:
no fee to pay, nothing to risk.

## Self-judge — 5 concepts (fun / originality / clarity / screenshot-readability, each /10)

| # | Concept | Fun | Orig | Clarity | Shots | Total |
|---|---------|-----|------|---------|-------|-------|
| 1 | Anagram Alchemy — brew words from 7 letters, potion combos | 7 | 5 | 8 | 7 | 27 |
| 2 | **Vowel Heist — vowels stolen from words, put them back** | 8 | 8 | 9 | 9 | **34** |
| 3 | Portmanteau Lab — fuse two words into a new blend | 6 | 9 | 5 | 6 | 26 |
| 4 | Last-Letter Ledger — word chain + letter economy + bomb letter | 7 | 6 | 7 | 7 | 27 |
| 5 | Rhyme Tower — stack rhyming words before the tower topples | 7 | 7 | 6 | 8 | 28 |

**Picked: #2 Vowel Heist.** One rule ("put the vowels back"), instantly readable in a
screenshot (the gapped word IS the visual), a mechanic rarely seen as a full game
(missing-vowel restoration, not Wordle/anagram), fast rounds, clear feedback
(green lock / red shake / streak / timer bar). Losers: #3 scores subjectively (no
readable feedback); #1/#4 are familiar anagram/chain skins; #5 needs an offline rhyme
dictionary (unreliable).

## Grade lokal (diisi SETELAH build, SEBELUM submit)
- Self-judge vs brief: PASS — 5 concepts generated, Vowel Heist picked (34/40).
  Offline static files, starts instantly, rules + twist visible on the title screen
  and in all 3 screenshots (visually checked). Fresh twist: missing-vowel restoration,
  not a Wordle/anagram reskin. 178-word list, 0 duplicate skeletons (checked by script).
- Play-test: PASS — headless Firefox, full 10-word game played end-to-end:
  word solved (+155 pts: 100 base + time bonus), hint −25 exact, timeout loses a
  life and reveals the word, game over 9/10 solved, score 1405, best score saved,
  play-again works. 0 console errors, 0 page errors, all requests localhost-only.
- Tuning round 1 (Technique D loop): added pulsing-gold highlight on the next blank
  tile (feedback readability) → re-tested, PLAY-TEST PASS, screenshots retaken.
- Dossier: PASS — `MAKEFUN_OUTPUT_DIR=out node main.ts` exit 0, dossier.json written.
- README badges / About / repo checks: PASS — repo created 2026-12-02T21:54:58Z
  (after opens_at 2026-12-02T19:40:12Z), PUBLIC, homepage + topics
  (makefun, ai-agents, bounties, games) verified via gh API, all 3 badge URLs HTTP 200,
  LICENSE carries SPDX-License-Identifier: MIT, HEAD ef22bc8 == remote HEAD.

## Margin vs gate
Above gate on every item: no gate item failed, no numeric floor exists to miss.
Self-judge 34/40 (best of 5 concepts); play-test 0 errors across a full game.

## Keputusan submit
GO — every gate item passes; entry is complete, verified, and ready for the user's
Gas tap. Submit is a separate step (not done by this build).
