// What to do when a choice turns out wrong: updates, versions, undo, and the
// settings backups with how long the automatic ones are kept.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';

const words = {
	en: {
		title: 'Change your mind any time',
		cases: [
			{ when: '“There are updates again.”', what: 'Update everything at once, or one addon at a time. Nothing is updated until you say so.' },
			{ when: '“This version is just right.”', what: 'Lock it. Packsmith offers no updates for that addon until you unlock it.' },
			{ when: '“The new version is worse.”', what: 'Install an older one from the addon’s release notes, and it stays on that version. ElvUI is the exception: only its newest version can be had.' },
			{ when: '“That pack was a mistake.”', what: 'Undo it, and your addons are back as they were. Undo again to go one step further; the last five changes are always kept.' },
		],
		backups: 'Your settings are backed up too',
		backupsText: 'Key bindings, macros and what your addons saved are copied before addons change, and after you quit the game while Packsmith is open. Restore everything, or only the part you miss, with the game closed.',
		kept: 'How long automatic backups are kept',
		spans: ['Last day: all of them', 'A week: one a day', 'A month: one a week'],
		own: 'Backups you make yourself stay until you delete them.',
	},
	zh: {
		title: '随时可以反悔',
		cases: [
			{ when: '“又有更新了。”', what: '一次全部更新，或者只更新一个。你不点，它就不更新任何插件。' },
			{ when: '“这个版本刚刚好。”', what: '锁定它。解除锁定之前，Packsmith 不再提示这个插件的更新。' },
			{ when: '“新版本还不如旧的。”', what: '在插件的更新说明里装回旧版本，之后就停在那个版本。ElvUI 例外，只能装最新版。' },
			{ when: '“这套整合包不适合我。”', what: '撤销，插件就回到原来的样子。再撤销一次，就再退回一步，最近五次改动始终保留。' },
		],
		backups: '界面设置也有备份',
		backupsText: '按键绑定、宏和插件保存的内容，会在改动插件之前复制一份；Packsmith 开着时，退出游戏后也会复制一份。先退出游戏，就能全部恢复，或者只恢复需要的那部分。',
		kept: '自动备份保留多久',
		spans: ['最近一天：全部', '一周内：每天一份', '一个月内：每周一份'],
		own: '你手动做的备份会一直保留，直到你删除。',
	},
};

/** How many marks each span of the backups shows: a full day, the week, the month. */
const marks = [12, 6, 3];

export default function Regret(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<section class="section" id="undo">
			<div class="container">
				<SectionHead left title={t().title} />
				<dl class="ps-cases">
					<For each={t().cases}>
						{(c) => (
							<div>
								<dt>{c.when}</dt>
								<dd>{c.what}</dd>
							</div>
						)}
					</For>
				</dl>
				<div class="ps-backups">
					<div>
						<h3>{t().backups}</h3>
						<p>{t().backupsText}</p>
					</div>
					<figure aria-label={t().kept}>
						<ol>
							<For each={t().spans}>
								{(span, i) => (
									<li>
										<span class="ps-backups__marks" aria-hidden="true">
											<For each={Array.from({ length: marks[i()] })}>{() => <i />}</For>
										</span>
										{span}
									</li>
								)}
							</For>
						</ol>
						<figcaption>{t().own}</figcaption>
					</figure>
				</div>
			</div>
		</section>
	);
}
