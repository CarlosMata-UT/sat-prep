import { LETTERS } from '@/lib/letters';

export interface SheetRow
{
  picked: string | null;
  // Only known after submission.
  correct?: string;
}

interface Props
{
  rows: SheetRow[];
  summary: string;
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
export function QuizSheet({ rows, summary }: Props)
{
  return (
    <nav className="sheet" aria-label="Questions">
      <strong className="sheet-summary">{summary}</strong>
      <div className="sheet-rows">
        {rows.map((row, index) => (
          <a
            key={index} href={`#question-${index + 1}`} className={rowTone(row)}
            aria-label={`Question ${index + 1}, ${describeRow(row)}`}
          >
            <span className="sheet-number">{index + 1}</span>
            {LETTERS.map((letter) => <i key={letter} className={bubbleTone(row, letter)}>{letter}</i>)}
          </a>
        ))}
      </div>
    </nav>
  );
}
