// TanStack Start's options: how the page data is serialized for hydration.
import { createStart } from '@tanstack/solid-start';
import { pageHtmlAdapter } from './kit/page-html';

export const startInstance = createStart(() => ({ serializationAdapters: [pageHtmlAdapter] }));
