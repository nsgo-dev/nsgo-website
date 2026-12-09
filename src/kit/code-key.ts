// Pure-JS FNV-1a key for looking up pre-highlighted code blocks on both server and client.
export function codeBlockKey(lang: string, code: string): string {
	let h = 2166136261;
	for (let i = 0; i < code.length; i++) {
		h ^= code.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return `${lang}:${(h >>> 0).toString(16)}:${code.length}`;
}
