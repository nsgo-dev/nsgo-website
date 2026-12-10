import { describe, expect, test } from 'bun:test';
import { parseResults } from './benchmark-results.ts';

const file = (over = {}) => ({
  date: '2026-11-26',
  machine: { os: 'darwin', arch: 'arm64', cpu: 'Apple M4 Pro', memory: 51539607552 },
  runs: 3,
  seconds: 10,
  versions: { nsgo: 'b0af50f' },
  size: { nsgo: 12338322 },
  cases: { counter: { nsgo: { startup: 1060.3, memory: 31311024, cpu: 0.4 } } },
  ...over,
});

describe('parseResults', () => {
  test('reads a file with or without its schema', () => {
    expect(parseResults('darwin', file()).results.cases.counter.nsgo.startup).toBe(1060.3);
    expect(parseResults('darwin', file({ schema: 1 })).unknown).toEqual([]);
  });

  test('leaves out and names frameworks and cases it does not know', () => {
    const { results, unknown } = parseResults('darwin', file({ size: { nsgo: 1, other: 2 }, cases: { grid: {} } }));
    expect(results.size).toEqual({ nsgo: 1 });
    expect(results.cases).toEqual({});
    expect(unknown).toEqual(['other', 'grid']);
  });

  test('ignores fields it does not draw', () => {
    expect(parseResults('darwin', file({ compositorAtRest: { counter: 1 } })).results).not.toHaveProperty('compositorAtRest');
  });

  test('keeps why a program failed', () => {
    const failed = { startup: 0, memory: 0, cpu: 0, error: 'the program exited' };
    expect(parseResults('darwin', file({ cases: { list: { nsgo: failed } } })).results.cases.list.nsgo.error).toBe('the program exited');
  });

  test('refuses another schema, desktop or type, saying where', () => {
    expect(() => parseResults('darwin', file({ schema: 2 }))).toThrow('benchmark/results/darwin.json: schema');
    expect(() => parseResults('linux', file())).toThrow('machine.os');
    expect(() => parseResults('darwin', file({ cases: { counter: { nsgo: { startup: '1 s' } } } }))).toThrow('cases.counter.nsgo.startup');
  });
});
