"use strict";
"use client";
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
var sidebarFlyout_exports = {};
__export(sidebarFlyout_exports, {
  SidebarFlyout: () => SidebarFlyout
});
module.exports = __toCommonJS(sidebarFlyout_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_primitives = require("./primitives");
var import_sidebarMenuItem = require("./sidebarMenuItem");
const VIEWPORT_MARGIN = 8;
function SidebarFlyout({ label, items, top, left, onClose, onSelect }) {
  const panelRef = (0, import_react.useRef)(null);
  const [offsetTop, setOffsetTop] = (0, import_react.useState)(top);
  (0, import_react.useLayoutEffect)(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const height = panel.offsetHeight;
    const maxTop = window.innerHeight - height - VIEWPORT_MARGIN;
    setOffsetTop(Math.max(VIEWPORT_MARGIN, Math.min(top, maxTop)));
  }, [top, items.length]);
  (0, import_react.useEffect)(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  (0, import_react.useEffect)(() => {
    panelRef.current?.querySelector("a, button")?.focus();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      ref: panelRef,
      "data-sidebar-flyout": true,
      role: "menu",
      "aria-label": label,
      style: { top: offsetTop, left, boxShadow: "var(--sb-flyout-shadow)" },
      className: "fixed z-50 max-h-[70vh] min-w-[12rem] overflow-y-auto rounded-[calc(var(--sb-radius,0.5rem)+2px)] border border-solid border-[color:var(--sb-flyout-border)] bg-[var(--sb-flyout-surface)] p-1.5",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarEyebrow, { className: "px-2.5 pb-1 pt-1", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "space-y-0.5", onClick: onClose, children: items.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarMenuItem.SidebarMenuItem, { item: child, isCollapsed: false, isSubItem: true, onSelect }, child.id)) })
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarFlyout
});
//# sourceMappingURL=sidebarFlyout.js.map