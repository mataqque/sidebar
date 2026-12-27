import type { NavigationAdapter } from './navigation';
/**
 * Adaptador para Next App Router. Vive en el subpath `@mataqque/sidebar/next`
 * para que el core no importe `next/*`: quien no use Next nunca carga este módulo
 * y `next` puede ser una peer dependency opcional.
 */
export declare const nextNavigationAdapter: NavigationAdapter;
