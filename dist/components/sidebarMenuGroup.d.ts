import type { MenuItem } from '../menu/types';
interface SidebarMenuGroupProps {
    item: MenuItem;
    isOpen: boolean;
    onToggle: () => void;
    isCollapsed: boolean;
    /** `true` si la ruta actual cae dentro del grupo (aunque esté cerrado). */
    hasActiveChild: boolean;
    onSelect?: (item: MenuItem) => void;
}
/**
 * Contenedor colapsable. Expandido es un acordeón inline; colapsado ancla un
 * flyout al lado del botón, porque un acordeón dentro del rail no cabe.
 *
 * Abierto y activo son estados distintos y se dicen distinto: abrir solo gira el
 * chevron, y el acento queda reservado a que la ruta actual esté dentro. Teñir
 * también al abrir hacía que cualquier grupo desplegado se leyera como activo.
 */
export declare function SidebarMenuGroup({ item, isOpen, onToggle, isCollapsed, hasActiveChild, onSelect }: SidebarMenuGroupProps): import("react").JSX.Element;
export {};
