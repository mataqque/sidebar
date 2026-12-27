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
var sidebarSection_exports = {};
__export(sidebarSection_exports, {
  SidebarSection: () => SidebarSection
});
module.exports = __toCommonJS(sidebarSection_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_primitives = require("./primitives");
function SidebarSection({ label, isCollapsed, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { role: "presentation", children: [
    isCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarSeparator, { className: "mx-auto my-2 w-6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: label })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_primitives.SidebarEyebrow, { className: "overflow-hidden text-ellipsis px-2.5 pb-1 pt-4", title: label, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "space-y-0.5", children })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarSection
});
//# sourceMappingURL=sidebarSection.js.map