// The hero's picture: the desktop app with the same session on a phone. The
// reader can close the window, and the session is still on the phone.
import type { JSX } from '@solidjs/web';
import { createSignal } from 'solid-js';
import { SiteLink } from '../../../src/kit/components/Link';
import type { Lang } from '../../../src/kit/locales';
import { hrefIn } from '../../../src/kit/site';
import { Phone, Picture } from './Picture';
import { shots } from './shots';

const words = {
	en: {
		close: 'Try closing this window',
		reopen: 'Reopen the window',
		closeLight: 'Close the window',
		closed: ['Window closed.', 'It’s waiting on your phone.'],
		reopened: 'The window is open again, with the same session.',
		window: 'Weft on the desktop: one agent is writing code, a dev server is running, and a second agent asks to run a migration.',
		phone: 'The same session in Weft on a phone, with buttons to approve or deny the migration.',
	},
	zh: {
		close: '关掉这个窗口试试',
		reopen: '重新打开窗口',
		closeLight: '关闭窗口',
		closed: ['窗口关了。', '它在手机上等你。'],
		reopened: '窗口又打开了，还是同一个会话。',
		window: '桌面上的 Weft：一个智能体在写代码，开发服务在运行，另一个智能体在问要不要执行迁移。',
		phone: '手机上的 Weft 显示同一个会话，可以点按钮允许或拒绝这次迁移。',
	},
};

export default function Stage(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const [closed, setClosed] = createSignal(false);
	// Nothing is announced until the reader has closed the window once.
	const [used, setUsed] = createSignal(false);
	let toggle!: HTMLButtonElement;

	const show = (open: boolean) => {
		setUsed(true);
		setClosed(!open);
	};
	const docs = () => hrefIn('docs/quick-start/', props.lang as Lang, 'weft').href;

	return (
		<div class={{ 'weft-stage': true, 'is-closed': closed() }}>
			<button type="button" class="button secondary weft-toggle" ref={toggle} onClick={() => show(closed())}>
				<i aria-hidden="true" />
				{closed() ? t().reopen : t().close}
			</button>
			<p class="sr-only" role="status">
				{!used() ? '' : closed() ? t().closed.join(' ') : t().reopened}
			</p>
			<div class="weft-scene">
				<p class="weft-closed" aria-hidden="true">
					<span>{t().closed[0]}</span>
					<span>{t().closed[1]}</span>
				</p>
				<div class="weft-window">
					<Picture lang={props.lang} shot={shots.workspace} alt={t().window} sizes="(min-width: 76rem) 72rem, (min-width: 64rem) calc(100vw - 4rem), 42rem" first />
					{/* The picture's own red button. It goes with the window, so the focus moves to the one that brings it back. */}
					<button
						type="button"
						class="weft-window__close"
						aria-label={t().closeLight}
						title={t().closeLight}
						onClick={() => {
							show(false);
							toggle.focus({ preventScroll: true });
						}}
					/>
				</div>
				<Phone class="weft-scene__phone" lang={props.lang} shot={shots.terminal} alt={t().phone} />
			</div>
			<p class="weft-stage__note">
				{props.lang === 'zh' ? (
					<>
						要让会话在应用退出后继续运行，请把<a href="#get">命令行</a>一起装上。手机与网页版目前需要<SiteLink href={docs()}>从源码构建</SiteLink>。
					</>
				) : (
					<>
						For sessions that outlive the app, install the <a href="#get">command line</a> too. The phone and web versions are <SiteLink href={docs()}>built from source</SiteLink> for now.
					</>
				)}
			</p>
		</div>
	);
}
