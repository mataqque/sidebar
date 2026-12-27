"use client";
import { jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { cn } from "../lib/cn";
import { findActiveGroupIds } from "../menu/active";
import { isDivision } from "../menu/types";
import { SidebarMenuGroup } from "./sidebarMenuGroup";
import { SidebarMenuItem } from "./sidebarMenuItem";
import { SidebarScroll } from "./sidebarScroll";
import { SidebarSection } from "./sidebarSection";
import { useSidebar } from "./sidebarContext";
function hasActiveDescendant(item, activeGroupIds) {
  return activeGroupIds.includes(item.id);
}
function SidebarMenu({ items, className, label = "Navegaci\xF3n principal", onSelect }) {
  const { isCollapsed, currentPath } = useSidebar();
  const activeGroupIds = findActiveGroupIds(items, currentPath);
  const [openGroups, setOpenGroups] = useState(activeGroupIds);
  useEffect(() => {
    setOpenGroups(findActiveGroupIds(items, currentPath));
  }, [items, currentPath]);
  const toggleGroup = (id) => {
    setOpenGroups((previous) => previous.includes(id) ? previous.filter((groupId) => groupId !== id) : [...previous, id]);
  };
  const renderItem = (item) => item.children && item.children.length > 0 ? /* @__PURE__ */ jsx(
    SidebarMenuGroup,
    {
      item,
      isOpen: openGroups.includes(item.id),
      onToggle: () => toggleGroup(item.id),
      isCollapsed,
      hasActiveChild: hasActiveDescendant(item, activeGroupIds),
      onSelect
    },
    item.id
  ) : /* @__PURE__ */ jsx(SidebarMenuItem, { item, isCollapsed, onSelect }, item.id);
  return /* @__PURE__ */ jsx("nav", { "aria-label": label, className: cn("relative z-[1] h-full min-h-0 flex-1 overflow-hidden py-2", className), children: /* @__PURE__ */ jsx(SidebarScroll, { className: "h-full", thumbWidth: 2, offsetRight: 3, gutter: 4, children: /* @__PURE__ */ jsx("ul", { className: "space-y-0.5 px-2", children: items.map(
    (entry) => isDivision(entry) ? /* @__PURE__ */ jsx(SidebarSection, { label: entry.label, isCollapsed, children: entry.children.map(renderItem) }, entry.id) : renderItem(entry)
  ) }) }) });
}
export {
  SidebarMenu
};
//# sourceMappingURL=sidebarMenu.mjs.map