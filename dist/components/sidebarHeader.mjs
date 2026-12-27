"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { cn } from "../lib/cn";
import { SIDEBAR_FOCUS_CLASS } from "./primitives";
import { useSidebar } from "./sidebarContext";
import { SquareArrowLeftEnter, SquareArrowRightExit } from "lucide-react";
function CollapseIcon({ collapsed }) {
  const Icon = collapsed ? SquareArrowRightExit : SquareArrowLeftEnter;
  return /* @__PURE__ */ jsx(Icon, { "aria-hidden": true, className: "w-4 aspect-square" });
}
function SidebarHeader({
  logo,
  className,
  collapseLabel = "Colapsar men\xFA",
  expandLabel = "Expandir men\xFA"
}) {
  const { isCollapsed, toggleCollapsed } = useSidebar();
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "flex h-14 shrink-0 items-center justify-between gap-2 px-2.5",
        className
      ),
      children: [
        !isCollapsed && /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1", children: logo }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: toggleCollapsed,
            "aria-label": isCollapsed ? expandLabel : collapseLabel,
            "aria-expanded": !isCollapsed,
            className: cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--sb-radius,0.5rem)] text-[color:var(--sb-fg-subtle)] transition-colors duration-[var(--sb-duration-fast,130ms)] hover:bg-[var(--sb-hover)] hover:text-[color:var(--sb-fg)]",
              SIDEBAR_FOCUS_CLASS,
              isCollapsed && "mx-auto"
            ),
            children: /* @__PURE__ */ jsx(CollapseIcon, { collapsed: isCollapsed })
          }
        )
      ]
    }
  );
}
export {
  SidebarHeader
};
//# sourceMappingURL=sidebarHeader.mjs.map