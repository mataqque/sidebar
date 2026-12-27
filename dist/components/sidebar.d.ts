import { type ReactNode } from "react";
import type { MenuChild, MenuItem } from "../menu/types";
import { type SidebarTheme } from "./sidebarTheme";
export interface SidebarProps {
    /** Árbol del menú, normalmente salida de `buildSidebarMenu`. */
    items?: readonly MenuChild[];
    /** Marca mostrada en la cabecera por defecto. Ignorado si pasas `header`. */
    logo?: ReactNode;
    /** Sustituye la cabecera completa (incluido el botón de colapso). */
    header?: ReactNode;
    /** Bloque de identidad del usuario. La librería no conoce tu modelo de sesión. */
    profile?: ReactNode;
    /** Bloque libre entre el perfil y el menú (selector de tenant, buscador…). */
    children?: ReactNode;
    footer?: ReactNode;
    /** Sobreescribe tokens solo para esta instancia. */
    theme?: SidebarTheme;
    className?: string;
    /** Nombre accesible del landmark. */
    label?: string;
    menuLabel?: string;
    /** Se invoca al activar un item de menú sin `href`. */
    onSelect?: (item: MenuItem) => void;
}
/**
 * Panel lateral del dashboard.
 *
 * La composición es por **slots**: la librería aporta la estructura, el colapso y
 * el menú; el perfil, la marca y los bloques propios los inyecta cada proyecto. Así
 * el mismo paquete sirve a apps con modelos de sesión y de tenant distintos sin que
 * ninguno de esos conceptos entre en la librería.
 *
 * Expone su estado como `data-state` sobre el grupo `sidebar`, de modo que el
 * contenido inyectado pueda reaccionar al colapso solo con clases:
 * `group-data-[state=expanded]/sidebar:flex`.
 *
 * **El rail nunca desaparece.** Son dos cajas: el `<aside>` reserva el hueco en el
 * layout y el panel interior es lo que se ve. Por encima de `lg` van acompasados,
 * así que expandir ensancha la columna; por debajo el hueco se queda en el ancho
 * colapsado y solo crece el panel, superponiéndose al contenido. En ambos casos el
 * ancho anima desde `--sb-width-collapsed` y vuelve a él: nunca hay un panel que
 * entre desde fuera de la pantalla ni una franja de anchos sin sidebar visible.
 *
 * Precondición: se renderiza dentro de un `<SidebarProvider>`.
 */
export declare function Sidebar({ items, logo, header, profile, children, footer, theme, className, label, menuLabel, onSelect, }: SidebarProps): import("react").JSX.Element;
