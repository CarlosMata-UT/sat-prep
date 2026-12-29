import { notFound } from 'next/navigation';
import { z } from 'zod';
import { LETTERS } from './letters';

export interface FormState
{
  error?: string;
}

const uuid = z.uuid();
const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `${label} is too long.`);

export const loginSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

export const moduleSchema = z.object({
  title: requiredText('Title', 200),
  body: z.string().max(100_000, 'The lesson is too long.'),
  skillIds: z.array(uuid).min(1, 'Choose at least one skill.'),
});

const RESOURCE_HOSTS: Record<string, string[]> = {
  youtube: ['youtube.com', 'youtu.be'],
  khan: ['khanacademy.org'],
};

export const resourceSchema = z.object({
  type: z.enum(['youtube', 'khan', 'link']),
  title: requiredText('Title', 200),
  url: z.url({ protocol: /^https$/, error: 'Enter a full link that starts with https://', abort: true }).max(2000),
  position: z.coerce.number().int().min(1, 'Position must be 1 or more.').max(1000),
}).refine(({ type, url }) =>
{
  const hosts = RESOURCE_HOSTS[type];
  const host = new URL(url).hostname;
  return !hosts || hosts.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
}, 'The link does not match the resource type.');

export const questionSchema = z.object({
  skillId: z.uuid('Choose a skill.'),
  prompt: requiredText('Question', 10_000),
  choices: z.array(requiredText('Every choice', 1000)).length(4),
  answer: z.enum(LETTERS, 'Choose the correct answer.'),
  explanation: requiredText('Explanation', 10_000),
});

const dateTime = (label: string) => z.iso.datetime(`${label} is required.`);

export const scheduleSchema = z.object({
  kind: z.enum(['module', 'quiz_only']),
  releaseAt: dateTime('Release date'),
  dueAt: dateTime('Due date'),
}).refine(({ releaseAt, dueAt }) => Date.parse(dueAt) > Date.parse(releaseAt), 'The due date must be after the release date.');

export const assigneeSchema = z.object({
  studentId: z.uuid('Choose a student.'),
  moduleId: z.uuid('Choose a module.'),
});

export const answersSchema = z.record(uuid, z.enum(LETTERS));

export const choicesSchema = z.array(z.string()).length(4);

export function firstError(error: z.ZodError): string
{
  return error.issues[0]?.message ?? 'Check the form and try again.';
}

// For ids in URLs: anything that is not an id is a missing page.
export function idOrNotFound(value: string): string
{
  const result = uuid.safeParse(value);
  if (!result.success)
  {
    notFound();
  }
  return result.data;
}

// For ids passed to server actions.
export function parseId(value: unknown): string
{
  return uuid.parse(value);
}
