const TOKEN_VARS = {
  width: "--sb-width",
  widthCollapsed: "--sb-width-collapsed",
  itemHeight: "--sb-item-height",
  subItemHeight: "--sb-subitem-height",
  radius: "--sb-radius",
  duration: "--sb-duration",
  durationFast: "--sb-duration-fast",
  labelSize: "--sb-label-size",
  labelWeight: "--sb-label-weight",
  sectionSize: "--sb-section-size",
  surface: "--sb-surface",
  border: "--sb-border",
  separator: "--sb-separator",
  hover: "--sb-hover",
  accent: "--sb-accent",
  accentFg: "--sb-accent-fg",
  activeBg: "--sb-active-bg",
  fg: "--sb-fg",
  fgMuted: "--sb-fg-muted",
  fgSubtle: "--sb-fg-subtle",
  focusBg: "--sb-focus-bg"
};
function themeToStyle(theme) {
  if (!theme) return void 0;
  const style = {};
  for (const [token, value] of Object.entries(theme)) {
    if (value !== void 0) style[TOKEN_VARS[token]] = value;
  }
  return style;
}
export {
  themeToStyle
};
//# sourceMappingURL=sidebarTheme.mjs.map