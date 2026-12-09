import type { JSX } from '@solidjs/web';

declare module '@solidjs/web' {
	namespace JSX {
		interface IntrinsicElements {
			'starlight-toc': JSX.HTMLAttributes<HTMLElement>;
			'mobile-starlight-toc': JSX.HTMLAttributes<HTMLElement>;
		}
	}
}

export {};
