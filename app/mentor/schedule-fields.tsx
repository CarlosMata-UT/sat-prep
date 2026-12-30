import { DateTimeField } from '@/components/date-time-field';

interface Props
{
  kind?: string;
  releaseAt: string;
  dueAt?: string;
}

export function ScheduleFields({ kind = 'module', releaseAt, dueAt }: Props)
{
  return (
    <>
      <label>
        What to do
        <select name="kind" defaultValue={kind}>
          <option value="module">Lesson and quiz</option>
          <option value="quiz_only">Quiz only</option>
        </select>
      </label>
      <div className="pair">
        <DateTimeField label="Release" name="releaseAt" defaultIso={releaseAt} />
        <DateTimeField label="Due" name="dueAt" defaultIso={dueAt} />
      </div>
    </>
  );
}
