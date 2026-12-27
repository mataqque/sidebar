import { DEFAULT_ORDER, isDivision } from "./types";
function byOrder(a, b) {
  return (a.order ?? DEFAULT_ORDER) - (b.order ?? DEFAULT_ORDER);
}
function cloneItem(item) {
  return { ...item, children: item.children ? item.children.map(cloneItem) : void 0 };
}
function cloneNode(node) {
  return isDivision(node) ? { ...node, children: node.children.map(cloneItem) } : cloneItem(node);
}
function indexById(nodes, map) {
  for (const node of nodes) {
    map.set(node.id, node);
    indexById(node.children ?? [], map);
  }
}
function pruneItems(items) {
  const kept = [];
  for (const item of items) {
    if (item.hidden) continue;
    if (!item.children) {
      kept.push(item);
      continue;
    }
    const children = pruneItems(item.children);
    if (children.length === 0 && !item.href) continue;
    kept.push({ ...item, children: children.length > 0 ? children : void 0 });
  }
  return kept;
}
function sortItems(items) {
  return [...items].map((item) => item.children ? { ...item, children: sortItems(item.children) } : item).sort(byOrder);
}
function normalizeRoots(nodes) {
  const kept = [];
  for (const node of nodes) {
    if (node.hidden) continue;
    if (isDivision(node)) {
      const children = sortItems(pruneItems(node.children));
      if (children.length === 0) continue;
      kept.push({ ...node, children });
      continue;
    }
    const [item] = pruneItems([node]);
    if (!item) continue;
    kept.push(item.children ? { ...item, children: sortItems(item.children) } : item);
  }
  return kept.sort(byOrder);
}
function buildSidebarMenu(contributions, onWarn) {
  const roots = [];
  const injections = [];
  for (const contribution of contributions) {
    if (!contribution.groupId) {
      roots.push(cloneNode(contribution.item));
      continue;
    }
    if (isDivision(contribution.item)) {
      onWarn?.(`una divisi\xF3n ("${contribution.item.id}") no puede inyectarse con groupId; se omite.`);
      continue;
    }
    injections.push({ groupId: contribution.groupId, item: contribution.item });
  }
  const byId = /* @__PURE__ */ new Map();
  indexById(roots, byId);
  for (const { groupId, item } of injections) {
    const parent = byId.get(groupId);
    if (!parent) {
      onWarn?.(`groupId "${groupId}" inexistente; se omite "${item.id}".`);
      continue;
    }
    const child = cloneItem(item);
    parent.children = [...parent.children ?? [], child];
    indexById([child], byId);
  }
  return normalizeRoots(roots);
}
function activePluginContributions(plugins, options = {}) {
  const { isDev = true, canUse } = options;
  return plugins.filter((plugin) => !(plugin.devOnly && !isDev)).filter((plugin) => canUse?.(plugin) ?? true).map((plugin) => plugin.sidebar);
}
export {
  activePluginContributions,
  buildSidebarMenu
};
//# sourceMappingURL=build.mjs.map