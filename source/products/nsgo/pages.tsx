// NSGo's own page views, at the paths its settings' pages name.
import type { JSX } from '@solidjs/web';
import type { SiteLang } from '../../src/locales';
import Benchmarks from './components/Benchmarks';

export const pages: Record<string, (props: { lang: SiteLang }) => JSX.Element> = {
	benchmarks: Benchmarks,
};
