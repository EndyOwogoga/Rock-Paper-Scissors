# Rock-Paper-Scissors

A console-based Rock, Paper, Scissors game built with JavaScript as part of The Odin Project Foundations curriculum.

## What It Does
- Prompts the player for a choice (`rock`, `paper`, or `scissors`) and normalizes input
- Generates a random computer choice each round
- Evaluates round outcomes (win, loss, or tie) and updates scores
- Plays a 5-round match via `playGame()` and logs the final winner or tie

## How to Run
1. Clone or download the repository.
2. Open `index.html` in a browser (or link the script to a page).
3. Open DevTools Console to play and view round/match results.

## What I Practiced
- Breaking logic into small, single-purpose function functions (`getComputerChoice`, `getHumanChoice`, `playRound`, `playGame`)
- Early returns (guard clauses) and clean `if / else if / else` branching
- Variable scoping, return values, and loop-based score tracking
- Writing clear, imperative Git commits