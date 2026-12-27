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
var sidebarBadge_exports = {};
__export(sidebarBadge_exports, {
  SidebarBadge: () => SidebarBadge
});
module.exports = __toCommonJS(sidebarBadge_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_cn = require("../lib/cn");
const badgeVariants = {
  primary: "bg-[var(--sb-badge-primary)]",
  danger: "bg-[var(--sb-badge-danger)]",
  success: "bg-[var(--sb-badge-success)]",
  warning: "bg-[var(--sb-badge-warning)]",
  neutral: "bg-[var(--sb-badge-neutral)]"
};
function SidebarBadge({ badge, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "span",
    {
      className: (0, import_cn.cn)(
        "flex h-5 min-w-[1.25rem] shrink-0 items-center justify-center rounded-full px-1.5 text-[0.6875rem] font-semibold tabular-nums leading-none text-[color:var(--sb-badge-fg)]",
        badgeVariants[badge.variant],
        className
      ),
      children: badge.text
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarBadge
});
//# sourceMappingURL=sidebarBadge.js.map