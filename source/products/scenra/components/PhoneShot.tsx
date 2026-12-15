// A phone design beside the conversation, with the project's designs listed.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function PhoneShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.phone}
			alt={{
				en: 'Scenra showing a phone app’s Discover screen beside the conversation, with the project’s phone and desktop designs listed on the left',
				zh: 'Scenra 显示手机应用的发现页和旁边的对话，左边列出项目的手机和桌面设计',
			}}
			width={1600}
			height={1000}
			tone="#ec4899"
		/>
	);
}
