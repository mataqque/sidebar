"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { SidebarEyebrow, SidebarSeparator } from "./primitives";
function SidebarSection({ label, isCollapsed, children }) {
  return /* @__PURE__ */ jsxs("li", { role: "presentation", children: [
    isCollapsed ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(SidebarSeparator, { className: "mx-auto my-2 w-6" }),
      /* @__PURE__ */ jsx("span", { className: "sr-only", children: label })
    ] }) : /* @__PURE__ */ jsx(SidebarEyebrow, { className: "overflow-hidden text-ellipsis px-2.5 pb-1 pt-4", title: label, children: label }),
    /* @__PURE__ */ jsx("ul", { className: "space-y-0.5", children })
  ] });
}
export {
  SidebarSection
};
//# sourceMappingURL=sidebarSection.mjs.map