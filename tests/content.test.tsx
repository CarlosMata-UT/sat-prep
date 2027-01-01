import { createRequire } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Markdown } from '@/components/markdown';
import { describeStatus } from '@/lib/assignments';
import { answersSchema, moduleSchema, questionSchema, resourceSchema, scheduleSchema } from '@/lib/validation';
import { seedModules } from '@/scripts/seed-data/index';
import { skills } from '@/scripts/seed-data/skills';

const ID = '3f0e8d5c-6a1b-4c2d-9e8f-0a1b2c3d4e5f';

function render(text: string): string
{
  return renderToStaticMarkup(<Markdown text={text} />);
}

describe('markdown', () =>
{
  it('removes scripts, event handlers and unsafe links', () =>
  {
    const html = render('<script>alert(1)</script><img src=x onerror=alert(1)>\n\n[x](javascript:alert(1))');
    expect(html).not.toMatch(/<script|<img|href="javascript/);
  });

  it('does not let math add unsafe links or HTML', () =>
  {
    const html = render(String.raw`$\href{javascript:alert(1)}{x}$ $\htmlData{a=b}{x}$`);
    expect(html).not.toMatch(/href=|data-a/);
  });

  it('shows inline and display math, and escaped dollar signs', () =>
  {
    expect(render('$x^2$')).toContain('class="katex"');
    expect(render('$$\nx^2\n$$')).toContain('class="katex-display"');
    expect(render(String.raw`from \$5 to \$7`)).toBe('<p>from $5 to $7</p>');
  });
});

it('uses one KaTeX version for both the styles and the markup', () =>
{
  // Different versions show exponents and subscripts at the wrong size.
  const project = createRequire(import.meta.url);
  const plugin = createRequire(project.resolve('rehype-katex'));
  expect(project.resolve('katex')).toBe(plugin.resolve('katex'));
});

describe('validation', () =>
{
  const resource = { type: 'link', title: 'T', url: 'https://example.com', position: '1' };

  it('accepts only https links that match the resource type', () =>
  {
    const valid = (changes: object) => resourceSchema.safeParse({ ...resource, ...changes }).success;
    expect(valid({})).toBe(true);
    expect(valid({ url: 'javascript:alert(1)' })).toBe(false);
    expect(valid({ url: 'http://example.com' })).toBe(false);
    expect(valid({ url: 'not a link' })).toBe(false);
    expect(valid({ type: 'youtube' })).toBe(false);
    expect(valid({ type: 'youtube', url: 'https://notyoutube.com/x' })).toBe(false);
    expect(valid({ type: 'youtube', url: 'https://www.youtube.com/watch?v=x' })).toBe(true);
    expect(valid({ type: 'khan', url: 'https://www.khanacademy.org/sat' })).toBe(true);
  });

  it('needs a due date after the release date', () =>
  {
    const dates = { kind: 'module', releaseAt: '2026-01-02T00:00:00.000Z' };
    expect(scheduleSchema.safeParse({ ...dates, dueAt: '2026-01-03T00:00:00.000Z' }).success).toBe(true);
    expect(scheduleSchema.safeParse({ ...dates, dueAt: '2026-01-02T00:00:00.000Z' }).success).toBe(false);
    expect(scheduleSchema.safeParse({ ...dates, dueAt: '' }).success).toBe(false);
  });

  it('checks answers, modules and questions', () =>
  {
    expect(answersSchema.safeParse({ [ID]: 'A' }).success).toBe(true);
    expect(answersSchema.safeParse({ [ID]: 'E' }).success).toBe(false);
    expect(answersSchema.safeParse({ x: 'A' }).success).toBe(false);
    expect(moduleSchema.safeParse({ title: ' ', body: '', skillIds: [ID] }).success).toBe(false);
    expect(questionSchema.safeParse({
      skillId: ID, prompt: 'Q', choices: ['1', '2', '3'], answer: 'A', explanation: 'E',
    }).success).toBe(false);
  });
});

it('describes assignment status', () =>
{
  const now = Date.parse('2026-06-10T00:00:00Z');
  const label = (status: string, due: string, completed: string | null = null) =>
    describeStatus({ status, due_at: due, completed_at: completed }, now).text;
  expect(label('assigned', '2026-06-11T00:00:00Z')).toBe('Not started');
  expect(label('in_progress', '2026-06-11T00:00:00Z')).toBe('In progress');
  expect(label('in_progress', '2026-06-09T00:00:00Z')).toBe('Overdue');
  expect(label('completed', '2026-06-09T00:00:00Z', '2026-06-08T00:00:00Z')).toBe('Completed');
  expect(label('completed', '2026-06-07T00:00:00Z', '2026-06-08T00:00:00Z')).toBe('Completed late');
});

it('covers every SAT skill in the seed modules', () =>
{
  const known = Object.values(skills).flatMap((domains) => Object.values(domains).flat());
  const used = new Set(seedModules.flatMap((module) => module.questions.map((question) => question.skill)));
  expect(known.filter((skill) => !used.has(skill))).toEqual([]);
});

it('never names a choice by its position, which changes when choices are shuffled', () =>
{
  const faulty = seedModules.flatMap((module) => module.questions.map((question) => question.explanation))
    .filter((text) => /(first|second|third|fourth|last) choice/i.test(text));
  expect(faulty).toEqual([]);
});

it('asks no question in two modules', () =>
{
  const prompts = seedModules.flatMap((module) => module.questions.map((question) => question.prompt));
  expect(new Set(prompts).size).toBe(prompts.length);
});

describe.each(seedModules)('seed module "$title"', (module) =>
{
  const known = Object.values(skills).flatMap((domains) => Object.values(domains).flat());

  it('has a full pool of distinct questions with known skills and distinct choices', () =>
  {
    const pool = (module.quizSize ?? 10) * 2;
    expect(module.questions).toHaveLength(pool);
    expect(new Set(module.questions.map((question) => question.prompt)).size).toBe(pool);
    for (const question of module.questions)
    {
      expect(known).toContain(question.skill);
      expect(new Set(question.choices).size).toBe(4);
    }
  });

  it('covers the right number of skills and uses each answer letter equally', () =>
  {
    const count = new Set(module.questions.map((question) => question.skill)).size;
    if (module.title.includes('exam'))
    {
      expect(module.quizSize).toBe(20);
      expect(count).toBeGreaterThanOrEqual(2);
    }
    else
    {
      expect(module.title.includes('Review:') ? count >= 3 : count === 1).toBe(true);
    }
    for (const letter of ['A', 'B', 'C', 'D'])
    {
      expect(module.questions.filter((question) => question.answer === letter)).toHaveLength(module.questions.length / 4);
    }
  });

  it('renders without math errors or stray bold marks', () =>
  {
    const texts = module.questions.flatMap((question) =>
      [question.prompt, question.explanation, ...question.choices]);
    for (const text of [module.body, ...texts])
    {
      expect(render(text)).not.toMatch(/katex-error|\*\*/);
    }
  });
});
