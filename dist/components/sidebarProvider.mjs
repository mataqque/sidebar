"use client";
import { jsx } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useState } from "react";
import { defaultNavigationAdapter } from "../adapters/navigation";
import { SidebarContextProvider } from "./sidebarContext";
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
  navigation = defaultNavigationAdapter,
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  persistKey,
  expandBreakpoint = DEFAULT_EXPAND_BREAKPOINT,
  chevron
}) {
  const isControlled = collapsed !== void 0;
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isCollapsed = isControlled ? collapsed : internalCollapsed;
  const [hasMounted, setHasMounted] = useState(false);
  const isResolved = isControlled || hasMounted;
  const currentPath = navigation.useCurrentPath();
  useEffect(() => {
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
  const setCollapsed = useCallback(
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
  useEffect(() => {
    if (isControlled || currentPath === null) return;
    if (window.matchMedia(`(min-width: ${expandBreakpoint}px)`).matches) return;
    setInternalCollapsed(true);
  }, [currentPath, isControlled, expandBreakpoint]);
  const value = useMemo(
    () => ({ isCollapsed, isResolved, setCollapsed, toggleCollapsed: () => setCollapsed(!isCollapsed), currentPath, navigation, chevron }),
    [isCollapsed, isResolved, setCollapsed, currentPath, navigation, chevron]
  );
  return /* @__PURE__ */ jsx(SidebarContextProvider, { value, children });
}
export {
  DEFAULT_EXPAND_BREAKPOINT,
  SidebarProvider
};
//# sourceMappingURL=sidebarProvider.mjs.map