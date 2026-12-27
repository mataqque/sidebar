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
var index_exports = {};
__export(index_exports, {
  DEFAULT_ORDER: () => import_types.DEFAULT_ORDER,
  SIDEBAR_FOCUS_CLASS: () => import_primitives.SIDEBAR_FOCUS_CLASS,
  SIDEBAR_ICON_CLASS: () => import_primitives.SIDEBAR_ICON_CLASS,
  SIDEBAR_ICON_STROKE: () => import_primitives.SIDEBAR_ICON_STROKE,
  Sidebar: () => import_sidebar.Sidebar,
  SidebarBadge: () => import_sidebarBadge.SidebarBadge,
  SidebarChevron: () => import_primitives.SidebarChevron,
  SidebarEyebrow: () => import_primitives.SidebarEyebrow,
  SidebarFlyout: () => import_sidebarFlyout.SidebarFlyout,
  SidebarHeader: () => import_sidebarHeader.SidebarHeader,
  SidebarMenu: () => import_sidebarMenu.SidebarMenu,
  SidebarMenuGroup: () => import_sidebarMenuGroup.SidebarMenuGroup,
  SidebarMenuItem: () => import_sidebarMenuItem.SidebarMenuItem,
  SidebarProvider: () => import_sidebarProvider.SidebarProvider,
  SidebarScroll: () => import_sidebarScroll.SidebarScroll,
  SidebarSection: () => import_sidebarSection.SidebarSection,
  SidebarSeparator: () => import_primitives.SidebarSeparator,
  SidebarText: () => import_primitives.SidebarText,
  activePluginContributions: () => import_build.activePluginContributions,
  buildSidebarMenu: () => import_build.buildSidebarMenu,
  cn: () => import_cn.cn,
  defaultNavigationAdapter: () => import_navigation.defaultNavigationAdapter,
  findActiveGroupIds: () => import_active.findActiveGroupIds,
  isDivision: () => import_types.isDivision,
  isItemActive: () => import_active.isItemActive,
  renderMenuIcon: () => import_primitives.renderMenuIcon,
  themeToStyle: () => import_sidebarTheme.themeToStyle,
  useSidebar: () => import_sidebarContext.useSidebar
});
module.exports = __toCommonJS(index_exports);
var import_types = require("./menu/types");
var import_build = require("./menu/build");
var import_active = require("./menu/active");
var import_navigation = require("./adapters/navigation");
var import_sidebarProvider = require("./components/sidebarProvider");
var import_sidebarContext = require("./components/sidebarContext");
var import_sidebar = require("./components/sidebar");
var import_sidebarHeader = require("./components/sidebarHeader");
var import_sidebarMenu = require("./components/sidebarMenu");
var import_sidebarMenuItem = require("./components/sidebarMenuItem");
var import_sidebarMenuGroup = require("./components/sidebarMenuGroup");
var import_sidebarSection = require("./components/sidebarSection");
var import_sidebarFlyout = require("./components/sidebarFlyout");
var import_sidebarBadge = require("./components/sidebarBadge");
var import_sidebarScroll = require("./components/sidebarScroll");
var import_primitives = require("./components/primitives");
var import_sidebarTheme = require("./components/sidebarTheme");
var import_cn = require("./lib/cn");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_ORDER,
  SIDEBAR_FOCUS_CLASS,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_ICON_STROKE,
  Sidebar,
  SidebarBadge,
  SidebarChevron,
  SidebarEyebrow,
  SidebarFlyout,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuGroup,
  SidebarMenuItem,
  SidebarProvider,
  SidebarScroll,
  SidebarSection,
  SidebarSeparator,
  SidebarText,
  activePluginContributions,
  buildSidebarMenu,
  cn,
  defaultNavigationAdapter,
  findActiveGroupIds,
  isDivision,
  isItemActive,
  renderMenuIcon,
  themeToStyle,
  useSidebar
});
//# sourceMappingURL=index.js.map