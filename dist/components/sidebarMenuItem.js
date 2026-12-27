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
var sidebarMenuItem_exports = {};
__export(sidebarMenuItem_exports, {
  SidebarMenuItem: () => SidebarMenuItem
});
module.exports = __toCommonJS(sidebarMenuItem_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cn = require("../lib/cn");
var import_active = require("../menu/active");
var import_sidebarBadge = require("./sidebarBadge");
var import_primitives = require("./primitives");
var import_sidebarContext = require("./sidebarContext");
function SidebarMenuItem({ item, isCollapsed, isSubItem = false, onSelect }) {
  const { currentPath, navigation } = (0, import_sidebarContext.useSidebar)();
  const isActive = (0, import_active.isItemActive)(item, currentPath);
  const iconClasses = (0, import_cn.cn)(
    "shrink-0 transition-colors duration-[var(--sb-duration-fast,130ms)]",
    isSubItem ? "h-4 w-4" : "h-[1.125rem] w-[1.125rem]",
    isActive ? "text-[color:var(--sb-accent)]" : "text-[color:var(--sb-fg-muted)] group-hover/btn:text-[color:var(--sb-fg)]"
  );
  const rowClasses = (0, import_cn.cn)(
    "group/btn group/sidebarlink relative flex w-full items-center gap-2.5 rounded-[var(--sb-radius,0.5rem)] px-2.5",
    "transition-colors duration-[var(--sb-duration-fast,130ms)]",
    import_primitives.SIDEBAR_FOCUS_CLASS,
    isSubItem ? "h-[var(--sb-subitem-height,2.25rem)]" : "h-[var(--sb-item-height,2.5rem)]",
    isActive ? "bg-[var(--sb-active-bg)]" : "hover:bg-[var(--sb-hover)]",
    isCollapsed && "justify-center px-0"
  );
  const row = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    isSubItem && isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": true, className: "absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-[var(--sb-accent)]" }),
    (0, import_primitives.renderMenuIcon)(item.icon, iconClasses, { strokeWidth: import_primitives.SIDEBAR_ICON_STROKE }),
    !isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_primitives.SidebarText,
      {
        className: (0, import_cn.cn)("flex-1 text-left", isActive && "font-[number:var(--sb-label-weight-active,600)] text-[color:var(--sb-accent-fg)]"),
        title: item.label,
        children: item.label
      }
    ),
    !isCollapsed && item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarBadge.SidebarBadge, { badge: item.badge }),
    isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: item.label })
  ] });
  if (item.href) {
    const { Link } = navigation;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { href: item.href, className: rowClasses, "aria-current": isActive ? "page" : void 0, title: isCollapsed ? item.label : void 0, children: row }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: rowClasses, onClick: () => onSelect?.(item), title: isCollapsed ? item.label : void 0, children: row }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarMenuItem
});
//# sourceMappingURL=sidebarMenuItem.js.map