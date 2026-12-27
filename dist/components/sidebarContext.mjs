"use client";
import { createContext, useContext } from "react";
const SidebarContext = createContext(void 0);
const SidebarContextProvider = SidebarContext.Provider;
function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar debe usarse dentro de <SidebarProvider>.");
  }
  return context;
}
export {
  SidebarContextProvider,
  useSidebar
};
//# sourceMappingURL=sidebarContext.mjs.map