// Resolves a product's app icon URL, falling back to its logo asset.
import { images } from 'virtual:nsgo-website/assets';
import type { Resolved } from '../../resolve';
import { products, url } from '../../site';

export function productAppIcon(s: Resolved): string {
	const icon = products.find((p) => p.id === s.id)?.appleTouchIcon;
	return icon ? url(`${s.prefix}${icon.replace(/^\//, '')}`) : images[s.logo];
}
