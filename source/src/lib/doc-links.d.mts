export function docLinks(options: { base: string; root?: string; prefix?: string; repo?: string }): (context: { fileURL?: URL }) => {
	name: string;
	link(node: { url: string }, ctx: { setProperty: (node: { url: string }, key: 'url', value: string) => void }): void;
	image(node: { url: string }, ctx: { setProperty: (node: { url: string }, key: 'url', value: string) => void }): void;
} | null;
