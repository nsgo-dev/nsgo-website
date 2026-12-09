// Site link helper: uses TanStack Router navigation for internal app routes
// while keeping native anchor behavior for external URLs, RSS/static files,
// and dev-rewritten gallery links.
import type { JSX } from '@solidjs/web';
import { useRouter } from '@tanstack/solid-router';
import { isExternal } from '../resolve';
import { resolveDevHref } from '../site';

export interface SiteLinkProps extends JSX.AnchorHTMLAttributes<HTMLAnchorElement> {
	href: string;
	external?: boolean;
}

function shouldUseRouter(href: string, external?: boolean): boolean {
	if (external || isExternal(href)) return false;
	if (href.startsWith('#')) return false;
	if (href.startsWith('/gallery/') || href.startsWith('/live/')) return false;
	if (/\.(xml|txt|md|png|svg|jpg|sh)$/i.test(href.split('?')[0])) return false;
	return href.startsWith('/');
}

export function SiteLink(props: SiteLinkProps): JSX.Element {
	const router = useRouter();
	const resolvedHref = () => resolveDevHref(props.href);
	const isExt = () => props.external ?? isExternal(props.href);

	const handleClick: JSX.EventHandler<HTMLAnchorElement, MouseEvent> = (e) => {
		if (typeof props.onClick === 'function') {
			props.onClick(e);
		}
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		const href = resolvedHref();
		if (!shouldUseRouter(href, isExt())) return;
		e.preventDefault();
		void router.navigate({ href });
	};

	return (
		<a
			href={resolvedHref()}
			class={props.class}
			style={props.style}
			title={props.title}
			rel={isExt() ? (props.rel ?? 'noopener noreferrer') : props.rel}
			target={isExt() ? (props.target ?? '_blank') : props.target}
			aria-current={props['aria-current']}
			aria-label={props['aria-label']}
			data-kubai-trigger={props['data-kubai-trigger']}
			onClick={handleClick}
		>
			{props.children}
		</a>
	);
}
