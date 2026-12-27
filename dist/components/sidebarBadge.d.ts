import type { MenuBadge as MenuBadgeModel } from '../menu/types';
/**
 * Contador o etiqueta al final de una fila. `tabular-nums` mantiene el ancho
 * estable mientras el número cambia, y el mínimo es de un dígito: a `2rem` un
 * "3" quedaba flotando en el centro de una píldora vacía.
 */
export declare function SidebarBadge({ badge, className }: {
    badge: MenuBadgeModel;
    className?: string;
}): import("react").JSX.Element;
