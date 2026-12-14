'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import { cn } from '../lib/cn';
import { smoothScrollTo } from '../lib/smoothScroll';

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
 * Curva del scroll por rueda: arranque inmediato y frenado largo (cubic out).
 *
 * La rueda es un gesto directo —el usuario ya ha empujado—, así que el
 * movimiento tiene que empezar en el primer frame y lo único que queda por
 * suavizar es la llegada. El `easeInOutCubic` que trae `smoothScrollTo` por
 * defecto dejaba el contenido quieto los primeros ~80ms, y esa pausa se percibe
 * como que la interfaz no responde. Ese default se queda para los saltos
 * programáticos, que sí quieren arrancar suave.
 *
 * Vive aquí y no en `smoothScroll.ts` porque es una decisión de esta interacción
 * concreta, no una utilidad general.
 */
const wheelEasing = (t: number) => 1 - Math.pow(1 - t, 3);

/** Alto mínimo del thumb para que siga siendo agarrable en listas muy largas. */
const MIN_THUMB_HEIGHT = 30;

/**
 * Margen, en px, desde el que se considera que el scroll ya no está en el
 * extremo. Absorbe el redondeo subpixel de `scrollTop`, que en pantallas con
 * DPR fraccional se queda en 0.5 del final y dejaría la sombra encendida.
 */
const EDGE_EPSILON = 1;

/** Enciende o apaga una sombra de borde escribiendo en el nodo, sin pasar por React. */
function setEdgeShadow(node: HTMLDivElement | null, visible: boolean) {
	if (node) node.style.opacity = visible ? '1' : '0';
}

/** Medidas del contenedor. Solo cambian al redimensionar o al cambiar el contenido. */
interface ScrollMetrics {
	scrollHeight: number;
	clientHeight: number;
	maxScroll: number;
	thumbHeight: number;
	maxThumbTop: number;
}

