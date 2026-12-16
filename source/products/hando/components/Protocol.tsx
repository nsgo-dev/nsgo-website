// Hando and the official LocalSend app on one network: found by multicast,
// then talking HTTPS with mutual TLS, as the compatibility section says.
import type { JSX } from '@solidjs/web';

const words = {
	en: { label: 'Hando on a Mac and the LocalSend app on a phone, found by multicast and connected over HTTPS with mutual TLS', network: 'Local network', mac: 'Hando · macOS', phone: 'LocalSend app', protocol: 'LocalSend v2.2', tls: 'HTTPS · mutual TLS', sum: 'SHA-256 verified' },
	zh: { label: 'Mac 上的 Hando 与手机上的 LocalSend 应用，通过组播发现，以 HTTPS 双向 TLS 连接', network: '局域网', mac: 'Hando · macOS', phone: 'LocalSend 应用', protocol: 'LocalSend v2.2', tls: 'HTTPS · 双向 TLS', sum: 'SHA-256 已校验' },
};

export default function Protocol(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	return (
		<figure class="hando-protocol" aria-label={t().label}>
			<div class="hando-protocol__net" aria-hidden="true">
				<span class="hando-protocol__dot" />
				{t().network}
				<code>224.0.0.167:53317</code>
			</div>
			<div class="hando-protocol__row" aria-hidden="true">
				<div class="hando-protocol__node">
					<span class="hando-protocol__icon hando-protocol__icon--mac" />
					<strong>{t().mac}</strong>
				</div>
				<div class="hando-protocol__wire">
					<span class="hando-protocol__pill">{t().tls}</span>
					<span class="hando-protocol__line" />
					<span class="hando-protocol__caption">{t().protocol}</span>
				</div>
				<div class="hando-protocol__node">
					<span class="hando-protocol__icon hando-protocol__icon--phone" />
					<strong>{t().phone}</strong>
				</div>
			</div>
			<div class="hando-protocol__sum" aria-hidden="true">✓ {t().sum}</div>
		</figure>
	);
}
