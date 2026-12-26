// What opens beside the terminal, with the app's browser split.
import type { JSX } from '@solidjs/web';
import { Picture } from './Picture';
import { shots } from './shots';

const En = () => (
	<>
		<h2>Keep what you’re checking beside you</h2>
		<dl>
			<div>
				<dt>Pages</dt>
				<dd>Ports your panes listen on appear in the sidebar. Click one to open the page next to its server.</dd>
			</div>
			<div>
				<dt>Changes</dt>
				<dd>
					<code>weft diff</code> shows what is unstaged, what is staged, or the last commit.
				</dd>
			</div>
			<div>
				<dt>Layouts</dt>
				<dd>Save tabs, splits and commands as a recipe, and open them all in one go.</dd>
			</div>
			<div>
				<dt>From any app</dt>
				<dd>
					Turn on Quick Terminal, then press <kbd>Alt+`</kbd> wherever you are.
				</dd>
			</div>
		</dl>
	</>
);

const Zh = () => (
	<>
		<h2>要看的东西，都在旁边</h2>
		<dl>
			<div>
				<dt>网页</dt>
				<dd>窗格监听的端口会出现在侧边栏，点一下就在服务旁边打开。</dd>
			</div>
			<div>
				<dt>改动</dt>
				<dd>
					<code>weft diff</code> 显示未暂存、已暂存或上一次提交的改动。
				</dd>
			</div>
			<div>
				<dt>布局</dt>
				<dd>标签页、分屏和命令存成模板，下次一次打开。</dd>
			</div>
			<div>
				<dt>随处唤出</dt>
				<dd>
					开启 Quick Terminal，在任何应用里按 <kbd>Alt+`</kbd>。
				</dd>
			</div>
		</dl>
	</>
);

export default function Beside(props: { lang: string }): JSX.Element {
	return (
		<section class="weft-beside" id="workspace">
			<div class="weft-beside__copy">{props.lang === 'zh' ? <Zh /> : <En />}</div>
			<div class="weft-window weft-beside__window">
				<Picture
					lang={props.lang}
					shot={shots.browser}
					sizes="(min-width: 64rem) max(56.7vw, 46rem), max(121.3vw, 38.4rem)"
					alt={props.lang === 'zh' ? 'Weft 的分屏：左边是正在运行的开发服务，右边是它的网页。' : 'A split in Weft: a running dev server on the left, and the page it serves on the right.'}
				/>
			</div>
		</section>
	);
}
