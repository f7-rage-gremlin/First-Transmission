# The First Transmission

A small, offline-first mystery for a Raspberry Pi 3 and a curious human aged 9+.

## Run it

Open `site/index.html` in a browser. No server, internet connection, package installation, build step or framework is required. It works from the local filesystem.

The separate `mystery/first-transmission.txt` file is a filesystem discovery. It is deliberately outside the website folder and is not fetched by the browser.

## Project map

- `site/` — everything the browser needs.
- `site/js/config.js` — the central place to customise the computer, clues, puzzle and reveal.
- `site/js/puzzle.js` — sequence checking and hints.
- `site/js/curves.js` — the Canvas curve and animation.
- `site/js/main.js` — connects the interface.
- `mystery/` — the separate filesystem clue.
- `CHILD_GUIDE.md` — safe experiments and how to customise the machine.
- `ADULT_NOTES.md` — solution, clue connections and reset instructions.
- `tests/` — dependency-free automated checks.
- `.github/workflows/ci.yml` — checks on each push and pull request.

## Checks

With Node.js installed, run:

```sh
node --test tests/*.test.js
```

Node is only needed for development checks. The experience itself runs in a browser without Node.

## Design promises

- Plain HTML, CSS and JavaScript.
- No external assets, fonts, services or runtime dependencies.
- No network requests.
- Small files with comments where they help explain the mechanism.
- The puzzle is solvable from the clues; reading the source is not required.
- Keyboard-accessible controls, responsive layout, reduced-motion support and an animation skip button.
