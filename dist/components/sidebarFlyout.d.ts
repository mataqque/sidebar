import type { MenuItem } from '../menu/types';
interface SidebarFlyoutProps {
    label: string;
    items: readonly MenuItem[];
    top: number;
    left: number;
    onClose: () => void;
    onSelect?: (item: MenuItem) => void;
}
/**
 * Panel flotante con los items de un grupo cuando el sidebar está colapsado.
 *
 * Se posiciona con `position: fixed` (coordenadas calculadas desde el botón) para
 * escapar del `overflow` del sidebar, que de otro modo lo recortaría. Cualquier
 * click en un item lo cierra (la navegación ocurre vía el link interno), igual que
 * `Escape`; `onClose` devuelve el foco al disparador.
 */
export declare function SidebarFlyout({ label, items, top, left, onClose, onSelect }: SidebarFlyoutProps): import("react").JSX.Element;
export {};
