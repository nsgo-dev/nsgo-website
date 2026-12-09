// A Kubai icon, rendered server-side and animated in the browser when its
// closest [data-kubai-trigger] (or itself) is hovered, focused, or tapped.
import type { JSX } from '@solidjs/web';
import { createMemo, onSettled } from 'solid-js';
import { toSvg } from 'kubai-icons';
import { animate, bindTrigger } from 'kubai-icons/runtime';
import { icons } from 'virtual:nsgo-website/icons';

export interface KIconProps {
	name: string;
	size?: number;
	color?: string;
	title?: string;
	class?: string;
}

export function KIcon(props: KIconProps): JSX.Element {
	let hostRef: HTMLSpanElement | undefined;

	const svgHtml = createMemo(() => {
		const icon = icons[props.name];
		if (!icon) throw new Error(`nsgo-website: add "${props.name}" to the icons setting to use it in KIcon`);
		return toSvg(icon, {
			size: props.size ?? 24,
			color: props.color,
			title: props.title,
			className: props.class,
			attrs: { 'data-kubai': props.name },
		});
	});

	onSettled(() => {
		const svg = hostRef?.querySelector<SVGSVGElement>('svg[data-kubai]');
		if (!svg || svg.dataset.kubaiReady !== undefined) return;
		const icon = icons[props.name];
		if (!icon) return;
		svg.dataset.kubaiReady = '';
		const controller = animate(svg, icon);
		const trigger = svg.closest<HTMLElement>('[data-kubai-trigger]') ?? svg;
		const unbind = bindTrigger(trigger, controller, icon);
		return () => {
			if (typeof unbind === 'function') unbind();
			controller.destroy();
		};
	});

	return <span ref={(el) => (hostRef = el)} style={{ display: 'contents' }} innerHTML={svgHtml()} />;
}

export default KIcon;
