"use strict";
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
var sidebarTheme_exports = {};
__export(sidebarTheme_exports, {
  themeToStyle: () => themeToStyle
});
module.exports = __toCommonJS(sidebarTheme_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  themeToStyle
});
//# sourceMappingURL=sidebarTheme.js.map