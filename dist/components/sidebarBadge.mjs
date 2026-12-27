import { jsx } from "react/jsx-runtime";
import { cn } from "../lib/cn";
const badgeVariants = {
  primary: "bg-[var(--sb-badge-primary)]",
  danger: "bg-[var(--sb-badge-danger)]",
  success: "bg-[var(--sb-badge-success)]",
  warning: "bg-[var(--sb-badge-warning)]",
  neutral: "bg-[var(--sb-badge-neutral)]"
};
function SidebarBadge({ badge, className }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn(
        "flex h-5 min-w-[1.25rem] shrink-0 items-center justify-center rounded-full px-1.5 text-[0.6875rem] font-semibold tabular-nums leading-none text-[color:var(--sb-badge-fg)]",
        badgeVariants[badge.variant],
        className
      ),
      children: badge.text
    }
  );
}
export {
  SidebarBadge
};
//# sourceMappingURL=sidebarBadge.mjs.map