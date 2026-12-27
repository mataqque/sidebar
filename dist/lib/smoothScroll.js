"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var smoothScroll_exports = {};
__export(smoothScroll_exports, {
  easeInOutCubic: () => easeInOutCubic,
  smoothScrollTo: () => smoothScrollTo
});
module.exports = __toCommonJS(smoothScroll_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  easeInOutCubic,
  smoothScrollTo
});
//# sourceMappingURL=smoothScroll.js.map