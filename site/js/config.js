/* The safe-to-edit settings live here. Keep the property names unchanged. */
(function (root) {
  "use strict";
  const config = {
    identity: {
      name: "Morrow-01",
      label: "UNKNOWN DEVICE · FIELD UNIT 01",
      memoryId: "FT-001",
      footer: "Keep looking. The machine is listening."
    },
    story: {
      intro: "I have been trying to send this signal for a very long time. I think the message is hiding in the numbers.",
      puzzleIntro: "I managed to record five pulses before the signal faded. What comes next?",
      visibleClue: "A note in my memory: “The spaces between the pulses matter.”",
      revealIntro: "The numbers were a key. The signal is drawing itself...",
      secret: "The signal was never lost. It was waiting for someone to notice its pattern.",
      signOff: "TRANSMISSION COMPLETE · THANK YOU FOR LISTENING"
    },
    puzzle: {
      sequence: [2, 5, 9, 14, 20],
      answer: 27,
      hints: [
        "Try subtracting each number from the one after it. What do you notice?",
        "The jumps are 3, 4, 5 and 6. They grow by one each time.",
        "The next jump is 7. Add it to the last pulse."
      ],
      success: "Yes! The receiver recognises that pattern. Signal unlocked.",
      tryAgain: "Not quite. The receiver is still listening. Look carefully at the gaps."
    },
    curve: {
      durationMs: 4800,
      // A hypotrochoid: R and r set the rolling circles; d sets the drawing point.
      R: 5,
      r: 3,
      d: 5,
      turns: 6,
      stroke: "#70e1c1",
      glow: "#70e1c1",
      background: "#0c1b29"
    }
  };

  if (typeof module !== "undefined" && module.exports) module.exports = config;
  if (root) root.TRANSMISSION_CONFIG = config;
})(typeof globalThis !== "undefined" ? globalThis : this);
