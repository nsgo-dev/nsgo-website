// Pictures of the real app, taken by its tests on a Mac with nothing set up yet,
// in each language and appearance.
import type { ShotPictures } from '../../../src/components/Screenshot';
import guide_1_light_en from '../assets/screens/guide-1-light-en.webp';
import guide_1_light_zh from '../assets/screens/guide-1-light-zh.webp';
import guide_1_dark_en from '../assets/screens/guide-1-dark-en.webp';
import guide_1_dark_zh from '../assets/screens/guide-1-dark-zh.webp';
import guide_2_light_en from '../assets/screens/guide-2-light-en.webp';
import guide_2_light_zh from '../assets/screens/guide-2-light-zh.webp';
import guide_2_dark_en from '../assets/screens/guide-2-dark-en.webp';
import guide_2_dark_zh from '../assets/screens/guide-2-dark-zh.webp';
import guide_3_light_en from '../assets/screens/guide-3-light-en.webp';
import guide_3_light_zh from '../assets/screens/guide-3-light-zh.webp';
import guide_3_dark_en from '../assets/screens/guide-3-dark-en.webp';
import guide_3_dark_zh from '../assets/screens/guide-3-dark-zh.webp';
import guide_4_light_en from '../assets/screens/guide-4-light-en.webp';
import guide_4_light_zh from '../assets/screens/guide-4-light-zh.webp';
import guide_4_dark_en from '../assets/screens/guide-4-dark-en.webp';
import guide_4_dark_zh from '../assets/screens/guide-4-dark-zh.webp';
import templates_app_light_en from '../assets/screens/templates-app-light-en.webp';
import templates_app_light_zh from '../assets/screens/templates-app-light-zh.webp';
import templates_app_dark_en from '../assets/screens/templates-app-dark-en.webp';
import templates_app_dark_zh from '../assets/screens/templates-app-dark-zh.webp';
import templates_light_en from '../assets/screens/templates-light-en.webp';
import templates_light_zh from '../assets/screens/templates-light-zh.webp';
import templates_dark_en from '../assets/screens/templates-dark-en.webp';
import templates_dark_zh from '../assets/screens/templates-dark-zh.webp';

/** Every picture's pixels, twice the window's 1000 by 625. */
export const size = { width: 2000, height: 1250 };

export const shots = {
	'guide-1': { en: { light: guide_1_light_en, dark: guide_1_dark_en }, zh: { light: guide_1_light_zh, dark: guide_1_dark_zh } },
	'guide-2': { en: { light: guide_2_light_en, dark: guide_2_dark_en }, zh: { light: guide_2_light_zh, dark: guide_2_dark_zh } },
	'guide-3': { en: { light: guide_3_light_en, dark: guide_3_dark_en }, zh: { light: guide_3_light_zh, dark: guide_3_dark_zh } },
	'guide-4': { en: { light: guide_4_light_en, dark: guide_4_dark_en }, zh: { light: guide_4_light_zh, dark: guide_4_dark_zh } },
	'templates-app': { en: { light: templates_app_light_en, dark: templates_app_dark_en }, zh: { light: templates_app_light_zh, dark: templates_app_dark_zh } },
	templates: { en: { light: templates_light_en, dark: templates_dark_en }, zh: { light: templates_light_zh, dark: templates_dark_zh } },
} satisfies Record<string, { en: ShotPictures; zh: ShotPictures }>;
