import { jsx } from "react/jsx-runtime";
import { cn } from "../lib/cn";
const SIDEBAR_ICON_CLASS = "h-[1.125rem] w-[1.125rem] shrink-0 text-[color:var(--sb-fg-muted)] group-hover/btn:text-[color:var(--sb-fg)] transition-colors duration-[var(--sb-duration-fast,130ms)]";
const SIDEBAR_FOCUS_CLASS = "outline-none focus-visible:bg-[var(--sb-focus-bg,rgba(125,130,145,0.22))]";
const SIDEBAR_ICON_STROKE = 2;
function SidebarChevron({ open = false, className }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      "aria-hidden": true,
      "data-sidebar-chevron": open ? "open" : "closed",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: SIDEBAR_ICON_STROKE,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: cn(
        "h-5 w-5 shrink-0 text-[color:var(--sb-fg-muted)]",
        // Gira al mismo ritmo que el acordeón que abre: a 130ms el chevron ya
        // había terminado cuando el panel iba por la mitad, y ese desfase es lo
        // que se lee como un salto seco en vez de como un despliegue.
        "transition-transform duration-[var(--sb-duration,260ms)] ease-[var(--sb-ease,ease-out)]",
        open && "rotate-180",
        className
      ),
      children: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" })
    }
  );
}
function renderMenuIcon(icon, className, attrs) {
  if (icon === void 0 || icon === null) return null;
  return typeof icon === "function" ? icon(className, attrs) : icon;
}
function SidebarText({ children, className, title }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn("block truncate text-[length:var(--sb-label-size,0.875rem)] font-[number:var(--sb-label-weight,500)] leading-5 text-[color:var(--sb-fg)]", className),
      title,
      children
    }
  );
}
function SidebarEyebrow({ children, className, title }) {
  return /* @__PURE__ */ jsx("span", { className: cn("block text-[length:var(--sb-section-size,0.5625rem)] font-semibold uppercase tracking-wider text-[color:var(--sb-fg-subtle)]", className), title, children });
}
function SidebarSeparator({ className }) {
  return /* @__PURE__ */ jsx("div", { role: "separator", className: cn("block h-px w-full shrink-0 bg-[var(--sb-separator)]", className) });
}
export {
  SIDEBAR_FOCUS_CLASS,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_ICON_STROKE,
  SidebarChevron,
  SidebarEyebrow,
  SidebarSeparator,
  SidebarText,
  renderMenuIcon
};
//# sourceMappingURL=primitives.mjs.map