// A unit's number in a filled answer bubble, in the unit's own color.
export function UnitMark({ number }: { number: string })
{
  return <span className={`unit-mark unit-${number}`} aria-hidden="true">{number || '–'}</span>;
}
