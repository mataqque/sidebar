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
var sidebarProvider_exports = {};
__export(sidebarProvider_exports, {
  DEFAULT_EXPAND_BREAKPOINT: () => DEFAULT_EXPAND_BREAKPOINT,
  SidebarProvider: () => SidebarProvider
});
module.exports = __toCommonJS(sidebarProvider_exports);
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_navigation = require("../adapters/navigation");
var import_sidebarContext = require("./sidebarContext");
const DEFAULT_EXPAND_BREAKPOINT = 1024;
function readPersisted(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? null : raw === "true";
  } catch {
    return null;
  }
}
function SidebarProvider({
  children,
  navigation = import_navigation.defaultNavigationAdapter,
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  persistKey,
  expandBreakpoint = DEFAULT_EXPAND_BREAKPOINT,
  chevron
}) {
  const isControlled = collapsed !== void 0;
  const [internalCollapsed, setInternalCollapsed] = (0, import_react.useState)(defaultCollapsed);
  const isCollapsed = isControlled ? collapsed : internalCollapsed;
  const [hasMounted, setHasMounted] = (0, import_react.useState)(false);
  const isResolved = isControlled || hasMounted;
  const currentPath = navigation.useCurrentPath();
  (0, import_react.useEffect)(() => {
    setHasMounted(true);
    if (isControlled) return;
    if (!window.matchMedia(`(min-width: ${expandBreakpoint}px)`).matches) {
      setInternalCollapsed(true);
      return;
    }
    if (!persistKey) return;
    const stored = readPersisted(persistKey);
    if (stored !== null) setInternalCollapsed(stored);
  }, [isControlled, persistKey, expandBreakpoint]);
  const setCollapsed = (0, import_react.useCallback)(
    (next) => {
      if (!isControlled) setInternalCollapsed(next);
      if (persistKey && !isControlled) {
        try {
          window.localStorage.setItem(persistKey, String(next));
        } catch {
        }
      }
      onCollapsedChange?.(next);
    },
    [isControlled, persistKey, onCollapsedChange]
  );
  (0, import_react.useEffect)(() => {
    if (isControlled || currentPath === null) return;
    if (window.matchMedia(`(min-width: ${expandBreakpoint}px)`).matches) return;
    setInternalCollapsed(true);
  }, [currentPath, isControlled, expandBreakpoint]);
  const value = (0, import_react.useMemo)(
    () => ({ isCollapsed, isResolved, setCollapsed, toggleCollapsed: () => setCollapsed(!isCollapsed), currentPath, navigation, chevron }),
    [isCollapsed, isResolved, setCollapsed, currentPath, navigation, chevron]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_sidebarContext.SidebarContextProvider, { value, children });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_EXPAND_BREAKPOINT,
  SidebarProvider
});
//# sourceMappingURL=sidebarProvider.js.map