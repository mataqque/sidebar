import type { MenuItem } from '../menu/types';
interface SidebarMenuItemProps {
    item: MenuItem;
    isCollapsed: boolean;
    isSubItem?: boolean;
    /** Se invoca al activar un item **sin** `href` (acción, no navegación). */
    onSelect?: (item: MenuItem) => void;
}
/**
 * Hoja del menú: un link (`href`) o un botón de acción. Ambos comparten la misma
 * fila visual, pero el contenedor interactivo se rinde una sola vez —el `<a>` o el
 * `<button>` **son** la fila— para no duplicar padding ni alto.
 *
 * El estado activo se dice con la fila entera (fondo teñido + icono y label en
 * acento + un peso más), no con un filete lateral de color: el filete competía
 * con la guía del acordeón, se desalineaba en los sub-items —que ya van
 * indentados— y desaparecía justo cuando más falta hace, con el panel colapsado.
 */
export declare function SidebarMenuItem({ item, isCollapsed, isSubItem, onSelect }: SidebarMenuItemProps): import("react").JSX.Element;
export {};
