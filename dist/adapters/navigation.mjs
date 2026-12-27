"use client";
import { jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
function useLocationPathname() {
  const [path, setPath] = useState(null);
  useEffect(() => {
    const read = () => setPath(window.location.pathname);
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  return path;
}
const defaultNavigationAdapter = {
  Link: ({ href, children, ...rest }) => /* @__PURE__ */ jsx("a", { href, ...rest, children }),
  useCurrentPath: useLocationPathname
};
export {
  defaultNavigationAdapter
};
//# sourceMappingURL=navigation.mjs.map