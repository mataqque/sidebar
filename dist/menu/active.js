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
var active_exports = {};
__export(active_exports, {
  findActiveGroupIds: () => findActiveGroupIds,
  isItemActive: () => isItemActive
});
module.exports = __toCommonJS(active_exports);
var import_types = require("./types");
function isItemActive(item, currentPath) {
  if (!item.href || currentPath === null) return false;
  if (currentPath === item.href) return true;
  if (item.match === "exact" || item.href === "/") return false;
  const prefix = item.href.endsWith("/") ? item.href : `${item.href}/`;
  return currentPath.startsWith(prefix);
}
function containsActive(item, currentPath) {
  return isItemActive(item, currentPath) || (item.children?.some((child) => containsActive(child, currentPath)) ?? false);
}
function findActiveGroupIds(nodes, currentPath) {
  if (currentPath === null) return [];
  const ids = [];
  const walkItem = (item) => {
    if (!item.children || item.children.length === 0) return;
    if (item.children.some((child) => containsActive(child, currentPath))) ids.push(item.id);
    item.children.forEach(walkItem);
  };
  for (const node of nodes) {
    if ((0, import_types.isDivision)(node)) node.children.forEach(walkItem);
    else walkItem(node);
  }
  return ids;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  findActiveGroupIds,
  isItemActive
});
//# sourceMappingURL=active.js.map