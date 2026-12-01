# Balloon Pop Blitz — one prompt, one game

[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Flowjack94/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Flowjack94/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty
[**The agent builds a game from one prompt**](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 share). My AI agent built this tiny browser game from **one prompt**
and played it to the win — watch the video on X.

## The game

**Balloon Pop Blitz** — balloons float up from the bottom of the screen.
Click them to pop them (each pop bursts into particles). Pop **12 balloons**
before the 30-second clock runs out to win.

## How to play

1. Open `game.html` in any browser (no server needed, no install).
2. Click the canvas to start.
3. Click the balloons as they float up — each pop scores 1.
4. Pop 12 before time runs out and you win. Missed balloons just float away.

## The entry

- `main.ts` — Node 22 program (stdlib only): copies `POST.json` to `/output`.
- `POST.json` — the address of the X post carrying the video.
- `game.html` — the game itself, built from one prompt by an AI agent.
