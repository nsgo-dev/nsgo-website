// Pictures of the real app, reduced to twice the size the page shows them at.
// The browser scene has no words of the app's own, so both languages share it.
import workspace_light_en from '../assets/screens/workspace-light-en.webp';
import workspace_dark_en from '../assets/screens/workspace-dark-en.webp';
import workspace_light_zh from '../assets/screens/workspace-light-zh.webp';
import workspace_dark_zh from '../assets/screens/workspace-dark-zh.webp';
import workspace_small_light_en from '../assets/screens/workspace-small-light-en.webp';
import workspace_small_dark_en from '../assets/screens/workspace-small-dark-en.webp';
import workspace_small_light_zh from '../assets/screens/workspace-small-light-zh.webp';
import workspace_small_dark_zh from '../assets/screens/workspace-small-dark-zh.webp';
import phone_sessions_light_en from '../assets/screens/phone-sessions-light-en.webp';
import phone_sessions_dark_en from '../assets/screens/phone-sessions-dark-en.webp';
import phone_sessions_light_zh from '../assets/screens/phone-sessions-light-zh.webp';
import phone_sessions_dark_zh from '../assets/screens/phone-sessions-dark-zh.webp';
import phone_terminal_light_en from '../assets/screens/phone-terminal-light-en.webp';
import phone_terminal_dark_en from '../assets/screens/phone-terminal-dark-en.webp';
import phone_terminal_light_zh from '../assets/screens/phone-terminal-light-zh.webp';
import phone_terminal_dark_zh from '../assets/screens/phone-terminal-dark-zh.webp';
import pair_light_en from '../assets/screens/pair-light-en.webp';
import pair_dark_en from '../assets/screens/pair-dark-en.webp';
import pair_light_zh from '../assets/screens/pair-light-zh.webp';
import pair_dark_zh from '../assets/screens/pair-dark-zh.webp';
import browser_light from '../assets/screens/browser-light.webp';
import browser_dark from '../assets/screens/browser-dark.webp';
import browser_small_light from '../assets/screens/browser-small-light.webp';
import browser_small_dark from '../assets/screens/browser-small-dark.webp';

/** One theme's picture: its file, and a smaller one for narrow windows. */
export interface Picture {
	src: string;
	small?: string;
}

export interface Shot {
	/** The pixels of src, and the width of small. */
	width: number;
	height: number;
	smallWidth?: number;
	pictures: Record<'en' | 'zh', { light: Picture; dark: Picture }>;
}

const browser = {
	light: { src: browser_light, small: browser_small_light },
	dark: { src: browser_dark, small: browser_small_dark },
};

export const shots = {
	workspace: {
		width: 2304,
		height: 1440,
		smallWidth: 1344,
		pictures: {
			en: {
				light: { src: workspace_light_en, small: workspace_small_light_en },
				dark: { src: workspace_dark_en, small: workspace_small_dark_en },
			},
			zh: {
				light: { src: workspace_light_zh, small: workspace_small_light_zh },
				dark: { src: workspace_dark_zh, small: workspace_small_dark_zh },
			},
		},
	},
	browser: { width: 2150, height: 1344, smallWidth: 1230, pictures: { en: browser, zh: browser } },
	sessions: {
		width: 564,
		height: 1226,
		pictures: {
			en: {
				light: { src: phone_sessions_light_en },
				dark: { src: phone_sessions_dark_en },
			},
			zh: {
				light: { src: phone_sessions_light_zh },
				dark: { src: phone_sessions_dark_zh },
			},
		},
	},
	terminal: {
		width: 564,
		height: 1226,
		pictures: {
			en: {
				light: { src: phone_terminal_light_en },
				dark: { src: phone_terminal_dark_en },
			},
			zh: {
				light: { src: phone_terminal_light_zh },
				dark: { src: phone_terminal_dark_zh },
			},
		},
	},
	pair: {
		width: 768,
		height: 970,
		pictures: {
			en: {
				light: { src: pair_light_en },
				dark: { src: pair_dark_en },
			},
			zh: {
				light: { src: pair_light_zh },
				dark: { src: pair_dark_zh },
			},
		},
	},
} satisfies Record<string, Shot>;
