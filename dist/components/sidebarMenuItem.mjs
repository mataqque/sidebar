"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { cn } from "../lib/cn";
import { isItemActive } from "../menu/active";
import { SidebarBadge } from "./sidebarBadge";
import { renderMenuIcon, SidebarText, SIDEBAR_FOCUS_CLASS, SIDEBAR_ICON_STROKE } from "./primitives";
import { useSidebar } from "./sidebarContext";
function SidebarMenuItem({ item, isCollapsed, isSubItem = false, onSelect }) {
  const { currentPath, navigation } = useSidebar();
  const isActive = isItemActive(item, currentPath);
  const iconClasses = cn(
    "shrink-0 transition-colors duration-[var(--sb-duration-fast,130ms)]",
    isSubItem ? "h-4 w-4" : "h-[1.125rem] w-[1.125rem]",
    isActive ? "text-[color:var(--sb-accent)]" : "text-[color:var(--sb-fg-muted)] group-hover/btn:text-[color:var(--sb-fg)]"
  );
  const rowClasses = cn(
    "group/btn group/sidebarlink relative flex w-full items-center gap-2.5 rounded-[var(--sb-radius,0.5rem)] px-2.5",
    "transition-colors duration-[var(--sb-duration-fast,130ms)]",
    SIDEBAR_FOCUS_CLASS,
    isSubItem ? "h-[var(--sb-subitem-height,2.25rem)]" : "h-[var(--sb-item-height,2.5rem)]",
    isActive ? "bg-[var(--sb-active-bg)]" : "hover:bg-[var(--sb-hover)]",
    isCollapsed && "justify-center px-0"
  );
  const row = /* @__PURE__ */ jsxs(Fragment, { children: [
    isSubItem && isActive && /* @__PURE__ */ jsx("span", { "aria-hidden": true, className: "absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-[var(--sb-accent)]" }),
    renderMenuIcon(item.icon, iconClasses, { strokeWidth: SIDEBAR_ICON_STROKE }),
    !isCollapsed && /* @__PURE__ */ jsx(
      SidebarText,
      {
        className: cn("flex-1 text-left", isActive && "font-[number:var(--sb-label-weight-active,600)] text-[color:var(--sb-accent-fg)]"),
        title: item.label,
        children: item.label
      }
    ),
    !isCollapsed && item.badge && /* @__PURE__ */ jsx(SidebarBadge, { badge: item.badge }),
    isCollapsed && /* @__PURE__ */ jsx("span", { className: "sr-only", children: item.label })
  ] });
  if (item.href) {
    const { Link } = navigation;
    return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { href: item.href, className: rowClasses, "aria-current": isActive ? "page" : void 0, title: isCollapsed ? item.label : void 0, children: row }) });
  }
  return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", className: rowClasses, onClick: () => onSelect?.(item), title: isCollapsed ? item.label : void 0, children: row }) });
}
export {
  SidebarMenuItem
};
//# sourceMappingURL=sidebarMenuItem.mjs.map