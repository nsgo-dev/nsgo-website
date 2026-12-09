import { createRouter } from '@tanstack/solid-router';
import { NotFoundPage } from './kit/components/NotFoundPage';
import { routeTree } from './routeTree.gen';

export function getRouter() {
	const router = createRouter({
		routeTree,
		scrollRestoration: true,
		defaultNotFoundComponent: () => <NotFoundPage />,
	});
	return router;
}

declare module '@tanstack/solid-router' {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
