// A unit's number in a filled answer bubble, colored by section.
export function UnitMark({ number, section }: { number: string; section: string })
{
  return (
    <span className={`unit-mark ${section === 'Math' ? 'math' : 'reading'}`} aria-hidden="true">
      {number || '–'}
    </span>
  );
}
