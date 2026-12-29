import { describeStatus, type AssignmentState } from '@/lib/assignments';

export function StatusBadge({ assignment }: { assignment: AssignmentState })
{
  const { text, tone } = describeStatus(assignment);
  return <span className={`badge ${tone}`}>{text}</span>;
}
