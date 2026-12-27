import { type ClassValue } from 'clsx';
/**
 * Une clases condicionales y resuelve conflictos de utilidades Tailwind
 * (la última gana). Interno a la librería: no depende del `cn` del consumidor
 * para que el paquete sea autocontenido.
 */
export declare function cn(...inputs: ClassValue[]): string;
