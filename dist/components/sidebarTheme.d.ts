import type { CSSProperties } from 'react';
/**
 * Tokens sobreescribibles por instancia. Es un subconjunto deliberado de
 * `tokens.css`: los de uso frecuente. Cualquier otro token se redefine en CSS,
 * que sigue siendo el canal completo de theming.
 */
export type SidebarThemeToken = 'width' | 'widthCollapsed' | 'itemHeight' | 'subItemHeight' | 'radius' | 'duration' | 'durationFast' | 'labelSize' | 'labelWeight' | 'sectionSize' | 'surface' | 'border' | 'separator' | 'hover' | 'accent' | 'accentFg' | 'activeBg' | 'fg' | 'fgMuted' | 'fgSubtle' | 'focusBg';
export type SidebarTheme = Partial<Record<SidebarThemeToken, string>>;
/**
 * Traduce un `SidebarTheme` a variables CSS inline. Al aplicarse en el `<aside>`,
 * la cascada las hereda a todo el subárbol, así que dos sidebars en la misma
 * página pueden tener acentos distintos sin colisionar.
 */
export declare function themeToStyle(theme: SidebarTheme | undefined): CSSProperties | undefined;
