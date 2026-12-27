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
var sidebar_exports = {};
__export(sidebar_exports, {
  Sidebar: () => Sidebar
});
module.exports = __toCommonJS(sidebar_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_cn = require("../lib/cn");
var import_primitives = require("./primitives");
var import_sidebarContext = require("./sidebarContext");
var import_sidebarHeader = require("./sidebarHeader");
var import_sidebarMenu = require("./sidebarMenu");
var import_sidebarTheme = require("./sidebarTheme");
function panelWidthClasses(isCollapsed, isResolved) {
  if (isCollapsed) return "w-[var(--sb-width-collapsed)]";
  if (!isResolved) {
    return "w-[var(--sb-width-collapsed)] overflow-hidden lg:w-[var(--sb-width)] lg:overflow-visible";
  }
  return "w-[var(--sb-width)] max-w-[85vw] shadow-[var(--sb-flyout-shadow)] lg:max-w-none lg:shadow-none";
}
function Sidebar({
  items,
  logo,
  header,
  profile,
  children,
  footer,
  theme,
  className,
  label = "Men\xFA lateral",
  menuLabel,
  onSelect
}) {
  const { isCollapsed, isResolved } = (0, import_sidebarContext.useSidebar)();
  const sections = [
    { id: "header", node: header ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarHeader.SidebarHeader, { logo }) },
    { id: "profile", node: profile },
    { id: "children", node: children },
    {
      id: "menu",
      node: items && items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarMenu.SidebarMenu, { items, label: menuLabel, onSelect }) : void 0
    },
    { id: "footer", node: footer }
  ].filter(
    (section) => section.node !== void 0 && section.node !== null && section.node !== false
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "aside",
    {
      "aria-label": label,
      "data-sidebar-root": true,
      "data-state": isCollapsed ? "collapsed" : "expanded",
      style: (0, import_sidebarTheme.themeToStyle)(theme),
      className: (0, import_cn.cn)(
        "group/sidebar sticky top-0 z-40 h-[100dvh] shrink-0",
        "transition-[width] duration-[var(--sb-duration,260ms)]",
        // Hueco reservado en el layout. Por debajo de `lg` es siempre el rail:
        // el panel expandido se superpone en vez de estrujar el contenido.
        "w-[var(--sb-width-collapsed)]",
        isCollapsed ? "lg:w-[var(--sb-width-collapsed)]" : "lg:w-[var(--sb-width)]",
        className
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          className: (0, import_cn.cn)(
            "absolute inset-y-0 left-0 flex flex-col ",
            "bg-[var(--sb-surface)]",
            "transition-[width] duration-[var(--sb-duration,260ms)]",
            panelWidthClasses(isCollapsed, isResolved)
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "span",
              {
                "aria-hidden": true,
                className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-[var(--sb-border)]"
              }
            ),
            sections.map((section, index) => {
              const hasSeparator = index > 0 && (section.id === "menu" || section.id === "footer");
              return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
                hasSeparator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarSeparator, {}),
                index > 0 && !hasSeparator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "div",
                  {
                    "aria-hidden": true,
                    className: "h-[1px] shrink-0 bg-[var(--sb-separator)]"
                  }
                ),
                section.node
              ] }, section.id);
            })
          ]
        }
      )
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Sidebar
});
//# sourceMappingURL=sidebar.js.map