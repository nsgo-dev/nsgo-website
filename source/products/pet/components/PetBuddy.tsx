// The hero's pet: NSGo-chan loose on a desktop, playing her clips as the app
// plays them. She greets the reader, idles and now and then plays something
// else; a click plays a click clip, and dragging her dangles her until she is
// let go. Only her body takes the pointer, as in the app. Two players take
// turns, so she never blinks out between clips. Safari plays the HEVC clips
// with alpha, the others the WebM ones.
import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';
import { url } from '../../../src/kit/site';

const base = 'pet/clips/nsgo-chan/';
// Her pools, from her animations.json, without the clips that move her own
// window or play at night only.
const idles = ['idle', 'idle', 'idle', 'idle-clip', 'hmph'];
const events = ['puppet', 'idle-clip', 'hmph'];
const clicks = ['click-shy', 'click-pout', 'click-hop'];
// Her body in her 200×200 frame, from her pet.json, in percent.
const body = { left: 26, top: 15, width: 49, height: 83 };
// How often an event interrupts the idles; shorter than the app's, as a visit is short.
const eventEvery = 14000;

const words = {
	en: { label: 'NSGo-chan: click her, or drag her around', hint: 'Click her, or drag her around', menu: 'nsgo-pet' },
	zh: { label: 'NSGo 酱：点点她，或者拖着她走', hint: '点点她，或者拖着她走', menu: 'nsgo-pet' },
};

const pick = (list: string[], not = '') => {
	const choices = list.filter((c) => c !== not);
	return choices[Math.floor(Math.random() * choices.length)] ?? list[0];
};

export default function PetBuddy(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	let stage: HTMLDivElement | undefined;
	let buddy: HTMLDivElement | undefined;
	let hit: HTMLButtonElement | undefined;
	const players: HTMLVideoElement[] = [];

	onSettled(() => {
		if (!stage || !buddy || !hit || players.length < 2) return;
		const ext = document.createElement('video').canPlayType('video/quicktime; codecs="hvc1"') ? 'mov' : 'webm';
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const src = (clip: string) => url(`${base}${clip}.${ext}`);
		let front = 0;
		let turn = 0;
		let current = '';
		let dragging = false;
		let lastEvent = performance.now();

		const play = (clip: string, loop = false) => {
			const back = players[1 - front];
			const mine = ++turn;
			current = clip;
			back.loop = loop;
			back.src = src(clip);
			back.currentTime = 0;
			const swap = () => {
				if (mine !== turn) return;
				back.classList.add('is-front');
				players[front].classList.remove('is-front');
				players[front].pause();
				front = 1 - front;
			};
			back.addEventListener('playing', swap, { once: true });
			void back.play().catch(() => swap());
		};

		const next = () => {
			if (dragging) return;
			if (performance.now() - lastEvent > eventEvery) {
				lastEvent = performance.now();
				play(pick(events, current));
			} else {
				play(pick(idles, current));
			}
		};

		for (const p of players) {
			p.addEventListener('ended', () => {
				if (p.classList.contains('is-front')) next();
			});
		}

		if (still) {
			players[0].pause();
			return;
		}

		// She greets the reader when she first comes into view.
		const seen = new IntersectionObserver((entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			seen.disconnect();
			play('greeting');
		});
		seen.observe(stage);

		// Dragging moves her within the desktop; a press without a move is a click.
		let start: { x: number; y: number; left: number; top: number } | undefined;
		let moved = false;
		const onDown = (e: PointerEvent) => {
			e.preventDefault();
			hit!.setPointerCapture(e.pointerId);
			const box = buddy!.getBoundingClientRect();
			const area = stage!.getBoundingClientRect();
			start = { x: e.clientX, y: e.clientY, left: box.left - area.left, top: box.top - area.top };
			moved = false;
		};
		const onMove = (e: PointerEvent) => {
			if (!start) return;
			const dx = e.clientX - start.x;
			const dy = e.clientY - start.y;
			if (!moved && Math.hypot(dx, dy) < 6) return;
			if (!moved) {
				moved = true;
				dragging = true;
				buddy!.classList.add('is-dragging');
				play('drag', true);
			}
			const area = stage!.getBoundingClientRect();
			const box = buddy!.getBoundingClientRect();
			const left = Math.min(Math.max(start.left + dx, -box.width * 0.2), area.width - box.width * 0.8);
			const top = Math.min(Math.max(start.top + dy, -box.height * 0.1), area.height - box.height);
			buddy!.style.left = `${left}px`;
			buddy!.style.top = `${top}px`;
			buddy!.style.right = 'auto';
			buddy!.style.bottom = 'auto';
		};
		const onUp = () => {
			if (!start) return;
			start = undefined;
			if (moved) {
				dragging = false;
				buddy!.classList.remove('is-dragging');
				// She lands at the bottom of the desktop, as on a screen.
				const area = stage!.getBoundingClientRect();
				const box = buddy!.getBoundingClientRect();
				buddy!.style.top = `${area.height - box.height}px`;
				play('idle');
			} else {
				play(pick(clicks, current));
			}
		};
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== 'Enter' && e.key !== ' ') return;
			e.preventDefault();
			play(pick(clicks, current));
		};
		hit.addEventListener('pointerdown', onDown);
		hit.addEventListener('pointermove', onMove);
		hit.addEventListener('pointerup', onUp);
		hit.addEventListener('pointercancel', onUp);
		hit.addEventListener('keydown', onKey);

		return () => {
			seen.disconnect();
			turn++;
			for (const p of players) p.pause();
		};
	});

	return (
		<div class="pet-desk" ref={stage}>
			<div class="pet-desk__bar" aria-hidden="true">
				<span class="pet-desk__apple" />
				<span>{t().menu}</span>
				<span class="pet-desk__tray">
					<img src={url('pet/icon.png')} alt="" width={16} height={16} />
				</span>
			</div>
			<div class="pet-desk__window" aria-hidden="true">
				<div class="pet-desk__dots">
					<span />
					<span />
					<span />
				</div>
				<div class="pet-desk__lines">
					<span style={{ width: '62%' }} />
					<span style={{ width: '84%' }} />
					<span style={{ width: '48%' }} />
					<span style={{ width: '71%' }} />
					<span style={{ width: '36%' }} />
				</div>
			</div>
			<p class="pet-desk__hint" aria-hidden="true">
				{t().hint}
			</p>
			<div class="pet-buddy" ref={buddy}>
				<div class="pet-buddy__shadow" aria-hidden="true" />
				<video ref={(el) => (players[0] = el)} class="is-front" muted playsinline autoplay loop preload="auto" aria-hidden="true">
					<source src={url(`${base}idle.mov`)} type={'video/quicktime; codecs="hvc1"'} />
					<source src={url(`${base}idle.webm`)} type="video/webm" />
				</video>
				<video ref={(el) => (players[1] = el)} muted playsinline preload="none" aria-hidden="true" />
				<button
					ref={hit}
					type="button"
					class="pet-buddy__hit"
					aria-label={t().label}
					style={{ left: `${body.left}%`, top: `${body.top}%`, width: `${body.width}%`, height: `${body.height}%` }}
				/>
			</div>
		</div>
	);
}
