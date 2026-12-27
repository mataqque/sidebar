export type EasingFn = (t: number) => number;
/** Easing por defecto: arranque y frenado suaves (cubic in-out). */
export declare const easeInOutCubic: EasingFn;
interface SmoothScrollOptions {
    /** Duración de la animación en ms. <= 0 salta directo al destino. */
    duration?: number;
    easing?: EasingFn;
}
/**
 * Equivalente en JS a `scroll-behavior: smooth` para el scroll vertical
 * programático de un elemento. Anima `scrollTop` con requestAnimationFrame +
 * easing en lugar de depender de la API nativa (que no es consistente en todos
 * los navegadores ni aplica al wheel).
 *
 * Precondición: `element` es un contenedor con scroll vertical.
 * Postcondición: al finalizar, `element.scrollTop === clamp(target, 0, maxTop)`.
 *
 * @returns función para cancelar la animación en curso (idempotente).
 */
export declare function smoothScrollTo(element: HTMLElement, target: number, { duration, easing }?: SmoothScrollOptions): () => void;
export {};
