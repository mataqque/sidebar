"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../lib/cn";
import { smoothScrollTo } from "../lib/smoothScroll";
const wheelEasing = (t) => 1 - Math.pow(1 - t, 3);
const MIN_THUMB_HEIGHT = 30;
const EDGE_EPSILON = 1;
function setEdgeShadow(node, visible) {
  if (node) node.style.opacity = visible ? "1" : "0";
}
const EMPTY_METRICS = { scrollHeight: 0, clientHeight: 0, maxScroll: 0, thumbHeight: 0, maxThumbTop: 0 };
function SidebarScroll({
  children,
  className,
  thumbWidth = 6,
  thumbClassName,
  trackClassName,
  offsetRight = 4,
  offsetY = 4,
  gutter,
  smooth = true,
  smoothDuration = 350,
  contentClassName
}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const thumbRef = useRef(null);
  const trackRef = useRef(null);
  const topShadowRef = useRef(null);
  const bottomShadowRef = useRef(null);
  const metricsRef = useRef(EMPTY_METRICS);
  const wheelTargetRef = useRef(null);
  const cancelAnimRef = useRef(null);
  const dragStartRef = useRef(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const stopSmoothScroll = useCallback(() => {
    cancelAnimRef.current?.();
    cancelAnimRef.current = null;
    wheelTargetRef.current = null;
  }, []);
  const syncThumbPosition = useCallback(() => {
    const container = containerRef.current;
    const thumb = thumbRef.current;
    const { maxScroll, maxThumbTop } = metricsRef.current;
    if (!container || !thumb || maxScroll <= 0) return;
    const top = container.scrollTop / maxScroll * maxThumbTop;
    thumb.style.transform = `translate3d(-50%, ${top}px, 0)`;
  }, []);
  const syncEdgeShadows = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { maxScroll } = metricsRef.current;
    const { scrollTop } = container;
    setEdgeShadow(topShadowRef.current, maxScroll > 0 && scrollTop > EDGE_EPSILON);
    setEdgeShadow(bottomShadowRef.current, maxScroll > 0 && scrollTop < maxScroll - EDGE_EPSILON);
  }, []);
  const syncScrollIndicators = useCallback(() => {
    syncThumbPosition();
    syncEdgeShadows();
  }, [syncThumbPosition, syncEdgeShadows]);
  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { scrollHeight, clientHeight } = container;
    const scrollable = scrollHeight > clientHeight + 1;
    setIsScrollable((previous) => previous === scrollable ? previous : scrollable);
    if (!scrollable) {
      metricsRef.current = EMPTY_METRICS;
      syncEdgeShadows();
      return;
    }
    const trackHeight = clientHeight - offsetY * 2;
    const thumbHeight = Math.max(clientHeight / scrollHeight * trackHeight, MIN_THUMB_HEIGHT);
    metricsRef.current = {
      scrollHeight,
      clientHeight,
      maxScroll: scrollHeight - clientHeight,
      thumbHeight,
      maxThumbTop: trackHeight - thumbHeight
    };
    const thumb = thumbRef.current;
    if (thumb) thumb.style.height = `${thumbHeight}px`;
    syncScrollIndicators();
  }, [offsetY, syncEdgeShadows, syncScrollIndicators]);
  useLayoutEffect(() => {
    measure();
  }, [measure, isScrollable]);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("scroll", syncScrollIndicators, { passive: true });
    return () => container.removeEventListener("scroll", syncScrollIndicators);
  }, [syncScrollIndicators]);
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !smooth) return;
    const handleWheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const maxTop = container.scrollHeight - container.clientHeight;
      if (maxTop <= 0) return;
      const base = wheelTargetRef.current ?? container.scrollTop;
      const next = Math.max(0, Math.min(base + event.deltaY, maxTop));
      if (next === base && (next === 0 || next === maxTop)) return;
      event.preventDefault();
      wheelTargetRef.current = next;
      cancelAnimRef.current?.();
      cancelAnimRef.current = smoothScrollTo(container, next, { duration: smoothDuration, easing: wheelEasing });
    };
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      stopSmoothScroll();
    };
  }, [smooth, smoothDuration, stopSmoothScroll]);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const resizeObserver = new ResizeObserver(measure);
    const mutationObserver = new MutationObserver(measure);
    resizeObserver.observe(container);
    if (contentRef.current) resizeObserver.observe(contentRef.current);
    mutationObserver.observe(container, { childList: true, subtree: true });
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [measure]);
  const handleThumbMouseDown = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      const container = containerRef.current;
      if (!container) return;
      stopSmoothScroll();
      setIsDragging(true);
      dragStartRef.current = { startY: event.clientY, startScrollTop: container.scrollTop };
    },
    [stopSmoothScroll]
  );
  useEffect(() => {
    if (!isDragging) return;
    const handleMouseMove = (event) => {
      const container = containerRef.current;
      const dragStart = dragStartRef.current;
      const { maxScroll, maxThumbTop } = metricsRef.current;
      if (!container || !dragStart || maxThumbTop <= 0) return;
      container.scrollTop = dragStart.startScrollTop + (event.clientY - dragStart.startY) / maxThumbTop * maxScroll;
    };
    const handleMouseUp = () => {
      setIsDragging(false);
      dragStartRef.current = null;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);
  const handleTrackClick = useCallback(
    (event) => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track || event.target === thumbRef.current) return;
      const trackRect = track.getBoundingClientRect();
      const ratio = (event.clientY - trackRect.top) / trackRect.height;
      const target = ratio * metricsRef.current.maxScroll;
      stopSmoothScroll();
      if (smooth) cancelAnimRef.current = smoothScrollTo(container, target, { duration: smoothDuration });
      else container.scrollTop = target;
    },
    [smooth, smoothDuration, stopSmoothScroll]
  );
  return (
    // El wrapper no scrollea: solo posiciona el track. Con `overflow-y-auto` aquí
    // había un segundo contenedor con scroll, y ese sí enseñaba la barra nativa
    // del navegador junto a la propia.
    /* @__PURE__ */ jsxs("div", { className: cn("group/scroll relative z-10 overflow-hidden", className), children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: containerRef,
          className: cn(
            "h-full w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            isScrollable && "lg:pr-[var(--sb-scroll-gutter)]",
            contentClassName
          ),
          style: isScrollable ? { "--sb-scroll-gutter": `${gutter ?? thumbWidth + offsetRight * 2}px` } : void 0,
          children: /* @__PURE__ */ jsx("div", { ref: contentRef, children })
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: topShadowRef,
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-x-0 top-0 z-20 h-[var(--sb-scroll-shadow-size)] bg-[linear-gradient(to_bottom,var(--sb-scroll-shadow,var(--sb-surface)),transparent)] opacity-0 transition-opacity duration-[var(--sb-duration-fast,130ms)] lg:hidden"
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: bottomShadowRef,
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[var(--sb-scroll-shadow-size)] bg-[linear-gradient(to_top,var(--sb-scroll-shadow,var(--sb-surface)),transparent)] opacity-0 transition-opacity duration-[var(--sb-duration-fast,130ms)] lg:hidden"
        }
      ),
      isScrollable && /* @__PURE__ */ jsxs(
        "div",
        {
          ref: trackRef,
          className: cn("absolute right-0 top-0 z-50 hidden opacity-90 lg:block transition-opacity duration-[var(--sb-duration-fast,130ms)] group-hover/scroll:opacity-100", trackClassName),
          style: { width: thumbWidth, top: offsetY, bottom: offsetY, right: offsetRight },
          onClick: handleTrackClick,
          children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-[var(--sb-scroll-track)]" }),
            /* @__PURE__ */ jsx(
              "div",
              {
                ref: thumbRef,
                className: cn(
                  "absolute left-1/2 top-0 cursor-grab rounded-full transition-[width,background-color] duration-100 active:cursor-grabbing",
                  isDragging ? "bg-[var(--sb-scroll-thumb-active)]" : "bg-[var(--sb-scroll-thumb)]",
                  thumbClassName
                ),
                style: { width: isDragging ? thumbWidth + 2 : thumbWidth },
                onMouseDown: handleThumbMouseDown
              }
            )
          ]
        }
      )
    ] })
  );
}
export {
  SidebarScroll
};
//# sourceMappingURL=sidebarScroll.mjs.map