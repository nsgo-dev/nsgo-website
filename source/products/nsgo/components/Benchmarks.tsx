// The Benchmarks page: bar charts per case, desktop switcher built on
// @ui-sdk/solid/segmented-control, features comparison table, and methodology.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/solid/segmented-control';
import { ActionButton, Page } from '../../../src/kit/components';
import { DATE_LOCALES, type SiteLang } from '../../../src/locales';
import { benchmarkCopies } from '../lib/benchmark-copy';
import {
  caseIds,
  desktops,
  features,
  formatBytes,
  formatMs,
  formatPercent,
  frameworks,
  results,
  supportText,
  type CaseId,
  type DesktopId,
  type FrameworkId,
  type Measure,
  type Results,
} from '../lib/benchmarks';
import Icon from '../../../src/components/Icon';

interface Row {
  id: FrameworkId;
  name: string;
  color: string;
  parts: number[];
  label: string;
  failed?: boolean;
}

interface Chart {
  title: string;
  note?: string;
  rows: Row[];
  max: number;
  higher?: boolean;
  best?: string;
}

const total = (row: Row) => row.parts.reduce((a, b) => a + b, 0);

function bestOf(rows: Row[]): string | undefined {
  const ok = rows.filter((r) => !r.failed);
  return ok.length > 1 && ok.some((r) => r.label !== ok[0].label) ? ok[0].label : undefined;
}

function ranked(rows: Row[], higher = false): Row[] {
  return [...rows].sort((a, b) => Number(!!a.failed) - Number(!!b.failed) || (higher ? total(b) - total(a) : total(a) - total(b)));
}

const measured = (r: Results) =>
  frameworks.filter((f) => r.size[f.id] !== undefined || Object.values(r.cases).some((c) => c?.[f.id] !== undefined));

const repo = 'https://github.com/nsgo-dev/nsgo';
const defaultDesktop: DesktopId = desktops.find((d) => results[d.id])?.id ?? desktops[0].id;

