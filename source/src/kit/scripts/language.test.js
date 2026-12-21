import { describe, expect, test } from 'bun:test';
import { shownLanguage } from './language';

describe('shownLanguage', () => {
	test('keeps a choice that leads to the page', () => {
		expect(shownLanguage('zh', 'en', 'zh')).toBe('zh');
		expect(shownLanguage('auto', 'zh', 'zh')).toBe('auto');
	});

	test('shows the page language when the choice leads elsewhere', () => {
		expect(shownLanguage('zh', 'en', 'en')).toBe('en');
		expect(shownLanguage('auto', 'zh', 'en')).toBe('en');
	});

	test('keeps auto before the browser language is known', () => {
		expect(shownLanguage('auto', undefined, 'en')).toBe('auto');
	});
});
