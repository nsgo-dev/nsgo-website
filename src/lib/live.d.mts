export const defaultHeight: number;
export type LiveSpec =
	| { kind: 'preview'; demo: string; height: number }
	| { kind: 'program'; height: number };

export function parseLive(meta?: string | null): LiveSpec | null;
export function programId(code: string): string;
