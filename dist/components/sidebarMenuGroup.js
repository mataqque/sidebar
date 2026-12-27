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
var sidebarMenuGroup_exports = {};
__export(sidebarMenuGroup_exports, {
  SidebarMenuGroup: () => SidebarMenuGroup
});
module.exports = __toCommonJS(sidebarMenuGroup_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_cn = require("../lib/cn");
var import_sidebarBadge = require("./sidebarBadge");
var import_primitives = require("./primitives");
var import_sidebarFlyout = require("./sidebarFlyout");
var import_sidebarMenuItem = require("./sidebarMenuItem");
var import_sidebarContext = require("./sidebarContext");
function SidebarMenuGroup({ item, isOpen, onToggle, isCollapsed, hasActiveChild, onSelect }) {
  const { chevron } = (0, import_sidebarContext.useSidebar)();
  const buttonRef = (0, import_react.useRef)(null);
  const [flyout, setFlyout] = (0, import_react.useState)(null);
  const showFlyout = isCollapsed && isOpen && flyout !== null;
  const panelId = `sb-group-${item.id}`;
  const iconClasses = (0, import_cn.cn)(
    "h-[1.125rem] w-[1.125rem] shrink-0 transition-colors duration-[var(--sb-duration-fast,130ms)]",
    hasActiveChild ? "text-[color:var(--sb-accent)]" : "text-[color:var(--sb-fg-muted)] group-hover/btn:text-[color:var(--sb-fg)]"
  );
  const dismissFlyout = (0, import_react.useCallback)(() => {
    setFlyout(null);
    if (isOpen) onToggle();
  }, [isOpen, onToggle]);
  const handleClick = () => {
    if (!isCollapsed || !buttonRef.current) return onToggle();
    if (showFlyout) return dismissFlyout();
    const rect = buttonRef.current.getBoundingClientRect();
    setFlyout({ top: rect.top, left: rect.right + 8 });
    if (!isOpen) onToggle();
  };
  const closeFlyout = (0, import_react.useCallback)(() => {
    dismissFlyout();
    buttonRef.current?.focus();
  }, [dismissFlyout]);
  (0, import_react.useEffect)(() => {
    if (!showFlyout) return;
    let frame = 0;
    const reposition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const trigger = buttonRef.current;
        if (!trigger) return;
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
          dismissFlyout();
          return;
        }
        setFlyout({ top: rect.top, left: rect.right + 8 });
      });
    };
    const closeOnOutside = (event) => {
      const target = event.target;
      if (buttonRef.current?.contains(target) || target?.closest("[data-sidebar-flyout]")) return;
      dismissFlyout();
    };
    document.addEventListener("mousedown", closeOnOutside);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousedown", closeOnOutside);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [showFlyout, dismissFlyout]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        ref: buttonRef,
        type: "button",
        onClick: handleClick,
        "aria-expanded": isOpen,
        "aria-controls": isCollapsed ? void 0 : panelId,
        title: isCollapsed ? item.label : void 0,
        className: (0, import_cn.cn)(
          "group/btn relative flex w-full items-center gap-2.5 rounded-[var(--sb-radius,0.5rem)] px-2.5",
          "h-[var(--sb-item-height,2.5rem)] transition-colors duration-[var(--sb-duration-fast,130ms)]",
          import_primitives.SIDEBAR_FOCUS_CLASS,
          hasActiveChild ? "bg-[var(--sb-active-bg)]" : "hover:bg-[var(--sb-hover)]",
          isCollapsed && "justify-center px-0"
        ),
        children: [
          (0, import_primitives.renderMenuIcon)(item.icon, iconClasses, { strokeWidth: import_primitives.SIDEBAR_ICON_STROKE }),
          isCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: item.label }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarText, { className: (0, import_cn.cn)("flex-1 text-left", hasActiveChild && "font-[number:var(--sb-label-weight-active,600)] text-[color:var(--sb-accent-fg)]"), title: item.label, children: item.label }),
            item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarBadge.SidebarBadge, { badge: item.badge }),
            chevron ? chevron(isOpen) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarChevron, { open: isOpen })
          ] })
        ]
      }
    ),
    !isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        id: panelId,
        className: (0, import_cn.cn)("grid transition-[grid-template-rows,opacity] duration-[var(--sb-duration,260ms)] ease-[var(--sb-ease,ease-out)]", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "ml-[1.75rem] mt-1 space-y-1 pb-1", children: item.children?.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarMenuItem.SidebarMenuItem, { item: child, isCollapsed: false, isSubItem: true, onSelect }, child.id)) }) })
      }
    ),
    showFlyout && flyout && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarFlyout.SidebarFlyout, { label: item.label, items: item.children ?? [], top: flyout.top, left: flyout.left, onClose: closeFlyout, onSelect })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarMenuGroup
});
//# sourceMappingURL=sidebarMenuGroup.js.map