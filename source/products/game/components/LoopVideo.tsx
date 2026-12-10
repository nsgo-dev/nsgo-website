// Muted looping gameplay recording that plays automatically while visible on
// screen and the reader allows motion, pausing when hidden or inactive.
import type { JSX } from '@solidjs/web';
import { createEffect, onSettled } from 'solid-js';

export interface LoopVideoProps {
	src: string;
	poster: string;
	label: string;
	class?: string;
	pixelated?: boolean;
	playing?: boolean;
	eager?: boolean;
}

export default function LoopVideo(props: LoopVideoProps): JSX.Element {
	let videoEl: HTMLVideoElement | undefined;
	let visible = false;
	let reducedMotion = false;

	const sync = () => {
		if (!videoEl) return;
		const shouldPlay = visible && props.playing !== false && !reducedMotion;
		if (shouldPlay) {
			void videoEl.play().catch(() => {});
		} else {
			videoEl.pause();
		}
	};

	onSettled(() => {
		const el = videoEl;
		if (!el) return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = mq.matches;
		const onMotion = () => {
			reducedMotion = mq.matches;
			sync();
		};
		mq.addEventListener('change', onMotion);

		const observer = new IntersectionObserver(
			(entries) => {
				visible = entries.some((entry) => entry.isIntersecting);
				sync();
			},
			{ threshold: 0.15 },
		);
		observer.observe(el);
		sync();

		return () => {
			observer.disconnect();
			mq.removeEventListener('change', onMotion);
		};
	});

	createEffect(
		() => props.playing,
		() => {
			sync();
		},
	);

	return (
		<video
			ref={videoEl}
			class={[props.class, props.pixelated && 'is-pixelated'].filter(Boolean).join(' ') || undefined}
			src={props.src}
			poster={props.poster}
			muted
			loop
			playsinline
			preload={props.eager ? 'auto' : 'metadata'}
			aria-label={props.label}
		/>
	);
}