export function Benchmarks(props: { lang: SiteLang }): JSX.Element {
  const copy = createMemo(() => benchmarkCopies[props.lang]);
  const [desktop, setDesktop] = createSignal<DesktopId>(defaultDesktop);

  const chart = (
    r: Results,
    c: CaseId,
    title: string,
    value: (m: Measure) => number[] | undefined,
    label: (v: number[]) => string,
    note?: string,
    higher = false,
  ): Chart => {
    const rows = measured(r).map((f) => {
      const m = r.cases[c]?.[f.id];
      const parts = m && !m.error ? value(m) : undefined;
      return { id: f.id, name: f.name, color: f.color, parts: parts ?? [], label: parts ? label(parts) : copy().failed, failed: !parts };
    });
    const max = Math.max(...rows.map(total), 1e-9);
    const sorted = ranked(rows, higher);
    return { title, note, rows: sorted, max, higher, best: bestOf(sorted) };
  };

  const chartsFor = (r: Results, c: CaseId): Chart[] => {
    const cp = copy();
    const startup = chart(r, c, cp.metrics.startup, (m) => [m.startup], ([v]) => formatMs(v));
    const memory = chart(r, c, cp.metrics.memory, (m) => [m.memory], ([v]) => formatBytes(v));
    if (c === 'counter') {
      const rows = measured(r).map((f) => {
        const size = r.size[f.id];
        return { id: f.id, name: f.name, color: f.color, parts: size ? [size] : [], label: size ? formatBytes(size) : cp.failed, failed: !size };
      });
      const sorted = ranked(rows);
      const size: Chart = { title: cp.metrics.size, rows: sorted, max: Math.max(...rows.map(total), 1), best: bestOf(sorted) };
      return [startup, memory, size];
    }
    const cpu = chart(
      r,
      c,
      cp.metrics.cpu,
      (m) => [m.cpu, m.compositor ?? 0],
      ([app, comp]) => formatPercent(app + comp),
      cp.cpuNote,
    );
    const fps = chart(r, c, cp.metrics.fps, (m) => (m.fps ? [m.fps] : undefined), ([v]) => v.toFixed(0), cp.fpsNote, true);
    return [cpu, memory, fps];
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(DATE_LOCALES[props.lang], { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Page lang={props.lang} title={copy().title} description={copy().description}>
      <div class="bench">
        <section class="bench-hero">
          <div class="container">
            <h1>{copy().heading}</h1>
            <p class="bench-hero__lead">{copy().lead}</p>
            <ul class="bench-hero__frameworks">
              <For each={frameworks}>
                {(f) => (
                  <li style={{ '--fw': f.color }}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer">
                      <i />
                      {f.name}
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </section>

        <section class="bench-results" data-desktop={desktop()}>
          <div class="container">
            <For each={caseIds}>
              {(c) => (
                <article class="bench-case">
                  <header class="bench-case__head">
                    <div>
                      <h2>{copy().cases[c].title}</h2>
                      <p>{copy().cases[c].body}</p>
                    </div>
                    <SegmentedControl
                      class="bench-switch"
                      aria-label={copy().desktops}
                      value={desktop()}
                      onValueChange={(val) => setDesktop(val as DesktopId)}
                    >
                      <For each={desktops}>
                        {(d) => (
                          <SegmentedControlItem value={d.id} data-desktop={d.id}>
                            {d.name}
                          </SegmentedControlItem>
                        )}
                      </For>
                    </SegmentedControl>
                  </header>
                  <For each={desktops}>
                    {(d) => {
                      const r = results[d.id];
                      return (
                        <div class="bench-panel" data-for={d.id}>
                          <Show when={r} fallback={<p class="bench-missing">{copy().missing}</p>}>
                            {(res) => (
                              <div class="bench-charts">
                                <For each={chartsFor(res(), c)}>
                                  {(ch) => (
                                    <figure class="bench-chart">
                                      <figcaption>
                                        <span class="bench-chart__title">{ch.title}</span>
                                        <span class="bench-chart__hint">{ch.higher ? copy().higher : copy().lower}</span>
                                      </figcaption>
                                      <ul>
                                        <For each={ch.rows}>
                                          {(row) => (
                                            <li
                                              class={{
                                                'bench-bar': true,
                                                'is-nsgo': row.id === 'nsgo',
                                                'is-failed': Boolean(row.failed),
                                              }}
                                              style={{ '--fw': row.color }}
                                            >
                                              <span class="bench-bar__name">
                                                <i />
                                                {row.name}
                                              </span>
                                              <span class="bench-bar__track">
                                                <For each={row.parts}>
                                                  {(v, i) => (
                                                    <span
                                                      class={{
                                                        'bench-bar__fill': true,
                                                        'bench-bar__fill--second': i() > 0,
                                                      }}
                                                      style={{ width: `${(v / ch.max) * 100}%` }}
                                                    />
                                                  )}
                                                </For>
                                              </span>
                                              <span class="bench-bar__value">
                                                <Show when={!row.failed && row.label === ch.best}>
                                                  <b class="bench-bar__best">{copy().best}</b>
                                                </Show>
                                                {row.label}
                                              </span>
                                            </li>
                                          )}
                                        </For>
                                      </ul>
                                      <Show when={ch.title === copy().metrics.cpu}>
                                        <p class="bench-legend">
                                          <span>
                                            <i class="bench-legend__app" />
                                            {copy().app}
                                          </span>
                                          <span>
                                            <i class="bench-legend__compositor" />
                                            {copy().compositor}
                                          </span>
                                        </p>
                                      </Show>
                                      <Show when={ch.note}>
                                        {(note) => <p class="bench-chart__note">{note()}</p>}
                                      </Show>
                                    </figure>
                                  )}
                                </For>
                              </div>
                            )}
                          </Show>
                        </div>
                      );
                    }}
                  </For>
                </article>
              )}
            </For>

            <For each={desktops}>
              {(d) => {
                const r = results[d.id];
                return (
                  <Show when={r}>
                    {(res) => (
                      <div class="bench-panel bench-about" data-for={d.id}>
                        <p>
                          {copy().machine(
                            formatDate(res().date),
                            res().machine.cpu,
                            formatBytes(res().machine.memory),
                            res().runs,
                            res().seconds,
                          )}
                        </p>
                        <dl class="bench-versions">
                          <dt>{copy().versions}</dt>
                          <For each={frameworks}>
                            {(f) => (
                              <Show when={res().versions[f.id]}>
                                {(ver) => (
                                  <dd>
                                    <b>{f.name}</b> {ver()}
                                  </dd>
                                )}
                              </Show>
                            )}
                          </For>
                        </dl>
                      </div>
                    )}
                  </Show>
                );
              }}
            </For>
          </div>
        </section>

        <section class="bench-section bench-section--soft">
          <div class="container">
            <div class="bench-section__head">
              <h2>{copy().features.title}</h2>
            </div>
            <div class="bench-table-wrap">
              <table class="bench-table">
                <thead>
                  <tr>
                    <th />
                    <For each={frameworks}>
                      {(f) => (
                        <th scope="col" class={{ 'is-nsgo': f.id === 'nsgo' }}>
                          {f.name}
                        </th>
                      )}
                    </For>
                  </tr>
                </thead>
                <For each={features}>
                  {(group) => (
                    <tbody>
                      <tr class="bench-table__group">
                        <th scope="rowgroup" colspan={frameworks.length + 1}>
                          {group[props.lang]}
                        </th>
                      </tr>
                      <For each={group.rows}>
                        {(row) => (
                          <tr>
                            <th scope="row">{row[props.lang]}</th>
                            <For each={frameworks}>
                              {(f) => {
                                const v = row.values[f.id];
                                const text = () => supportText(v, props.lang);
                                return (
                                  <td class={{ 'is-nsgo': f.id === 'nsgo' }}>
                                    {text() ? (
                                      <span class="bench-table__text">{text()}</span>
                                    ) : v ? (
                                      <span class="bench-table__yes" aria-label={copy().features.yes}>
                                        <Icon name="check" size={16} />
                                      </span>
                                    ) : (
                                      <span class="bench-table__no" aria-label={copy().features.no}>
                                        —
                                      </span>
                                    )}
                                  </td>
                                );
                              }}
                            </For>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  )}
                </For>
              </table>
            </div>
          </div>
        </section>

        <section class="bench-section">
          <div class="container">
            <div class="bench-section__head">
              <h2>{copy().method.title}</h2>
            </div>
            <ul class="bench-method">
              <For each={copy().method.items}>{(item) => <li>{item}</li>}</For>
            </ul>
            <aside class="bench-fair">
              <div>
                <h2>{copy().fair.title}</h2>
                <p>{copy().fair.body}</p>
              </div>
              <div class="bench-fair__actions">
                <ActionButton lang={props.lang} index={1} action={{ label: copy().method.source, href: `${repo}/tree/main/benchmark`, icon: 'github' }} />
                <ActionButton lang={props.lang} index={0} action={{ label: copy().fair.action, href: `${repo}/issues` }} />
              </div>
            </aside>
          </div>
        </section>
      </div>
    </Page>
  );
}

export default Benchmarks;
