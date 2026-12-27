import { type ReactNode } from 'react';
export interface SidebarScrollProps {
    children: ReactNode;
    className?: string;
    /** Ancho del thumb en px. */
    thumbWidth?: number;
    thumbClassName?: string;
    trackClassName?: string;
    /** Margen derecho del scrollbar respecto al contenedor. */
    offsetRight?: number;
    /** Margen vertical del scrollbar. */
    offsetY?: number;
    /** Espacio que el contenido deja libre a la derecha cuando hay scroll. Por defecto, el ancho del thumb más su margen a cada lado. */
    gutter?: number;
    /** Scroll suave en JS para el wheel y los saltos del track. */
    smooth?: boolean;
    smoothDuration?: number;
    contentClassName?: string;
}
/**
 * Contenedor con scrollbar propio, tematizado por tokens. Se incluye en la
 * librería porque el sidebar depende de él y arrastrarlo desde la app rompería la
 * autonomía del paquete.
 *
 * **La posición del thumb no pasa por el estado de React.** Antes cada evento de
 * scroll hacía `setState`, así que el thumb solo se movía cuando terminaba el
 * ciclo de render: medido, iba entre 3 y 4px por detrás del contenido en 52 de
 * cada 70 frames, y eso es exactamente lo que se ve como retraso. Ahora el
 * handler escribe el `transform` directamente sobre el nodo, dentro del mismo
 * frame en que llega el evento, así que el thumb y el contenido pintan juntos.
 *
 * El resto de la técnica va en la misma dirección: las medidas del contenedor se
 * cachean y solo se recalculan al redimensionar o mutar el contenido, de modo que
 * el camino de scroll lee únicamente `scrollTop`; y el movimiento va por
 * `transform` en vez de `top`, que dispararía layout en cada frame.
 *
 * **Por debajo de `lg` no hay barra, hay sombras.** En móvil el scroll es táctil
 * y el carril solo resta ancho a un rail que ya es estrecho, así que se oculta y
 * el contenido recupera su hueco. Lo que se pierde —saber que queda lista— lo
 * devuelven dos sombras en los extremos, que se encienden solo mientras queda
 * contenido en esa dirección. Son un fundido al color del panel, no una sombra
 * oscura: sobre el fondo del sidebar una franja negra se lee como un corte. Siguen el mismo camino que el thumb: escritura
 * directa en el nodo desde el handler de scroll.
 */
export declare function SidebarScroll({ children, className, thumbWidth, thumbClassName, trackClassName, offsetRight, offsetY, gutter, smooth, smoothDuration, contentClassName, }: SidebarScrollProps): import("react").JSX.Element;
