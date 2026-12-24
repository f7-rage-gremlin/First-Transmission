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
