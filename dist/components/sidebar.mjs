"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import { Fragment } from "react";
import { cn } from "../lib/cn";
import { SidebarSeparator } from "./primitives";
import { useSidebar } from "./sidebarContext";
import { SidebarHeader } from "./sidebarHeader";
import { SidebarMenu } from "./sidebarMenu";
import { themeToStyle } from "./sidebarTheme";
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
  const { isCollapsed, isResolved } = useSidebar();
  const sections = [
    { id: "header", node: header ?? /* @__PURE__ */ jsx(SidebarHeader, { logo }) },
    { id: "profile", node: profile },
    { id: "children", node: children },
    {
      id: "menu",
      node: items && items.length > 0 ? /* @__PURE__ */ jsx(SidebarMenu, { items, label: menuLabel, onSelect }) : void 0
    },
    { id: "footer", node: footer }
  ].filter(
    (section) => section.node !== void 0 && section.node !== null && section.node !== false
  );
  return /* @__PURE__ */ jsx(
    "aside",
    {
      "aria-label": label,
      "data-sidebar-root": true,
      "data-state": isCollapsed ? "collapsed" : "expanded",
      style: themeToStyle(theme),
      className: cn(
        "group/sidebar sticky top-0 z-40 h-[100dvh] shrink-0",
        "transition-[width] duration-[var(--sb-duration,260ms)]",
        // Hueco reservado en el layout. Por debajo de `lg` es siempre el rail:
        // el panel expandido se superpone en vez de estrujar el contenido.
        "w-[var(--sb-width-collapsed)]",
        isCollapsed ? "lg:w-[var(--sb-width-collapsed)]" : "lg:w-[var(--sb-width)]",
        className
      ),
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: cn(
            "absolute inset-y-0 left-0 flex flex-col ",
            "bg-[var(--sb-surface)]",
            "transition-[width] duration-[var(--sb-duration,260ms)]",
            panelWidthClasses(isCollapsed, isResolved)
          ),
          children: [
            /* @__PURE__ */ jsx(
              "span",
              {
                "aria-hidden": true,
                className: "pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-[var(--sb-border)]"
              }
            ),
            sections.map((section, index) => {
              const hasSeparator = index > 0 && (section.id === "menu" || section.id === "footer");
              return /* @__PURE__ */ jsxs(Fragment, { children: [
                hasSeparator && /* @__PURE__ */ jsx(SidebarSeparator, {}),
                index > 0 && !hasSeparator && /* @__PURE__ */ jsx(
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
export {
  Sidebar
};
//# sourceMappingURL=sidebar.mjs.map