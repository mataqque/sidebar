import type { ReactNode } from 'react';
interface SidebarSectionProps {
    label: string;
    isCollapsed: boolean;
    children: ReactNode;
}
/**
 * Encabezado de sección de nivel raíz: rotula y separa un bloque de items. No es
 * navegable ni colapsable. Colapsado sustituye el título por un filete —no hay
 * ancho para texto— pero el rótulo sigue disponible para lectores de pantalla.
 * Los items llegan ya renderizados como `children` desde `SidebarMenu`, que es
 * quien tiene el estado de apertura de los grupos.
 *
 * El ritmo es deliberadamente asimétrico: mucho aire por encima del rótulo, poco
 * por debajo, y filas casi pegadas dentro del bloque. Así la sección se lee como
 * un grupo y no como una lista uniforme de filas equidistantes.
 */
export declare function SidebarSection({ label, isCollapsed, children }: SidebarSectionProps): import("react").JSX.Element;
export {};
