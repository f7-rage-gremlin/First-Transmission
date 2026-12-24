# Field guide: make the machine yours

This is your computer to explore. You can change its name, its messages, its colours and even the mathematical shape it draws.

## First: find the settings

Open `site/js/config.js`. Most of the things you might want to change are gathered in one object called `config`.

You do not need to change the other files to try the experiments below.

## Safe things to change

| Try changing… | Find it in… | What changes |
|---|---|---|
| Computer name | `identity.name` | The big name at the top |
| Little machine label | `identity.label` | The small label above the name |
| Opening message | `story.intro` | What the machine says first |
| Final message | `story.secret` | What appears after the signal |
| Recorded numbers | `puzzle.sequence` | The numbers shown on screen |
| Correct answer | `puzzle.answer` | The answer the receiver accepts |
| Hints | `puzzle.hints` | The clues revealed by the hint button |
| Curve colour | `curve.stroke` | The line colour |
| Curve shape | `curve.R`, `curve.r`, `curve.d` | The mathematical drawing |
| Animation speed | `curve.durationMs` | How long the drawing takes, in milliseconds |

Keep the quotation marks around words. Keep commas between settings. If you change the sequence, work out its new answer and update `puzzle.answer` too.

## Experiments

1. Give the computer a new name. Reload the page.
2. Write a message that sounds like a robot from another planet.
3. Change the curve colour. Try a colour such as `"#f3c969"`.
4. Change `curve.d` from `5` to `7`. What happens to the shape?
5. Change the animation duration from `4800` to `2500`. That is 2.5 seconds.
6. Invent a new number sequence. Make sure the clues and answer agree.

## If something goes wrong

- Undo the last change first.
- Check that every opening quote has a closing quote.
- Check that commas separate neighbouring settings.
- Reload the page after saving.
- If the page is blank, ask a grown-up to look at the browser's developer console with you.

## A useful idea

The settings are separate from the machinery. `config.js` describes what the computer says and how it should look. The other files explain how it works. You can learn a lot by changing one setting at a time and observing what happens.


## If you rename something

Names are connections. A heading can be changed freely, but changing a technical ID or a setting name means updating the places that refer to it.

| If you rename… | You must also update… |
|---|---|
| The computer's displayed name | Nothing else. Change `identity.name` in `config.js`. |
| A setting such as `identity.name` | Its use in `main.js`, plus any matching tests and this guide. Usually it is easier to keep setting names unchanged. |
| An HTML element's `id` | The matching `byId("...")` reference in `main.js`. Also check labels, `aria-labelledby`, and `aria-controls` that point to that ID. |
| A JavaScript file name | Its `<script src="...">` entry in `index.html`, and any test that loads that file. |
| A CSS class name | The matching class in `index.html` or JavaScript, wherever it is used. |
| A folder name | The paths in the HTML, tests and README that point into that folder. |

A useful rule: changing what something *says* is usually a one-place edit. Changing what code *calls* something can have several connections.

## Adding your own symbols and effects

You can add a little symbol to the computer without installing anything.

1. In `site/index.html`, find the `screen-face` element inside the computer illustration.
2. Add a normal text character inside it, for example `✦` or `+`.
3. In `site/styles.css`, find `.screen-face` and adjust its colour, spacing or font size.
4. Save and reload the page.

For a new visual effect, start with CSS. For example, changing `text-shadow` can make a symbol glow. Change one thing at a time so you can tell what caused the result.

## Keeping a safe undo point

Before a bigger experiment, make a copy of the file you are about to change. You can also use Git: a commit is a named save point, and you can return to an earlier version without having to remember every edit. Ask a grown-up to help with Git if you have not used it before.
