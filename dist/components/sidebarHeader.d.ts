import type { ReactNode } from "react";
export interface SidebarHeaderProps {
    /** Marca del proyecto. Se oculta al colapsar para dejar sitio al botón. */
    logo?: ReactNode;
    className?: string;
    collapseLabel?: string;
    expandLabel?: string;
}
/**
 * Cabecera: marca + botón de colapso. El logo entra como slot para que la
 * librería no conozca el sistema de assets de cada proyecto.
 *
 * El alto es fijo y el aire lo pone el padding horizontal; antes convivían un
 * `h-4rem` y un `py-6` que pedían 3rem de padding vertical dentro de esos 4rem,
 * así que el segundo no llegaba a aplicarse nunca.
 */
export declare function SidebarHeader({ logo, className, collapseLabel, expandLabel, }: SidebarHeaderProps): import("react").JSX.Element;
