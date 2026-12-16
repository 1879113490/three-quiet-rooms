# Three Quiet Rooms — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A slow, pretty spot-the-difference game in three rooms: a bakery at dawn,
a greenhouse after the rain, and an observatory under a deep blue night.
Each room is drawn twice in hand-written SVG, and the two drawings hide
seven small changes between them — a colour swapped, an object quietly
gone, a moon in a different phase.

Click a change on either panel to ring it in gold. Consecutive finds build
a streak bonus; a wrong click costs points and breaks the streak. You get
three hints for the whole game, each one costs a little score, and beating
each room's par time earns a time bonus. Clear all three rooms for a final
grade, then play again to beat your own score.

## How to play

- **Mouse / touch** — click or tap a difference on either picture.
- **Keyboard** — Tab to a picture, move the reticle with the arrow keys,
  press Enter or Space to mark a spot. `H` spends a hint, `M` mutes.
- Sound is synthesized in the browser with WebAudio; there are no audio
  files, images, libraries, or network requests. The whole game is one
  HTML file and works offline.

## Run it

```sh
# play in a browser (no server needed)
open game/index.html

# or stage the hand-in the way the grader does (Node 22.18+)
node main.ts
```

`main.ts` mirrors `game/` and `screenshots/` into the output folder and
writes `dossier.json` there. Screenshots live in `screenshots/`.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
