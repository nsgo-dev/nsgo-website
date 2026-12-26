// A server on another machine: over SSH, or to a phone paired by QR code.
import type { JSX } from '@solidjs/web';
import * as pair from '../code/pair.sh?highlight';
import * as ssh from '../code/ssh.sh?highlight';
import { Code } from './Code';
import { Picture } from './Picture';
import { shots } from './shots';

const words = {
	en: {
		title: 'The server can be anywhere',
		text: 'On this computer, across the room or in a data center: it’s the same app and the same commands.',
		ssh: 'Through your own SSH',
		sshText: 'Your config, jump hosts and keys work as they are. No port to open, no token to copy.',
		pair: 'Phones pair by QR code',
		pairText: 'Compare the six digits on both screens, then approve. Each phone has its own token, which you can revoke. Without pairing or a token, nothing gets in.',
		alt: 'Weft’s pairing window: a QR code, a six-digit verification code and the devices already paired.',
	},
	zh: {
		title: '服务端在哪都行',
		text: '本机、隔壁房间或机房，用的都是同一个应用、同一套命令。',
		ssh: '走你自己的 SSH',
		sshText: '配置、跳板机和密钥照常生效，不开端口，也不用令牌。',
		pair: '手机扫码就连上',
		pairText: '两边核对六位数字再批准。每部手机有自己的令牌，可以单独撤销；没配对、也没令牌的连不进来。',
		alt: 'Weft 的配对窗口：二维码、六位验证码和已配对的设备。',
	},
};

export default function Remote(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<section class="weft-remote" id="remote">
			<div class="container weft-remote__row">
				<div>
					<h2>{t().title}</h2>
					<p>{t().text}</p>
					<section>
						<h3>{t().ssh}</h3>
						<p>{t().sshText}</p>
						<Code lang={props.lang} code={ssh.code} html={ssh.html} />
					</section>
					<section>
						<h3>{t().pair}</h3>
						<p>{t().pairText}</p>
						<Code lang={props.lang} code={pair.code} html={pair.html} />
					</section>
				</div>
				<div class="weft-remote__pair">
					<Picture lang={props.lang} shot={shots.pair} alt={t().alt} />
				</div>
			</div>
		</section>
	);
}
