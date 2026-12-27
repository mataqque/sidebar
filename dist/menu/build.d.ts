import type { DashboardPlugin, MenuChild, SidebarContribution } from './types';
/**
 * Construye el árbol final del sidebar a partir de las contribuciones del core y de
 * los plugins. El orden, en todos los niveles, lo declara cada nodo con su `order`
 * (autodescriptivo). Las divisiones rotulan bloques de nivel raíz; los `groupId`
 * inyectan items dentro de cualquier contenedor por id.
 *
 * Función **pura**: no lee entorno ni globals, así que es testeable sin renderizar.
 *
 * Precondición: cada `groupId` referencia el id de un contenedor existente.
 * Negative space: una contribución cuyo `groupId` no exista —o una división que
 * intente inyectarse con `groupId`— se descarta (con aviso opcional) en vez de romper.
 *
 * @param onWarn Receptor de avisos de contribuciones descartadas. Pásalo solo en
 *   desarrollo; omitirlo silencia los avisos sin cambiar el resultado.
 */
export declare function buildSidebarMenu(contributions: readonly SidebarContribution[], onWarn?: (message: string) => void): MenuChild[];
interface PluginFilterOptions<TRole extends string> {
    /** Si es `false`, los plugins `devOnly` se descartan. Default: `true`. */
    isDev?: boolean;
    /** Gate adicional del consumidor (rol, permiso, feature flag). Default: todo pasa. */
    canUse?: (plugin: DashboardPlugin<TRole>) => boolean;
}
/**
 * Contribuciones de sidebar de los plugins que superan los gates del consumidor.
 * La librería no lee `process.env` ni conoce el modelo de roles: ambos entran por
 * parámetro para que la función sea pura y testeable.
 */
export declare function activePluginContributions<TRole extends string>(plugins: readonly DashboardPlugin<TRole>[], options?: PluginFilterOptions<TRole>): SidebarContribution[];
export {};
