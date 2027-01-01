import { LETTERS } from '@/lib/letters';

export interface SheetRow
{
  picked: string | null;
  // Only known after submission.
  correct?: string;
  // Where the row leads. Null when its question is not on the page.
  href?: string | null;
}

interface Props
{
  rows: SheetRow[];
  summary: string;
  label?: string;
}

function describeRow(row: SheetRow): string
{
  if (!row.picked)
  {
    return 'not answered';
  }
  if (row.correct === undefined)
  {
    return 'answered';
  }
  return row.picked === row.correct ? 'correct' : 'incorrect';
}

function bubbleTone(row: SheetRow, letter: string): string | undefined
{
  if (row.correct === undefined)
  {
    return letter === row.picked ? 'filled' : undefined;
  }
  if (letter === row.picked)
  {
    return letter === row.correct ? 'right' : 'wrong';
  }
  return letter === row.correct ? 'missed' : undefined;
}

function rowTone(row: SheetRow): string | undefined
{
  if (row.correct === undefined)
  {
    return row.picked ? 'filled' : undefined;
  }
  return row.picked === row.correct ? 'right' : 'wrong';
}

// The answer sheet beside a quiz. Each row links to its question. On a phone only
// the numbers show, in one line.
export function QuizSheet({ rows, summary, label = 'Questions' }: Props)
{
  return (
    <nav className="sheet" aria-label={label}>
      <strong className="sheet-summary">{summary}</strong>
      <div className="sheet-rows">
        {rows.map((row, index) =>
        {
          const { href = `#question-${index + 1}` } = row;
          const description = `Question ${index + 1}, ${describeRow(row)}`;
          const content = (
            <>
              <span className="sheet-number">{index + 1}</span>
              {LETTERS.map((letter) => <i key={letter} className={bubbleTone(row, letter)}>{letter}</i>)}
            </>
          );
          return href === null
            ? <div key={index} role="img" className={rowTone(row)} aria-label={description}>{content}</div>
            : <a key={index} href={href} className={rowTone(row)} aria-label={description}>{content}</a>;
        })}
      </div>
    </nav>
  );
}
