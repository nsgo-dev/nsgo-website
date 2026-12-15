// modelview's example: twenty Kiln models embedded in an NSGo interface.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import picture from '../assets/modelview-grid.webp';

export default function ModelviewShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={{ en: { light: picture, dark: picture } }}
			alt={{
				en: 'The modelview example: twenty transparent Kiln models, a cake, birds and goggles, on colored cards of an NSGo window',
				zh: 'modelview 示例：NSGo 窗口里的彩色卡片上嵌着 20 个透明背景的 Kiln 模型，有蛋糕、小鸟和护目镜',
			}}
			width={1400}
			height={959}
			tone="#8b5cf6"
		/>
	);
}