const EMPTY_METRICS: ScrollMetrics = { scrollHeight: 0, clientHeight: 0, maxScroll: 0, thumbHeight: 0, maxThumbTop: 0 };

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
export function SidebarScroll({
	children,
	className,
	thumbWidth = 6,
	thumbClassName,
	trackClassName,
	offsetRight = 4,
	offsetY = 4,
	gutter,
	smooth = true,
	smoothDuration = 350,
	contentClassName,
}: SidebarScrollProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const topShadowRef = useRef<HTMLDivElement>(null);
	const bottomShadowRef = useRef<HTMLDivElement>(null);
	const metricsRef = useRef<ScrollMetrics>(EMPTY_METRICS);

	// Scroll suave: destino acumulado del wheel + cancelador del rAF en curso.
	const wheelTargetRef = useRef<number | null>(null);
	const cancelAnimRef = useRef<(() => void) | null>(null);
	const dragStartRef = useRef<{ startY: number; startScrollTop: number } | null>(null);

	const [isScrollable, setIsScrollable] = useState(false);
	const [isDragging, setIsDragging] = useState(false);

	const stopSmoothScroll = useCallback(() => {
		cancelAnimRef.current?.();
		cancelAnimRef.current = null;
		wheelTargetRef.current = null;
	}, []);

	/**
	 * Mueve el thumb a la posición que le toca. Solo lee `scrollTop` —el resto sale
	 * de la caché— y solo escribe `transform`, así que no invalida el layout ni
	 * fuerza un reflow en el siguiente evento.
	 */
	const syncThumbPosition = useCallback(() => {
		const container = containerRef.current;
		const thumb = thumbRef.current;
		const { maxScroll, maxThumbTop } = metricsRef.current;
		if (!container || !thumb || maxScroll <= 0) return;
		const top = (container.scrollTop / maxScroll) * maxThumbTop;
		thumb.style.transform = `translate3d(-50%, ${top}px, 0)`;
	}, []);

	/** Muestra cada sombra de borde solo si queda contenido por ese lado. */
	const syncEdgeShadows = useCallback(() => {
		const container = containerRef.current;
		if (!container) return;
		const { maxScroll } = metricsRef.current;
		const { scrollTop } = container;
		setEdgeShadow(topShadowRef.current, maxScroll > 0 && scrollTop > EDGE_EPSILON);
		setEdgeShadow(bottomShadowRef.current, maxScroll > 0 && scrollTop < maxScroll - EDGE_EPSILON);
	}, []);

	const syncScrollIndicators = useCallback(() => {
		syncThumbPosition();
		syncEdgeShadows();
	}, [syncThumbPosition, syncEdgeShadows]);

	/** Recalcula las medidas. Caro: solo en resize y en cambios de contenido. */
	const measure = useCallback(() => {
		const container = containerRef.current;
		if (!container) return;

		const { scrollHeight, clientHeight } = container;
		const scrollable = scrollHeight > clientHeight + 1;
		setIsScrollable(previous => (previous === scrollable ? previous : scrollable));
		if (!scrollable) {
			metricsRef.current = EMPTY_METRICS;
			syncEdgeShadows();
			return;
		}

		const trackHeight = clientHeight - offsetY * 2;
		const thumbHeight = Math.max((clientHeight / scrollHeight) * trackHeight, MIN_THUMB_HEIGHT);
		metricsRef.current = {
			scrollHeight,
			clientHeight,
			maxScroll: scrollHeight - clientHeight,
			thumbHeight,
			maxThumbTop: trackHeight - thumbHeight,
		};

		const thumb = thumbRef.current;
		if (thumb) thumb.style.height = `${thumbHeight}px`;
		syncScrollIndicators();
	}, [offsetY, syncEdgeShadows, syncScrollIndicators]);

	// El thumb se monta con el `isScrollable` ya resuelto, así que las medidas y la
	// posición inicial se aplican antes del primer paint: sin salto visible.
	useLayoutEffect(() => {
		measure();
	}, [measure, isScrollable]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;
		container.addEventListener('scroll', syncScrollIndicators, { passive: true });
		return () => container.removeEventListener('scroll', syncScrollIndicators);
	}, [syncScrollIndicators]);

	// Wheel con easing en JS. En los extremos no se hace `preventDefault` para que
	// el scroll siga propagando al contenedor padre.
	useEffect(() => {
		const container = containerRef.current;
		if (!container || !smooth) return;

		const handleWheel = (event: WheelEvent) => {
			if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
			const maxTop = container.scrollHeight - container.clientHeight;
			if (maxTop <= 0) return;

			const base = wheelTargetRef.current ?? container.scrollTop;
			const next = Math.max(0, Math.min(base + event.deltaY, maxTop));
			if (next === base && (next === 0 || next === maxTop)) return;

			event.preventDefault();
			wheelTargetRef.current = next;
			cancelAnimRef.current?.();
			// Ease-out: la rueda es un gesto directo y tiene que responder en el primer
			// frame. El in-out por defecto se reserva para saltos programáticos.
			cancelAnimRef.current = smoothScrollTo(container, next, { duration: smoothDuration, easing: wheelEasing });
		};

		container.addEventListener('wheel', handleWheel, { passive: false });
		return () => {
			container.removeEventListener('wheel', handleWheel);
			stopSmoothScroll();
		};
	}, [smooth, smoothDuration, stopSmoothScroll]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;
		const resizeObserver = new ResizeObserver(measure);
		const mutationObserver = new MutationObserver(measure);
		resizeObserver.observe(container);
		// El contenido puede crecer sin que cambie el DOM ni el alto del contenedor
		// —un grupo que se despliega animando `grid-template-rows`—, así que se
		// observa también su alto. Dispara en cada frame de la transición y el
		// thumb aparece en cuanto el contenido deja de caber.
		if (contentRef.current) resizeObserver.observe(contentRef.current);
		mutationObserver.observe(container, { childList: true, subtree: true });
		return () => {
			resizeObserver.disconnect();
			mutationObserver.disconnect();
		};
	}, [measure]);

	const handleThumbMouseDown = useCallback(
		(event: React.MouseEvent) => {
			event.preventDefault();
			event.stopPropagation();
			const container = containerRef.current;
			if (!container) return;
			// El arrastre sigue al cursor 1:1: corta cualquier animación suave en curso.
			stopSmoothScroll();
			setIsDragging(true);
			dragStartRef.current = { startY: event.clientY, startScrollTop: container.scrollTop };
		},
		[stopSmoothScroll]
	);

	useEffect(() => {
		if (!isDragging) return;

		const handleMouseMove = (event: MouseEvent) => {
			const container = containerRef.current;
			const dragStart = dragStartRef.current;
			const { maxScroll, maxThumbTop } = metricsRef.current;
			if (!container || !dragStart || maxThumbTop <= 0) return;
			container.scrollTop = dragStart.startScrollTop + ((event.clientY - dragStart.startY) / maxThumbTop) * maxScroll;
		};

		const handleMouseUp = () => {
			setIsDragging(false);
			dragStartRef.current = null;
		};

		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('mouseup', handleMouseUp);
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseup', handleMouseUp);
		};
	}, [isDragging]);

	const handleTrackClick = useCallback(
		(event: React.MouseEvent) => {
			const container = containerRef.current;
			const track = trackRef.current;
			if (!container || !track || event.target === thumbRef.current) return;

			const trackRect = track.getBoundingClientRect();
			const ratio = (event.clientY - trackRect.top) / trackRect.height;
			const target = ratio * metricsRef.current.maxScroll;

			stopSmoothScroll();
			if (smooth) cancelAnimRef.current = smoothScrollTo(container, target, { duration: smoothDuration });
			else container.scrollTop = target;
		},
		[smooth, smoothDuration, stopSmoothScroll]
	);

	return (
		// El wrapper no scrollea: solo posiciona el track. Con `overflow-y-auto` aquí
		// había un segundo contenedor con scroll, y ese sí enseñaba la barra nativa
		// del navegador junto a la propia.
		<div className={cn('group/scroll relative z-10 overflow-hidden', className)}>
			{/* Con scroll, el contenido deja libre el carril del track: si no, el track
			    (absoluto) pisa el borde derecho de las filas. Solo desde `lg`, que es
			    donde hay track; va por variable porque un `style` inline no admite
			    breakpoints. */}
			<div
				ref={containerRef}
				className={cn(
					'h-full w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
					isScrollable && 'lg:pr-[var(--sb-scroll-gutter)]',
					contentClassName
				)}
				style={isScrollable ? ({ '--sb-scroll-gutter': `${gutter ?? thumbWidth + offsetRight * 2}px` } as CSSProperties) : undefined}
			>
				<div ref={contentRef}>{children}</div>
			</div>

			<div
				ref={topShadowRef}
				aria-hidden
				className='pointer-events-none absolute inset-x-0 top-0 z-20 h-[var(--sb-scroll-shadow-size)] bg-[linear-gradient(to_bottom,var(--sb-scroll-shadow,var(--sb-surface)),transparent)] opacity-0 transition-opacity duration-[var(--sb-duration-fast,130ms)] lg:hidden'
			/>
			<div
				ref={bottomShadowRef}
				aria-hidden
				className='pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[var(--sb-scroll-shadow-size)] bg-[linear-gradient(to_top,var(--sb-scroll-shadow,var(--sb-surface)),transparent)] opacity-0 transition-opacity duration-[var(--sb-duration-fast,130ms)] lg:hidden'
			/>

			{isScrollable && (
				<div
					ref={trackRef}
					className={cn('absolute right-0 top-0 z-50 hidden opacity-90 lg:block transition-opacity duration-[var(--sb-duration-fast,130ms)] group-hover/scroll:opacity-100', trackClassName)}
					style={{ width: thumbWidth, top: offsetY, bottom: offsetY, right: offsetRight }}
					onClick={handleTrackClick}
				>
					<div className='absolute inset-0 rounded-full bg-[var(--sb-scroll-track)]' />
					<div
						ref={thumbRef}
						className={cn(
							'absolute left-1/2 top-0 cursor-grab rounded-full transition-[width,background-color] duration-100 active:cursor-grabbing',
							isDragging ? 'bg-[var(--sb-scroll-thumb-active)]' : 'bg-[var(--sb-scroll-thumb)]',
							thumbClassName
						)}
						// `height` y `transform` los escribe `measure`/`syncThumbPosition`
						// directamente sobre el nodo: no vuelven a pasar por React.
						style={{ width: isDragging ? thumbWidth + 2 : thumbWidth }}
						onMouseDown={handleThumbMouseDown}
					/>
				</div>
			)}
		</div>
	);
}
