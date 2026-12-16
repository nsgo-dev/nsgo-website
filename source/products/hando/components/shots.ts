// Hando's screenshots, from its repository's assets/screenshots/, in each
// language: the macOS window cut out of its shadow, and the phones' screens.
// The app is shown light in both themes, as the screenshots are.
import macos_en from '../assets/screens/macos-en.webp';
import macos_zh from '../assets/screens/macos-zh.webp';
import ios_en from '../assets/screens/ios-en.webp';
import ios_zh from '../assets/screens/ios-zh.webp';
import android_en from '../assets/screens/android-en.webp';
import android_zh from '../assets/screens/android-zh.webp';

export const shots = {
	macos: { en: macos_en, zh: macos_zh },
	ios: { en: ios_en, zh: ios_zh },
	android: { en: android_en, zh: android_zh },
};

export type Device = keyof typeof shots;

/** A screenshot in the reader's language, else English's. */
export const shotOf = (device: Device, lang: string) => (shots[device] as Record<string, string>)[lang] ?? shots[device].en;

export const alts: Record<Device, { en: string; zh: string }> = {
	macos: { en: 'Hando on macOS, with favorites and nearby devices beside the sidebar', zh: 'macOS 上的 Hando，侧边栏旁是收藏和附近设备' },
	ios: { en: 'Hando on iPhone, showing nearby devices above its tab bar', zh: 'iPhone 上的 Hando，标签栏上方是附近设备' },
	android: { en: 'Hando on Android, showing nearby devices above its tab bar', zh: 'Android 上的 Hando，标签栏上方是附近设备' },
};

export const altOf = (device: Device, lang: string) => (alts[device] as Record<string, string>)[lang] ?? alts[device].en;
