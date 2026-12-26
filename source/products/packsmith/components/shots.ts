// Packsmith's screenshots, from its repository's docs/images/, in each language
// and appearance.
import type { ShotPictures } from '../../../src/components/Screenshot';
import home_light_en from '../assets/screens/home-light-en.webp';
import home_dark_en from '../assets/screens/home-dark-en.webp';
import home_light_zh from '../assets/screens/home-light-zh.webp';
import home_dark_zh from '../assets/screens/home-dark-zh.webp';
import pack_light_en from '../assets/screens/pack-light-en.webp';
import pack_dark_en from '../assets/screens/pack-dark-en.webp';
import pack_light_zh from '../assets/screens/pack-light-zh.webp';
import pack_dark_zh from '../assets/screens/pack-dark-zh.webp';
import library_light_en from '../assets/screens/library-light-en.webp';
import library_dark_en from '../assets/screens/library-dark-en.webp';
import library_light_zh from '../assets/screens/library-light-zh.webp';
import library_dark_zh from '../assets/screens/library-dark-zh.webp';

export const shots = {
	home: { en: { light: home_light_en, dark: home_dark_en }, zh: { light: home_light_zh, dark: home_dark_zh } },
	pack: { en: { light: pack_light_en, dark: pack_dark_en }, zh: { light: pack_light_zh, dark: pack_dark_zh } },
	library: { en: { light: library_light_en, dark: library_dark_en }, zh: { light: library_light_zh, dark: library_dark_zh } },
} satisfies Record<string, { en: ShotPictures; zh: ShotPictures }>;
