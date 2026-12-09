// The footer every page shares, home and docs alike.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { useSite } from '../../site';
import KIcon from '../KIcon';
import { SiteLink } from '../Link';

export function SiteFooter(props: { lang: Lang }): JSX.Element {
	const s = useSite(() => props.lang);
	const f = createMemo(() => s().footer);

	return (
		<footer class="site-footer">
			<div class="container footer-row">
				<p class="footer-copyright">
					{f().copyright}
					<Show when={f().license}>
						{(lic) => (
							<SiteLink href={lic().href} external>
								{lic().label}
							</SiteLink>
						)}
					</Show>
				</p>
				<ul class="footer-links">
					<For each={f().links}>
						{(link) => (
							<li>
								<SiteLink href={link.href} external={link.external}>
									{link.label}
									<Show when={link.external}>
										<KitIcon name="external" size="0.7rem" class="external" />
									</Show>
								</SiteLink>
							</li>
						)}
					</For>
					<Show when={f().sponsors}>
						{(sp) => (
							<li>
								<SiteLink class="footer-sponsors" href={sp().href} data-kubai-trigger="">
									<KIcon name="heart" size={14} color="#ec4899" />
									{sp().label}
								</SiteLink>
							</li>
						)}
					</Show>
				</ul>
			</div>
		</footer>
	);
}

export default SiteFooter;
