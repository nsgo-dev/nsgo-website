// The site's PostHog analytics (project 825101, US), beside Umami's visit
// counts: page views, clicks on the calls to action and, once session replay
// is on in the PostHog project, replays with every form field masked. Other
// sites share the project, so every event carries site: "nsgo.dev".
// PRIVACY.md tells visitors what is collected.

export const postHog = {
	/** The project's API key, which is public: it can only send events. */
	key: 'phc_vWXJtDbPynT23xoh2jLiAPbUcjjzW3yEuzw2QoxHfboK',
	host: 'https://us.i.posthog.com',
	script: 'https://us-assets.i.posthog.com/static/array.js',
	/** The value of the site property, and the only host that sends. */
	site: 'nsgo.dev',
};

/** The inline script that loads PostHog and records the clicks, each function of it self-contained. */
export function buildPostHogScript(): string {
	function start(options: typeof postHog) {
		type Props = Record<string, unknown>;
		interface Client {
			init(key: string, config: Props): void;
			register(props: Props): void;
			capture(event: string, props?: Props, options?: Props): void;
		}
		const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
		if (location.hostname !== options.site) return;
		if (nav.doNotTrack === '1' || nav.globalPrivacyControl) return;

		const waiting: [string, Props, Props?][] = [];
		let client: Client | undefined;
		const capture = (event: string, props: Props, how?: Props) => {
			if (client) client.capture(event, props, how);
			else waiting.push([event, props, how]);
		};

		const onClick = (e: MouseEvent) => {
			// A middle click comes as auxclick, as a right click does, which only opens the menu.
			if (e.type === 'auxclick' && e.button !== 1) return;
			const el = e.target instanceof Element ? e.target : null;
			if (e.type === 'click' && el?.closest('[data-copy-code]')) {
				capture('code_copied', {});
				return;
			}
			const link = el?.closest<HTMLAnchorElement>('a[href]');
			if (!link) return;
			const url = new URL(link.href, location.href);
			if (!/^https?:$/.test(url.protocol)) return;
			const external = url.hostname !== location.hostname;
			const button = link.classList.contains('button');
			// Page views record the other links within the site.
			if (!external && !button) return;
			const kind = !external ? 'page' : url.hostname === 'github.com' ? 'github' : 'external';
			const placement = link.closest('header, footer')?.localName ?? (button ? 'button' : 'page');
			capture('cta_clicked', { kind, target: url.hostname + url.pathname, placement }, { transport: 'sendBeacon' });
		};
		document.addEventListener('click', onClick, true);
		document.addEventListener('auxclick', onClick, true);

		const script = document.createElement('script');
		script.src = options.script;
		script.async = true;
		script.crossOrigin = 'anonymous';
		script.onload = () => {
			(window as unknown as { posthog: Client }).posthog.init(options.key, {
				api_host: options.host,
				autocapture: false,
				// The router changes pages without loading them.
				capture_pageview: 'history_change',
				capture_pageleave: true,
				capture_dead_clicks: false,
				capture_heatmaps: false,
				capture_exceptions: false,
				capture_performance: false,
				rageclick: false,
				disable_surveys: true,
				disable_product_tours: true,
				disable_conversations: true,
				disable_web_experiments: true,
				advanced_disable_feature_flags: true,
				persistence: 'sessionStorage',
				person_profiles: 'identified_only',
				respect_dnt: true,
				mask_personal_data_properties: true,
				enable_recording_console_log: false,
				session_recording: { maskAllInputs: true, recordCrossOriginIframes: false },
				loaded(loaded: Client) {
					loaded.register({ site: options.site });
					client = loaded;
					for (const args of waiting.splice(0)) loaded.capture(...args);
				},
			});
		};
		document.head.append(script);
	}
	return `(${start.toString()})(${JSON.stringify(postHog)});`;
}
