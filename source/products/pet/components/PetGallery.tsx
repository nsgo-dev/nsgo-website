// The pets nsgo-pet ships, a card each playing its idle clip at the size its
// manifest gives, so the pets keep their sizes relative to each other. Facts
// come from each pet's pet.json and animations.json in nsgo-dev/nsgo-pet's
// resources/pets/; the license leads to the docs' table of them.
import type { JSX } from '@solidjs/web';
import { For, onSettled, Show } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import type { Lang } from '../../../src/kit/config';
import { hrefIn, url } from '../../../src/kit/site';

interface Pet {
	id: string;
	name: { en: string; zh?: string };
	width: number;
	height: number;
	clips: number;
	source: string;
	license: string;
	nonCommercial?: boolean;
}

const pets: Pet[] = [
	{ id: 'nsgo-chan', name: { en: 'NSGo-chan', zh: 'NSGo 酱' }, width: 200, height: 200, clips: 23, source: 'nsgo-dev/nsgo-pet', license: 'CC BY-NC 4.0, Copyright (c) 2026 nsgo-dev', nonCommercial: true },
	{ id: 'bigbluefish', name: { en: 'Big Blue Fish', zh: '大蓝鱼' }, width: 320, height: 180, clips: 106, source: 'PC2005-cloud/dsh-pet', license: 'Character CC BY-NC-SA 4.0', nonCommercial: true },
	{ id: 'playpets-clover', name: { en: 'Clover' }, width: 144, height: 156, clips: 35, source: 'gaerae/playpets', license: 'MIT, Copyright (c) gaerae' },
	{ id: 'playpets-daisy', name: { en: 'Daisy' }, width: 144, height: 156, clips: 35, source: 'gaerae/playpets', license: 'MIT, Copyright (c) gaerae' },
	{ id: 'playpets-pip', name: { en: 'Pip' }, width: 144, height: 156, clips: 35, source: 'gaerae/playpets', license: 'MIT, Copyright (c) gaerae' },
	{ id: 'playpets-miso', name: { en: 'Miso' }, width: 144, height: 156, clips: 35, source: 'gaerae/playpets', license: 'MIT, Copyright (c) gaerae' },
	{ id: 'pip-mascot', name: { en: 'Pip' }, width: 128, height: 150, clips: 13, source: 'TenzinDhonyoe/pip-mascot', license: 'MIT, Copyright (c) 2026 Tenzin Dhonyoe' },
	{ id: 'mochi', name: { en: 'Mochi' }, width: 110, height: 110, clips: 20, source: 'miflow13/mochi-desktop', license: 'MIT, Copyright (c) 2026 Mochi contributors' },
	{ id: 'shimeji', name: { en: 'Shimeji' }, width: 120, height: 120, clips: 14, source: 'estenv/linux-shimeji', license: 'zlib, Copyright (c) 2009-2011 Yuki Yamada; altered' },
	{ id: 'openpets', name: { en: 'OpenPets' }, width: 144, height: 156, clips: 35, source: 'OpenPetsHQ/openpets', license: 'MIT, Copyright (c) 2026 OpenPets' },
	{ id: 'openpets-halloween', name: { en: 'OpenPets (Halloween)', zh: 'OpenPets（万圣节）' }, width: 144, height: 156, clips: 10, source: 'OpenPetsHQ/openpets', license: 'MIT, Copyright (c) 2026 OpenPets' },
];

const words = {
	en: {
		eyebrow: 'Pets',
		title: 'Eleven pets, one click apart',
		text: 'Switch pets in the settings the tray icon opens, and nsgo-pet remembers your choice. Each pet keeps its own license.',
		clips: (n: number) => `${n} clips`,
		nonCommercial: 'Non-commercial',
	},
	zh: {
		eyebrow: '宠物',
		title: '十一只宠物，一键切换',
		text: '在托盘图标打开的设置里切换宠物，nsgo-pet 会记住你的选择。每只宠物都保留自己的许可证。',
		clips: (n: number) => `${n} 段动画`,
		nonCommercial: '禁止商用',
	},
};

export default function PetGallery(props: { lang: Lang }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	const nameOf = (pet: Pet) => (props.lang === 'zh' && pet.name.zh) || pet.name.en;
	let list: HTMLUListElement | undefined;

	// The clips play only while the cards are on screen and motion is allowed.
	onSettled(() => {
		if (!list) return;
		const videos = [...list.querySelectorAll('video')];
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const observer = new IntersectionObserver((entries) => {
			for (const e of entries) {
				const v = e.target as HTMLVideoElement;
				if (e.isIntersecting) void v.play().catch(() => {});
				else v.pause();
			}
		});
		for (const v of videos) observer.observe(v);
		return () => observer.disconnect();
	});

	return (
		<section class="section" id="pets">
			<div class="container">
				<SectionHead eyebrow={t().eyebrow} title={t().title} text={t().text} />
				<ul class="pet-cards" ref={list}>
					<For each={pets}>
						{(pet) => (
							<li class="pet-card">
								<div class="pet-card__frame">
									<video
										muted
										loop
										playsinline
										preload="metadata"
										width={pet.width}
										height={pet.height}
										style={{ '--w': pet.width, '--h': pet.height }}
										aria-label={nameOf(pet)}
									>
										<source src={url(`pet/clips/${pet.id}/idle.mov`)} type={'video/quicktime; codecs="hvc1"'} />
										<source src={url(`pet/clips/${pet.id}/idle.webm`)} type="video/webm" />
									</video>
									<Show when={pet.nonCommercial}>
										<span class="pet-card__tag">{t().nonCommercial}</span>
									</Show>
								</div>
								<div class="pet-card__info">
									<h3>{nameOf(pet)}</h3>
									<p class="pet-card__meta">
										<code>{pet.id}</code>
										<span aria-hidden="true">·</span>
										<span>{t().clips(pet.clips)}</span>
									</p>
									<p class="pet-card__source">{pet.source}</p>
									<a class="pet-card__license" href={hrefIn('docs/pets/', props.lang, 'pet').href}>
										{pet.license}
									</a>
								</div>
							</li>
						)}
					</For>
				</ul>
			</div>
		</section>
	);
}
