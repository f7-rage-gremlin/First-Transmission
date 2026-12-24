# Adult notes

## Puzzle solution

The displayed sequence is:

`2, 5, 9, 14, 20, ?`

The differences are:

`+3, +4, +5, +6`

The differences increase by one, so the next difference is `+7`. The answer is **27**.

The browser gives a visible clue about the spaces between pulses. The separate file `mystery/first-transmission.txt` asks the finder to measure the jumps. The three on-screen hints progressively explain the method. The answer is not hidden in the JavaScript source; a child can solve it from the clues.

## Reset

The experience has no saved state. Reloading `site/index.html` resets it immediately. No cookies, local storage or network services are used.

## Customising the mystery

Edit `site/js/config.js`. If you change the sequence, update the answer and review all hints and both clues so that they remain consistent. The child guide lists the main settings.

The filesystem clue is deliberately outside `site/`. It is not served to the browser and is not required for the page to load. Place the repository somewhere the child can explore, then let them discover the `mystery/` directory.

## Mathematical reveal

The drawing is a hypotrochoid. A point attached to a circle rolling inside a larger circle traces the curve. The implementation uses:

```
x(t) = (R-r) cos(t) + d cos(((R-r)/r) t)
y(t) = (R-r) sin(t) - d sin(((R-r)/r) t)
```

The animation progressively draws the curve on a Canvas. Its duration, radii, drawing-point distance, number of turns and colours are configurable. The skip control draws the completed curve immediately. A reduced-motion preference also shows the completed curve without animation.

## Placement on the Pi

The browser only needs the `site/` directory. Keep the whole project together if the child is meant to discover the separate `mystery/` directory. Open `site/index.html` directly in a browser. There are no external requests or dependencies.

## What the checks do not prove

Automated tests cover the puzzle logic, curve coordinates and configuration/file structure. They cannot fully prove visual quality, performance on every browser, or that a child interprets the clues as intended. Test once on the actual Pi and screen before handing it over.
