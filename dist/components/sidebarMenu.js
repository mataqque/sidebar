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
var sidebarMenu_exports = {};
__export(sidebarMenu_exports, {
  SidebarMenu: () => SidebarMenu
});
module.exports = __toCommonJS(sidebarMenu_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_cn = require("../lib/cn");
var import_active = require("../menu/active");
var import_types = require("../menu/types");
var import_sidebarMenuGroup = require("./sidebarMenuGroup");
var import_sidebarMenuItem = require("./sidebarMenuItem");
var import_sidebarScroll = require("./sidebarScroll");
var import_sidebarSection = require("./sidebarSection");
var import_sidebarContext = require("./sidebarContext");
function hasActiveDescendant(item, activeGroupIds) {
  return activeGroupIds.includes(item.id);
}
function SidebarMenu({ items, className, label = "Navegaci\xF3n principal", onSelect }) {
  const { isCollapsed, currentPath } = (0, import_sidebarContext.useSidebar)();
  const activeGroupIds = (0, import_active.findActiveGroupIds)(items, currentPath);
  const [openGroups, setOpenGroups] = (0, import_react.useState)(activeGroupIds);
  (0, import_react.useEffect)(() => {
    setOpenGroups((0, import_active.findActiveGroupIds)(items, currentPath));
  }, [items, currentPath]);
  const toggleGroup = (id) => {
    setOpenGroups((previous) => previous.includes(id) ? previous.filter((groupId) => groupId !== id) : [...previous, id]);
  };
  const renderItem = (item) => item.children && item.children.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    import_sidebarMenuGroup.SidebarMenuGroup,
    {
      item,
      isOpen: openGroups.includes(item.id),
      onToggle: () => toggleGroup(item.id),
      isCollapsed,
      hasActiveChild: hasActiveDescendant(item, activeGroupIds),
      onSelect
    },
    item.id
  ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarMenuItem.SidebarMenuItem, { item, isCollapsed, onSelect }, item.id);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": label, className: (0, import_cn.cn)("relative z-[1] h-full min-h-0 flex-1 overflow-hidden py-2", className), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarScroll.SidebarScroll, { className: "h-full", thumbWidth: 2, offsetRight: 3, gutter: 4, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "space-y-0.5 px-2", children: items.map(
    (entry) => (0, import_types.isDivision)(entry) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarSection.SidebarSection, { label: entry.label, isCollapsed, children: entry.children.map(renderItem) }, entry.id) : renderItem(entry)
  ) }) }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SidebarMenu
});
//# sourceMappingURL=sidebarMenu.js.map