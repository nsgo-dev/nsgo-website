// Renders any non-root page view from its resolved PageData. Imported only by
// the splat route's component so TanStack Start code-splits it away from /.
import type { JSX } from '@solidjs/web';
import { DocsPage, HomePage, ProjectsPage, SponsorsPage } from '../kit/components';
import CommunityList from '../components/CommunityList';
import CommunityPostView from '../components/CommunityPost';
import { pages as nsgo } from '../../products/nsgo/pages';
import type { SiteLang } from '../locales';
import type { PageData } from './-resolve';

const productPageViews: Record<string, Record<string, (props: { lang: SiteLang }) => JSX.Element>> = { nsgo };

/** The page's view; call it inside JSX so it follows the loader's data from page to page. */
export function renderPage(d: PageData): JSX.Element {
	switch (d.kind) {
		case 'home':
			return <HomePage lang={d.lang} />;
		case 'docs':
			return <DocsPage doc={d.doc} sidebar={d.sidebar} />;
		case 'sponsors':
			return <SponsorsPage lang={d.lang} />;
		case 'projects':
			return <ProjectsPage lang={d.lang} />;
		case 'page': {
			const Page = productPageViews[d.product][d.page];
			return <Page lang={d.lang} />;
		}
		case 'community':
			return <CommunityList lang={d.lang} posts={d.posts} />;
		case 'post':
			return <CommunityPostView lang={d.lang} post={d.post} />;
	}
}
