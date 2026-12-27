import type { MenuChild, MenuItem } from './types';
/**
 * ¿La ruta actual activa este item? Funciones puras sobre strings: no tocan el
 * router, así que el matching se puede testear sin renderizar.
 *
 * Por defecto un item sigue activo en sus sub-rutas, comparando por segmentos
 * para que `/dashboard/media` no active `/dashboard/media-library`. Es lo que
 * espera un dashboard: estando en `/proyecto/cabecera/123` la entrada "Cabecera"
 * —y el grupo que la contiene— tienen que seguir marcados. `match: 'exact'`
 * vuelve a la comparación estricta para los casos que la necesiten.
 *
 * La raíz (`/`) se excluye del prefijo: si no, sería prefijo de todo y dejaría el
 * item de inicio permanentemente activo.
 *
 * Negative space: `currentPath === null` (SSR, ruta aún desconocida) nunca activa
 * nada, para que servidor y cliente rindan el mismo HTML.
 */
export declare function isItemActive(item: MenuItem, currentPath: string | null): boolean;
/**
 * Ids de los grupos colapsables que contienen la ruta actual, a cualquier
 * profundidad. El menú los abre en el primer render para que al entrar por URL
 * directa a una sub-ruta el item activo sea visible en vez de quedar escondido
 * dentro de un acordeón cerrado.
 */
export declare function findActiveGroupIds(nodes: readonly MenuChild[], currentPath: string | null): string[];
