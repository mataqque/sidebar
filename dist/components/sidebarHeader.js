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
var sidebarHeader_exports = {};
__export(sidebarHeader_exports, {
  SidebarHeader: () => SidebarHeader
});
module.exports = __toCommonJS(sidebarHeader_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cn = require("../lib/cn");
var import_primitives = require("./primitives");
var import_sidebarContext = require("./sidebarContext");
var import_lucide_react = require("lucide-react");
function CollapseIcon({ collapsed }) {
  const Icon = collapsed ? import_lucide_react.SquareArrowRightExit : import_lucide_react.SquareArrowLeftEnter;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": true, className: "w-4 aspect-square" });
}
function SidebarHeader({
  logo,
  className,
  collapseLabel = "Colapsar men\xFA",
  expandLabel = "Expandir men\xFA"
}) {
  const { isCollapsed, toggleCollapsed } = (0, import_sidebarContext.useSidebar)();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: (0, import_cn.cn)(
        "flex h-14 shrink-0 items-center justify-between gap-2 px-2.5",
        className
      ),
      children: [
        !isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-w-0 flex-1", children: logo }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            onClick: toggleCollapsed,
            "aria-label": isCollapsed ? expandLabel : collapseLabel,
            "aria-expanded": !isCollapsed,
            className: (0, import_cn.cn)(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--sb-radius,0.5rem)] text-[color:var(--sb-fg-subtle)] transition-colors duration-[var(--sb-duration-fast,130ms)] hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-fg)]",
              import_primitives.SIDEBAR_FOCUS_CLASS,
              isCollapsed && "mx-auto"
            ),
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapseIcon, { collapsed: isCollapsed })
          }
        )
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarHeader
});
//# sourceMappingURL=sidebarHeader.js.map