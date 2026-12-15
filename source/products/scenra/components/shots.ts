// Scenra's screenshots, from its demo build, in each language and appearance.
import type { ShotPictures } from '../../../src/components/Screenshot';
import app_light_en from '../assets/screens/app-light-en.webp';
import app_dark_en from '../assets/screens/app-dark-en.webp';
import app_light_zh from '../assets/screens/app-light-zh.webp';
import app_dark_zh from '../assets/screens/app-dark-zh.webp';
import phone_light_en from '../assets/screens/phone-light-en.webp';
import phone_dark_en from '../assets/screens/phone-dark-en.webp';
import phone_light_zh from '../assets/screens/phone-light-zh.webp';
import phone_dark_zh from '../assets/screens/phone-dark-zh.webp';
import flow_light_en from '../assets/screens/flow-light-en.webp';
import flow_dark_en from '../assets/screens/flow-dark-en.webp';
import flow_light_zh from '../assets/screens/flow-light-zh.webp';
import flow_dark_zh from '../assets/screens/flow-dark-zh.webp';

export const shots = {
	app: {
		en: { light: app_light_en, dark: app_dark_en },
		zh: { light: app_light_zh, dark: app_dark_zh },
	},
	phone: {
		en: { light: phone_light_en, dark: phone_dark_en },
		zh: { light: phone_light_zh, dark: phone_dark_zh },
	},
	flow: {
		en: { light: flow_light_en, dark: flow_dark_en },
		zh: { light: flow_light_zh, dark: flow_dark_zh },
	},
} satisfies Record<string, { en: ShotPictures; zh: ShotPictures }>;
