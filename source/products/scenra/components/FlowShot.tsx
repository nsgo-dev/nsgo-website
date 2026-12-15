// A flow chart from the music app's home page to the player.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function FlowShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.flow}
			alt={{
				en: 'A Scenra flow chart from the music app’s home page to the player, with a decision to skip a song or collapse the player',
				zh: 'Scenra 流程图：音乐应用从首页到播放页，并在播放页选择切歌或收起',
			}}
			width={1600}
			height={1000}
			tone="#22a45d"
		/>
	);
}
