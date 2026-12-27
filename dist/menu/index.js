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
var menu_exports = {};
__export(menu_exports, {
  DEFAULT_ORDER: () => import_types.DEFAULT_ORDER,
  activePluginContributions: () => import_build.activePluginContributions,
  buildSidebarMenu: () => import_build.buildSidebarMenu,
  findActiveGroupIds: () => import_active.findActiveGroupIds,
  isDivision: () => import_types.isDivision,
  isItemActive: () => import_active.isItemActive
});
module.exports = __toCommonJS(menu_exports);
var import_types = require("./types");
var import_build = require("./build");
var import_active = require("./active");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_ORDER,
  activePluginContributions,
  buildSidebarMenu,
  findActiveGroupIds,
  isDivision,
  isItemActive
});
//# sourceMappingURL=index.js.map