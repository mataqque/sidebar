import { isDivision } from "./types";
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
    if (isDivision(node)) node.children.forEach(walkItem);
    else walkItem(node);
  }
  return ids;
}
export {
  findActiveGroupIds,
  isItemActive
};
//# sourceMappingURL=active.mjs.map