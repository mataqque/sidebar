"use client";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../lib/cn";
import { SidebarBadge } from "./sidebarBadge";
import { renderMenuIcon, SidebarChevron, SidebarText, SIDEBAR_FOCUS_CLASS, SIDEBAR_ICON_STROKE } from "./primitives";
import { SidebarFlyout } from "./sidebarFlyout";
import { SidebarMenuItem } from "./sidebarMenuItem";
import { useSidebar } from "./sidebarContext";
function SidebarMenuGroup({ item, isOpen, onToggle, isCollapsed, hasActiveChild, onSelect }) {
  const { chevron } = useSidebar();
  const buttonRef = useRef(null);
  const [flyout, setFlyout] = useState(null);
  const showFlyout = isCollapsed && isOpen && flyout !== null;
  const panelId = `sb-group-${item.id}`;
  const iconClasses = cn(
    "h-[1.125rem] w-[1.125rem] shrink-0 transition-colors duration-[var(--sb-duration-fast,130ms)]",
    hasActiveChild ? "text-[color:var(--sb-accent)]" : "text-[color:var(--sb-fg-muted)] group-hover/btn:text-[color:var(--sb-fg)]"
  );
  const dismissFlyout = useCallback(() => {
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
  const closeFlyout = useCallback(() => {
    dismissFlyout();
    buttonRef.current?.focus();
  }, [dismissFlyout]);
  useEffect(() => {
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
  return /* @__PURE__ */ jsxs("li", { children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        ref: buttonRef,
        type: "button",
        onClick: handleClick,
        "aria-expanded": isOpen,
        "aria-controls": isCollapsed ? void 0 : panelId,
        title: isCollapsed ? item.label : void 0,
        className: cn(
          "group/btn relative flex w-full items-center gap-2.5 rounded-[var(--sb-radius,0.5rem)] px-2.5",
          "h-[var(--sb-item-height,2.5rem)] transition-colors duration-[var(--sb-duration-fast,130ms)]",
          SIDEBAR_FOCUS_CLASS,
          hasActiveChild ? "bg-[var(--sb-active-bg)]" : "hover:bg-[var(--sb-hover)]",
          isCollapsed && "justify-center px-0"
        ),
        children: [
          renderMenuIcon(item.icon, iconClasses, { strokeWidth: SIDEBAR_ICON_STROKE }),
          isCollapsed ? /* @__PURE__ */ jsx("span", { className: "sr-only", children: item.label }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(SidebarText, { className: cn("flex-1 text-left", hasActiveChild && "font-[number:var(--sb-label-weight-active,600)] text-[color:var(--sb-accent-fg)]"), title: item.label, children: item.label }),
            item.badge && /* @__PURE__ */ jsx(SidebarBadge, { badge: item.badge }),
            chevron ? chevron(isOpen) : /* @__PURE__ */ jsx(SidebarChevron, { open: isOpen })
          ] })
        ]
      }
    ),
    !isCollapsed && /* @__PURE__ */ jsx(
      "div",
      {
        id: panelId,
        className: cn("grid transition-[grid-template-rows,opacity] duration-[var(--sb-duration,260ms)] ease-[var(--sb-ease,ease-out)]", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"),
        children: /* @__PURE__ */ jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsx("ul", { className: "ml-[1.75rem] mt-1 space-y-1 pb-1", children: item.children?.map((child) => /* @__PURE__ */ jsx(SidebarMenuItem, { item: child, isCollapsed: false, isSubItem: true, onSelect }, child.id)) }) })
      }
    ),
    showFlyout && flyout && /* @__PURE__ */ jsx(SidebarFlyout, { label: item.label, items: item.children ?? [], top: flyout.top, left: flyout.left, onClose: closeFlyout, onSelect })
  ] });
}
export {
  SidebarMenuGroup
};
//# sourceMappingURL=sidebarMenuGroup.mjs.map