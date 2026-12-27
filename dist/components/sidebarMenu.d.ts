import { type MenuChild, type MenuItem } from '../menu/types';
export interface SidebarMenuProps {
    items: readonly MenuChild[];
    className?: string;
    /** Nombre accesible del `<nav>`. */
    label?: string;
    /** Se invoca al activar un item sin `href`. */
    onSelect?: (item: MenuItem) => void;
}
/**
 * Renderiza el árbol del menú y posee el estado de apertura de los grupos.
 *
 * Los grupos que contienen la ruta actual se abren solos: entrar por URL directa a
 * una sub-ruta dejaba antes el item activo escondido dentro de un acordeón cerrado.
 * La sincronización es por `currentPath`, no un merge acumulativo, para que lo que
 * el usuario abra o cierre a mano no se revierta en el siguiente render.
 */
export declare function SidebarMenu({ items, className, label, onSelect }: SidebarMenuProps): import("react").JSX.Element;
