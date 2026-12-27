"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SidebarEyebrow } from "./primitives";
import { SidebarMenuItem } from "./sidebarMenuItem";
const VIEWPORT_MARGIN = 8;
function SidebarFlyout({ label, items, top, left, onClose, onSelect }) {
  const panelRef = useRef(null);
  const [offsetTop, setOffsetTop] = useState(top);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const height = panel.offsetHeight;
    const maxTop = window.innerHeight - height - VIEWPORT_MARGIN;
    setOffsetTop(Math.max(VIEWPORT_MARGIN, Math.min(top, maxTop)));
  }, [top, items.length]);
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  useEffect(() => {
    panelRef.current?.querySelector("a, button")?.focus();
  }, []);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: panelRef,
      "data-sidebar-flyout": true,
      role: "menu",
      "aria-label": label,
      style: { top: offsetTop, left, boxShadow: "var(--sb-flyout-shadow)" },
      className: "fixed z-50 max-h-[70vh] min-w-[12rem] overflow-y-auto rounded-[calc(var(--sb-radius,0.5rem)+2px)] border border-solid border-[color:var(--sb-flyout-border)] bg-[var(--sb-flyout-surface)] p-1.5",
      children: [
        /* @__PURE__ */ jsx(SidebarEyebrow, { className: "px-2.5 pb-1 pt-1", children: label }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-0.5", onClick: onClose, children: items.map((child) => /* @__PURE__ */ jsx(SidebarMenuItem, { item: child, isCollapsed: false, isSubItem: true, onSelect }, child.id)) })
      ]
    }
  );
}
export {
  SidebarFlyout
};
//# sourceMappingURL=sidebarFlyout.mjs.map