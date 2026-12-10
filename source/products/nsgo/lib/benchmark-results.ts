// The contract with nsgo's benchmark/results/<os>.json, which
// benchmark/runner writes and nsgo's benchmark/README.md describes. The
// site only reads them: nothing measured is kept or corrected here.

export const frameworkIds = ['nsgo', 'mygo', 'fyne', 'wails', 'nsh', 'gpui', 'gpui-fast'] as const;
export type FrameworkId = (typeof frameworkIds)[number];

export const caseIds = ['counter', 'quotes', 'list'] as const;
export type CaseId = (typeof caseIds)[number];

/** Each desktop's results are a file named by its GOOS. */
export const desktopIds = ['darwin', 'windows', 'linux'] as const;
export type DesktopId = (typeof desktopIds)[number];

/** A program's medians: milliseconds, bytes, percents of one core and frames a second. */
export interface Measure {
  startup: number;
  memory: number;
  cpu: number;
  compositor?: number;
  fps?: number;
  error?: string;
}

export interface Results {
  date: string;
  machine: { os: string; arch: string; cpu: string; memory: number };
  runs: number;
  seconds: number;
  versions: Partial<Record<FrameworkId, string>>;
  size: Partial<Record<FrameworkId, number>>;
  cases: Partial<Record<CaseId, Partial<Record<FrameworkId, Measure>>>>;
}

/**
 * The format the page reads. nsgo raises a file's schema when a field
 * changes its name, unit or meaning, not when it adds one; a file without
 * a schema is of the first.
 */
const SCHEMA = 1;

type Json = Record<string, unknown>;

/**
 * Checks a results file and keeps what the page draws. A field missing or
 * of another type throws, so a build never publishes a broken chart; a
 * framework or case the page has no words for yet is left out and named in
 * unknown, so nsgo can measure one before the site shows it.
 */
export function parseResults(os: DesktopId, data: unknown): { results: Results; unknown: string[] } {
  const fail = (at: string, want: string): never => {
    throw new Error(`benchmark/results/${os}.json: ${at} is not ${want}`);
  };
  const object = (v: unknown, at: string): Json => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Json) : fail(at, 'an object'));
  const number = (v: unknown, at: string): number => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fail(at, 'a number from 0'));
  const string = (v: unknown, at: string): string => (typeof v === 'string' ? v : fail(at, 'a string'));
  const optional = (v: unknown, at: string) => (v === undefined ? undefined : number(v, at));

  const unknown = new Set<string>();
  /** Reads a map's known keys, noting the others. */
  const pick = <K extends string, V>(v: unknown, at: string, known: readonly K[], read: (v: unknown, at: string) => V): Partial<Record<K, V>> => {
    const out: Partial<Record<K, V>> = {};
    for (const [key, value] of Object.entries(object(v, at))) {
      if ((known as readonly string[]).includes(key)) out[key as K] = read(value, `${at}.${key}`);
      else unknown.add(key);
    }
    return out;
  };

  const measure = (v: unknown, at: string): Measure => {
    const m = object(v, at);
    return {
      startup: number(m.startup, `${at}.startup`),
      memory: number(m.memory, `${at}.memory`),
      cpu: number(m.cpu, `${at}.cpu`),
      compositor: optional(m.compositor, `${at}.compositor`),
      fps: optional(m.fps, `${at}.fps`),
      error: m.error === undefined ? undefined : string(m.error, `${at}.error`),
    };
  };

  const file = object(data, 'the file');
  if ((file.schema ?? SCHEMA) !== SCHEMA) fail('schema', `${SCHEMA}, the one the site reads`);
  const machine = object(file.machine, 'machine');
  if (machine.os !== os) fail('machine.os', os);
  const date = string(file.date, 'date');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('date', 'a day as 2026-01-31');

  const results: Results = {
    date,
    machine: {
      os,
      arch: string(machine.arch, 'machine.arch'),
      cpu: string(machine.cpu, 'machine.cpu'),
      memory: number(machine.memory, 'machine.memory'),
    },
    runs: number(file.runs, 'runs'),
    seconds: number(file.seconds, 'seconds'),
    versions: pick(file.versions, 'versions', frameworkIds, string),
    size: pick(file.size, 'size', frameworkIds, number),
    cases: pick(file.cases, 'cases', caseIds, (v, at) => pick(v, at, frameworkIds, measure)),
  };
  return { results, unknown: [...unknown] };
}
