export type Mark = 'right' | 'wrong' | 'filled' | 'blank';

// A row of answer-sheet bubbles. It is decoration: the same facts are always
// written next to it, so screen readers skip it.
export function Bubbles({ marks }: { marks: Mark[] })
{
  return (
    <span className="bubbles" aria-hidden="true">
      {marks.map((mark, index) => <i key={index} className={mark} />)}
    </span>
  );
}

// Every quiz has 10 questions, so 70% is 7 bubbles.
export function ScoreBubbles({ score }: { score: number })
{
  const right = Math.round(score / 10);
  return <Bubbles marks={Array.from({ length: 10 }, (_, index) => (index < right ? 'right' : 'wrong'))} />;
}
