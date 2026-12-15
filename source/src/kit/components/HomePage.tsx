// The home page from the home setting: hero, sections, home sponsor tiers, and closing card.
import { Dynamic, type JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { components } from 'virtual:nsgo-website/assets';
import type { Lang } from '../config';
import { releaseStatus, type ResolvedHome } from '../resolve';
import { releases, useSite } from '../site';
import Page from './Page';
import Cards from './home/Cards';
import End from './home/End';
import Features from './home/Features';
import Hero from './home/Hero';
import Split from './home/Split';
import Tabs from './home/Tabs';
import SponsorTier from './sponsors/Tier';

export interface HomePageProps {
	lang: Lang;
	home?: ResolvedHome;
}

export function HomePage(props: HomePageProps): JSX.Element {
	const s = useSite(() => props.lang);
	const home = createMemo(() => {
		const h = props.home ?? s().home;
		if (!h) throw new Error('nsgo-website: HomePage needs the home setting or a home prop');
		return h;
	});
	const visualComp = createMemo(() => (home().visual ? components[home().visual!] : undefined));
	const endIndex = createMemo(() => home().sections.findIndex((section) => section.type === 'end'));
	const homeTiers = createMemo(() => (s().sponsors ? (s().sponsors as Exclude<ReturnType<typeof s>['sponsors'], false>).home : []));
	const status = createMemo(() => {
		const custom = home().status;
		if (custom) return { label: custom, href: undefined };
		return releaseStatus(releases[s().id], s().repo, s().t.inDevelopment);
	});

	const theme = () => s().theme;

	return (
		<Page lang={props.lang} title={s().title} description={s().description}>
			<div
				class="home"
				data-hero={theme().hero}
				data-backdrop={theme().backdrop}
				data-surface={theme().surface}
			>
				<Hero
					lang={props.lang}
					layout={theme().hero}
					status={status().label}
					statusHref={status().href}
					headline={home().headline}
					lead={home().lead}
					actions={home().actions}
					chips={home().chips}
					visual={
						visualComp() ? <Dynamic component={visualComp()!} lang={props.lang} /> : undefined
					}
				/>
				<For each={home().sections}>
					{(section, index) => {
						const band = () => index() % 2 === 0;
						const splitReversed = () => {
							const list = home().sections;
							let n = 0;
							for (let i = 0; i <= index(); i++) {
								if (list[i]?.type === 'split') n++;
							}
							return n % 2 === 0;
						};
						switch (section.type) {
							case 'features':
								return (
									<Features
										id={section.id}
										eyebrow={section.eyebrow}
										title={section.title}
										text={section.text}
										variant={section.variant}
										items={section.items}
										columns={section.columns}
										band={band()}
									/>
								);
							case 'cards':
								return (
									<Cards
										id={section.id}
										eyebrow={section.eyebrow}
										title={section.title}
										text={section.text}
										variant={section.variant}
										items={section.items}
										columns={section.columns}
										band={band()}
									/>
								);
							case 'split': {
								const Comp = section.component ? components[section.component] : undefined;
								return (
									<Split
										id={section.id}
										eyebrow={section.eyebrow}
										title={section.title}
										text={section.text}
										variant={section.variant}
										items={section.items}
										code={section.code}
										band={band()}
										reversed={splitReversed()}
									>
										{Comp && <Dynamic component={Comp} lang={props.lang} />}
									</Split>
								);
							}
							case 'tabs':
								return (
									<Tabs
										lang={props.lang}
										id={section.id}
										eyebrow={section.eyebrow}
										title={section.title}
										text={section.text}
										tabs={section.tabs}
										band={band()}
									/>
								);
							case 'end':
								return (
									<>
										<For each={homeTiers()}>
											{(tier, n) => (
												<SponsorTier
													lang={props.lang}
													tier={tier}
													text={n() === 0 ? s().t.sponsors.homeText(s().name) : undefined}
												/>
											)}
										</For>
										<End
											lang={props.lang}
											id={section.id}
											eyebrow={section.eyebrow}
											title={section.title}
											text={section.text}
											logo={section.logo}
											actions={section.actions}
										/>
									</>
								);
							case 'component': {
								const Comp = components[section.component];
								return Comp ? <Dynamic component={Comp} lang={props.lang} /> : null;
							}
						}
					}}
				</For>
				<Show when={endIndex() === -1}>
					<For each={homeTiers()}>
						{(tier, n) => (
							<SponsorTier
								lang={props.lang}
								tier={tier}
								text={n() === 0 ? s().t.sponsors.homeText(s().name) : undefined}
							/>
						)}
					</For>
				</Show>
			</div>
		</Page>
	);
}

export default HomePage;
