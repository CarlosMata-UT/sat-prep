export interface AssignmentState
{
  status: string;
  due_at: string;
  completed_at: string | null;
}

export interface StatusLabel
{
  text: string;
  tone: 'neutral' | 'active' | 'good' | 'late';
}

export function isPast(iso: string, now = Date.now()): boolean
{
  return Date.parse(iso) <= now;
}

export function describeStatus(assignment: AssignmentState, now = Date.now()): StatusLabel
{
  if (assignment.completed_at)
  {
    const late = Date.parse(assignment.completed_at) > Date.parse(assignment.due_at);
    return { text: late ? 'Completed late' : 'Completed', tone: 'good' };
  }
  if (isPast(assignment.due_at, now))
  {
    return { text: 'Overdue', tone: 'late' };
  }
  if (assignment.status === 'in_progress')
  {
    return { text: 'In progress', tone: 'active' };
  }
  return { text: 'Not started', tone: 'neutral' };
}

export function describeKind(kind: string): string
{
  return kind === 'quiz_only' ? 'Quiz only' : 'Lesson and quiz';
}
