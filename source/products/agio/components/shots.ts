// Agio's screenshots, from its demo build, in each language and appearance.
import type { ShotPictures } from '../../../src/components/Screenshot';
import app_light_en from '../assets/screens/app-light-en.webp';
import app_dark_en from '../assets/screens/app-dark-en.webp';
import app_light_zh from '../assets/screens/app-light-zh.webp';
import app_dark_zh from '../assets/screens/app-dark-zh.webp';
import new_light_en from '../assets/screens/new-light-en.webp';
import new_dark_en from '../assets/screens/new-dark-en.webp';
import new_light_zh from '../assets/screens/new-light-zh.webp';
import new_dark_zh from '../assets/screens/new-dark-zh.webp';
import detail_light_en from '../assets/screens/detail-light-en.webp';
import detail_dark_en from '../assets/screens/detail-dark-en.webp';
import detail_light_zh from '../assets/screens/detail-light-zh.webp';
import detail_dark_zh from '../assets/screens/detail-dark-zh.webp';

export const shots = {
	app: {
		en: { light: app_light_en, dark: app_dark_en },
		zh: { light: app_light_zh, dark: app_dark_zh },
	},
	new: {
		en: { light: new_light_en, dark: new_dark_en },
		zh: { light: new_light_zh, dark: new_dark_zh },
	},
	detail: {
		en: { light: detail_light_en, dark: detail_dark_en },
		zh: { light: detail_light_zh, dark: detail_dark_zh },
	},
} satisfies Record<string, { en: ShotPictures; zh: ShotPictures }>;
