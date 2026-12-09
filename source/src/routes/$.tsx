import { createFileRoute } from '@tanstack/solid-router';
import { renderPage } from './-page';
import { headOf, resolvePage } from './-resolve';

export const Route = createFileRoute('/$')({
	loader: ({ params }) => resolvePage(`/${params._splat ?? ''}`),
	head: ({ loaderData }) => (loaderData ? headOf(loaderData) : {}),
	component: () => {
		const data = Route.useLoaderData();
		return <>{renderPage(data())}</>;
	},
});
