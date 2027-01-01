// Run before the sheets are parsed so their first paint uses the visit clock.
(() => {
  let start;
  try {
    start = Number(sessionStorage.getItem("ink-start")) || Date.now();
    sessionStorage.setItem("ink-start", String(start));
  } catch {
    return;
  }

  const root = document.documentElement;
  const svg = document.querySelector("svg.defs");
  const elapsed = () => Math.max(0, Date.now() - start) / 1000;
  const initial = elapsed();
  const phase = initial % 60;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  root.style.setProperty("--ink-time", phase + "s");
  // Chrome starts SMIL at load. Until then, approximate its spline with
  // a cosine and follow the linear vertical offset exactly.
  function positionFilter() {
    const t = elapsed();
    const offset = svg.querySelector("feOffset");
    offset.setAttribute("dx", -34 * Math.cos((2 * Math.PI * t) / 15));
    offset.setAttribute("dy", 30 * Math.abs((t % 11) / 5.5 - 1) - 15);
    svg
      .querySelector("feDisplacementMap")
      .setAttribute("scale", 31 - 16 * Math.cos((2 * Math.PI * t) / 9));
    if (document.readyState !== "complete") requestAnimationFrame(positionFilter);
  }
  if (!reduced.matches) positionFilter();

  // A restored document resumes its old animation clocks, including delay.
  window.addEventListener("pageshow", (event) => {
    svg.setCurrentTime(elapsed());
    if (event.persisted) {
      // Chrome can resume the frozen SVG timeline after pageshow.
      requestAnimationFrame(() => svg.setCurrentTime(elapsed()));
      prepareImages(elapsed() % 60);
      const time = (elapsed() - initial) * 1000;
      for (const animation of document.querySelector(".inks").getAnimations({ subtree: true })) {
        if (animation.animationName === "ink-cycle" || animation.animationName === "ink-image") {
          animation.currentTime = time;
        }
      }
    }
  });

  prepareImages(phase);

  function prepareImages(phase) {
    if (phase < 6 || reduced.matches) return;

    // Keep the base vortex hidden until both sides of a crossfade are ready.
    const current = Math.floor(phase / 10);
    const visible = [current];
    if (phase % 10 >= 6) visible.push((current + 1) % 6);
    root.classList.remove("ink-reveal");
    root.classList.add("ink-loading");
    const ready = visible.map((index) => {
      const image = new Image();
      image.src = "/image/ink-" + index + ".webp";
      return image.decode();
    });
    const requested = performance.now();
    Promise.allSettled(ready).then(() => {
      if (performance.now() - requested > 80) root.classList.add("ink-reveal");
      root.classList.remove("ink-loading");
    });
  }
})();
