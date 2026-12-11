/**
 * MarketingBlocks.tsx
 * -----------------
 * Presentational sections shared by several marketing pages. Values come from
 * the same constants the app uses, so the marketing copy cannot drift from
 * what the product actually supports.
 *
 * @module src/components/marketing/MarketingBlocks
 */

import { Check, Minus } from 'lucide-react';
import { ACADEMIC_LEVELS, CITATION_STYLES, ESSAY_TYPES } from '@/libs/validations/essay';
import page from '@/styles/pages/marketing.module.scss';

/** Essay types, academic levels and citation styles Scriverly supports. */
export function SupportedOptions() {
  const groups = [
    { label: 'Essay types',     items: ESSAY_TYPES.map(t => t.label) },
    { label: 'Academic levels', items: ACADEMIC_LEVELS.map(l => l.label) },
    { label: 'Citation styles', items: CITATION_STYLES.map(c => c.label) },
  ];

  return (
    <div className={page.supportedGrid}>
      {groups.map(group => (
        <div key={group.label} className={page.supportedGroup}>
          <h3 className={page.supportedLabel}>{group.label}</h3>
          <ul className={page.chipList}>
            {group.items.map(item => <li key={item} className={page.chip}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

type Cell = boolean | string;

const comparisonRows: Array<{ label: string; scriverly: Cell; checker: Cell; writer: Cell }> = [
  { label: 'Feedback tailored to essay type and academic level', scriverly: true,  checker: false,             writer: false },
  { label: 'Scores structure and argument, not just sentences', scriverly: true,  checker: false,             writer: false },
  { label: 'Explains the reason behind each correction',        scriverly: true,  checker: 'Sometimes',       writer: false },
  { label: 'Outlines with talking points for your topic',        scriverly: true,  checker: false,             writer: 'Writes full text' },
  { label: 'Word goals, due dates and progress tracking',         scriverly: true,  checker: false,             writer: false },
  { label: 'The words in the essay are yours',                    scriverly: true,  checker: true,              writer: false },
];

function CellValue({ value }: { value: Cell }) {
  if (typeof value === 'string') return <span className={page.compareText}>{value}</span>;
  return value
    ? <><Check size={16} className={page.compareYes} aria-hidden="true" /><span className="sr-only">Yes</span></>
    : <><Minus size={16} className={page.compareNo} aria-hidden="true" /><span className="sr-only">No</span></>;
}

/** Scriverly against the two kinds of tool students usually reach for instead. */
export function ComparisonTable() {
  return (
    <div className={page.compareWrap}>
      <table className={page.compareTable}>
        <caption className="sr-only">How Scriverly compares with grammar checkers and AI essay writers</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Capability</span></th>
            <th scope="col" className={page.compareHighlight}>Scriverly</th>
            <th scope="col">Typical grammar checker</th>
            <th scope="col">AI essay writer</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(row => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className={page.compareHighlight}><CellValue value={row.scriverly} /></td>
              <td><CellValue value={row.checker} /></td>
              <td><CellValue value={row.writer} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A static, illustrative analysis result. Labelled as an example so nobody
 * mistakes it for a real student's score.
 */
export function SampleAnalysis() {
  const breakdown = [
    { label: 'Clarity',         value: 82 },
    { label: 'Structure',       value: 74 },
    { label: 'Style alignment', value: 79 },
    { label: 'Grammar',         value: 91 },
    { label: 'Vocabulary',      value: 70 },
  ];

  return (
    <figure className={page.sample}>
      <div className={page.sampleHeader}>
        <div>
          <p className={page.sampleEyebrow}>Example analysis · Argumentative · Undergraduate</p>
          <p className={page.sampleTitle}>Should schools restrict phone use in lessons?</p>
        </div>
        <p className={page.sampleScore} aria-label="Overall score 78 out of 100">78<span>/100</span></p>
      </div>

      <ul className={page.sampleBars}>
        {breakdown.map(b => (
          <li key={b.label}>
            <span className={page.sampleBarLabel}>{b.label}</span>
            <span className={page.sampleBarTrack} aria-hidden="true">
              <span className={page.sampleBarFill} style={{ width: `${b.value}%` }} />
            </span>
            <span className={page.sampleBarValue}>{b.value}</span>
          </li>
        ))}
      </ul>

      <div className={page.sampleRec}>
        <p className={page.sampleRecMeta}><span>Structure</span> · High priority</p>
        <p className={page.sampleRecText}>
          Your second body paragraph introduces evidence but never explains how it supports the thesis.
        </p>
        <p className={page.sampleBefore}>“Studies show phones are distracting.”</p>
        <p className={page.sampleAfter}>
          “Because students recall less when a phone is merely visible, a restriction helps even those who would never use it in class.”
        </p>
      </div>

      <figcaption className={page.sampleCaption}>
        Illustrative example. Real analyses are generated from your own draft.
      </figcaption>
    </figure>
  );
}
