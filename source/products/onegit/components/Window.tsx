// The hero's picture: the README's screenshot of Onegit, a project's commit
// graph with a commit's menu open, its window corners cut out of the desktop.
// The app is shown light in both themes, as the screenshot is.
import type { JSX } from '@solidjs/web';
import screenshot from '../assets/screenshot.webp';

const alts = {
	en: 'Onegit showing a project’s commit graph with a commit menu open, pinned repositories in the sidebar',
	zh: 'Onegit 显示项目的提交图谱并打开提交菜单，侧边栏里是置顶的仓库',
};

export default function Window(props: { lang: string }): JSX.Element {
	return (
		<figure class="onegit-window">
			<img
				src={screenshot}
				alt={alts[props.lang as keyof typeof alts] ?? alts.en}
				width={1720}
				height={987}
				loading="eager"
				decoding="async"
			/>
		</figure>
	);
}
