# Harbour Spot — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Chi1111111/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Chi1111111/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

An original spot-the-difference browser game, entered in the make.fun bounty
[best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
from the repository [Chi1111111/makefun-spot-difference](https://github.com/Chi1111111/makefun-spot-difference).

Two pictures of the same little harbour sit side by side — a café, clock
tower, lighthouse, sailboats, a pier cat and a gull on a post — but **8 things
have quietly changed** in the right-hand picture. Click either picture to mark
each difference; a ring appears on both. Wrong clicks cost 5 seconds and 15
points, you get 3 hints per round, and finishing earns a time bonus and a
star rating.

**Round 1 · Morning** hides: the sun's rays, a gull, the lighthouse stripes,
the big sail, the pier flag, a lit window, the harbour cat, and the buoy.
**Round 2 · Dusk** repaints the harbour at sunset and hides 8 different
changes: a cloud, a fish crate, the café sign, the planter flowers, the clock,
the umbrella, the pier lamp, and the little boat's hull.

## Play

Open `game/index.html` in any desktop browser — it is a single self-contained
file, works offline, and needs no network or dependencies. Mouse to click, or keyboard: arrow keys move
the marker, `Enter` marks, `S` switches picture, `H` hint, `R` restart,
`N` next scene.

## Build the entry

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into the output directory and writes
`dossier.json` there with the vendored make.fun library
(`vendor/makefun-game.ts`).

## License

MIT — see [LICENSE](LICENSE).
