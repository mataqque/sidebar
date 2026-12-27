const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function smoothScrollTo(element, target, { duration = 350, easing = easeInOutCubic } = {}) {
  const maxTop = element.scrollHeight - element.clientHeight;
  const to = Math.max(0, Math.min(target, maxTop));
  const from = element.scrollTop;
  const distance = to - from;
  if (Math.abs(distance) < 1 || duration <= 0) {
    element.scrollTop = to;
    return () => {
    };
  }
  let rafId = 0;
  let startTime = null;
  let cancelled = false;
  const step = (now) => {
    if (cancelled) return;
    if (startTime === null) startTime = now;
    const progress = Math.min((now - startTime) / duration, 1);
    element.scrollTop = from + distance * easing(progress);
    if (progress < 1) rafId = requestAnimationFrame(step);
  };
  rafId = requestAnimationFrame(step);
  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}
export {
  easeInOutCubic,
  smoothScrollTo
};
//# sourceMappingURL=smoothScroll.mjs.map