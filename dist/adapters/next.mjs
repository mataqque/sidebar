"use client";
import { jsx } from "react/jsx-runtime";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
const nextNavigationAdapter = {
  Link: ({ href, children, ...rest }) => /* @__PURE__ */ jsx(NextLink, { href, ...rest, children }),
  useCurrentPath: usePathname
};
export {
  nextNavigationAdapter
};
//# sourceMappingURL=next.mjs.map