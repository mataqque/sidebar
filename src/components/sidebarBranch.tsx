import { cn } from '../lib/cn';

interface SidebarBranchProps {
	/** El último hijo: la línea termina en su codo. */
	isLast: boolean;
	/** La ruta actual: su codo va en el color de acento y hace de marca. */
	isActive: boolean;
	/** El activo está más abajo: el tronco va entero en acento, para que la marca llegue desde el grupo. */
	leadsToActive: boolean;
}

/**
 * La rama que une un hijo del acordeón con su grupo: baja por la columna del icono del padre y
 * entra en la fila con un codo. Cada fila dibuja su tramo, así que no hay que medir nada: empieza
 * en el hueco de arriba (`-top-1`, el `space-y-1` de la lista) y llega hasta el siguiente.
 */
export function SidebarBranch({ isLast, isActive, leadsToActive }: SidebarBranchProps) {
	return (
		<span aria-hidden className='pointer-events-none absolute -left-2.5 -top-1 bottom-0 w-2.5'>
			{!isLast && <span className='absolute bottom-0 left-0 top-0 w-px bg-[var(--sb-tree,#d4d4dc)]' />}
			<span
				className={cn(
					'absolute left-0 top-0 h-[calc(var(--sb-subitem-height,2.25rem)/2+0.25rem)] w-full rounded-bl-md border-b border-l border-solid',
					isActive ? 'border-[color:var(--sb-accent)]' : 'border-[color:var(--sb-tree,#d4d4dc)]'
				)}
			/>
			{/* Después del codo, para quedar encima de su lado izquierdo, que es gris. */}
			{leadsToActive && <span className='absolute bottom-0 left-0 top-0 w-px bg-[var(--sb-accent)]' />}
		</span>
	);
}
