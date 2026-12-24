(function (root) {
  "use strict";

  // Parametric hypotrochoid. t is the moving angle; x and y describe the pen.
  function pointAt(t, settings) {
    const R = settings.R;
    const r = settings.r;
    const d = settings.d;
    const ratio = (R - r) / r;
    return {
      x: (R - r) * Math.cos(t) + d * Math.cos(ratio * t),
      y: (R - r) * Math.sin(t) - d * Math.sin(ratio * t)
    };
  }

  function drawCurve(context, width, height, progress, settings) {
    const safeProgress = Math.max(0, Math.min(1, progress));
    context.clearRect(0, 0, width, height);
    context.fillStyle = settings.background;
    context.fillRect(0, 0, width, height);
    const scale = Math.min(width, height) / (2 * (settings.R + settings.d) * 1.12);
    const centreX = width / 2;
    const centreY = height / 2;
    const end = Math.PI * 2 * settings.turns * safeProgress;
    const steps = Math.max(1, Math.ceil(900 * safeProgress));

    context.save();
    context.translate(centreX, centreY);
    context.scale(scale, -scale);
    context.beginPath();
    for (let i = 0; i <= steps; i += 1) {
      const p = pointAt(end * i / steps, settings);
      if (i === 0) context.moveTo(p.x, p.y);
      else context.lineTo(p.x, p.y);
    }
    context.strokeStyle = settings.stroke;
    context.lineWidth = 2.2 / scale;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.shadowColor = settings.glow;
    context.shadowBlur = 10 / scale;
    context.stroke();
    context.restore();
  }

  function animate(canvas, settings, onComplete) {
    const context = canvas.getContext("2d");
    if (!context) {
      if (onComplete) onComplete();
      return { skip: function () {} };
    }

    let frame = null;
    let finished = false;
    let start = null;
    const reducedMotion = typeof window !== "undefined" &&
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function finish() {
      if (finished) return;
      finished = true;
      if (frame !== null && typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
      drawCurve(context, canvas.width, canvas.height, 1, settings);
      if (onComplete) onComplete();
    }

    function tick(timestamp) {
      if (finished) return;
      if (start === null) start = timestamp;
      const progress = settings.durationMs <= 0 ? 1 : (timestamp - start) / settings.durationMs;
      drawCurve(context, canvas.width, canvas.height, progress, settings);
      if (progress >= 1) finish();
      else frame = requestAnimationFrame(tick);
    }

    if (reducedMotion || typeof requestAnimationFrame !== "function") finish();
    else frame = requestAnimationFrame(tick);
    return { skip: finish };
  }

  const api = { pointAt, drawCurve, animate };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.TransmissionCurves = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
