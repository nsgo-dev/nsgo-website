// The CSS variables of a product's custom palette, which themes.css reads on
// any element carrying data-palette="custom".
import type { JSX } from '@solidjs/web';
import type { ProductPaletteCustom } from '../config';

export function paletteVars(custom?: ProductPaletteCustom): JSX.CSSProperties | undefined {
	if (!custom) return undefined;
	const vars: Record<string, string> = {
		'--theme-accent-dark': custom.dark,
		'--theme-accent-light': custom.light,
	};
	if (custom.gradientDark) vars['--theme-gradient-dark'] = custom.gradientDark;
	if (custom.gradientLight) vars['--theme-gradient-light'] = custom.gradientLight;
	if (custom.ctaDark) vars['--theme-cta-dark'] = custom.ctaDark;
	if (custom.ctaLight) vars['--theme-cta-light'] = custom.ctaLight;
	return vars;
}
