// GitHub's colors of the languages a repository may be written in, for the
// language dot of the Projects page's cards; any other language takes none.
const colors: Record<string, string> = {
	Astro: '#ff5a03',
	C: '#555555',
	'C#': '#178600',
	'C++': '#f34b7d',
	CSS: '#663399',
	Dart: '#00b4ab',
	Go: '#00add8',
	HTML: '#e34c26',
	Java: '#b07219',
	JavaScript: '#f1e05a',
	Kotlin: '#a97bff',
	Lua: '#000080',
	'Objective-C': '#438eff',
	PowerShell: '#012456',
	Python: '#3572a5',
	Ruby: '#701516',
	Rust: '#dea584',
	Shell: '#89e051',
	Swift: '#f05138',
	TypeScript: '#3178c6',
	Vue: '#41b883',
	Zig: '#ec915c',
};

/** A language's color on GitHub, or undefined for one the site does not know. */
export function languageColor(language?: string): string | undefined {
	return language ? colors[language] : undefined;
}
