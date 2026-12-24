(function () {
  "use strict";
  const config = window.TRANSMISSION_CONFIG;
  const puzzle = window.TransmissionPuzzle;
  const curves = window.TransmissionCurves;

  const byId = (id) => document.getElementById(id);
  const form = byId("answer-form");
  const answer = byId("answer");
  const feedback = byId("feedback");
  const hintButton = byId("hint-button");
  const hintText = byId("hint-text");
  const revealPanel = byId("reveal-panel");
  const secret = byId("secret");
  const skipButton = byId("skip-animation");
  let hintIndex = 0;
  let animation = null;
  let unlocked = false;

  function applyConfiguration() {
    byId("computer-name").textContent = config.identity.name;
    byId("computer-label").textContent = config.identity.label;
    byId("memory-id").textContent = config.identity.memoryId;
    byId("footer-message").textContent = config.identity.footer;
    byId("intro-message").textContent = config.story.intro;
    byId("puzzle-intro").textContent = config.story.puzzleIntro;
    byId("visible-clue").textContent = config.story.visibleClue;
    byId("reveal-intro").textContent = config.story.revealIntro;
    byId("secret-message").textContent = config.story.secret;
    byId("sign-off").textContent = config.story.signOff;
    document.title = config.identity.name + " · The First Transmission";

    const sequence = byId("sequence");
    sequence.replaceChildren();
    config.puzzle.sequence.forEach((number) => {
      const item = document.createElement("span");
      item.textContent = String(number);
      sequence.appendChild(item);
    });
    const unknown = document.createElement("span");
    unknown.className = "unknown";
    unknown.textContent = "?";
    unknown.setAttribute("aria-label", "Unknown");
    sequence.appendChild(unknown);
  }

  function showFeedback(message, kind) {
    feedback.textContent = message;
    feedback.className = "feedback" + (kind ? " is-" + kind : "");
  }

  function startReveal() {
    if (unlocked) return;
    unlocked = true;
    showFeedback(config.puzzle.success, "success");
    form.hidden = true;
    hintButton.hidden = true;
    hintText.textContent = "";
    revealPanel.hidden = false;
    byId("animation-status").textContent = "Reconstructing signal…";
    animation = curves.animate(byId("signal-canvas"), config.curve, function () {
      secret.hidden = false;
      byId("animation-status").textContent = "Signal reconstructed.";
      skipButton.hidden = true;
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = puzzle.checkAnswer(answer.value, config.puzzle);
    if (result.empty) {
      showFeedback("Enter a number first. The receiver is waiting.", "error");
      answer.focus();
    } else if (result.correct) {
      startReveal();
    } else {
      showFeedback(config.puzzle.tryAgain, "error");
      answer.select();
    }
  });

  hintButton.addEventListener("click", function () {
    hintText.textContent = puzzle.getHint(hintIndex, config.puzzle);
    hintIndex = Math.min(hintIndex + 1, config.puzzle.hints.length - 1);
  });

  skipButton.addEventListener("click", function () {
    if (animation) animation.skip();
  });

  applyConfiguration();
})();
