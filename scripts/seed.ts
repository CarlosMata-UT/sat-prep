// Sets the two roles, links mentor and student, and loads skills and modules.
// Safe to run again: it adds missing modules. In modules an older version added, it changes
// only the title, and a lesson or a faulty explanation nobody has edited, never the questions or results.
import { createHash } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../lib/supabase/database.types.ts';
import { seedModules } from './seed-data/index.ts';
import { skills } from './seed-data/skills.ts';
import type { SeedModule } from './seed-data/types.ts';

type Client = SupabaseClient<Database>;

function requireEnv(name: string): string
{
  const value = process.env[name];
  if (!value)
  {
    throw new Error(`Set ${name} in .env.local first.`);
  }
  return value;
}

function unwrap<T>(result: { data: T; error: { message: string } | null }): NonNullable<T>
{
  if (result.error || result.data === null || result.data === undefined)
  {
    throw new Error(result.error?.message ?? 'No data returned.');
  }
  return result.data as NonNullable<T>;
}

async function findUserId(client: Client, email: string): Promise<string>
{
  const { data, error } = await client.auth.admin.listUsers({ perPage: 1000 });
  if (error)
  {
    throw error;
  }
  const user = data.users.find((item) => item.email?.toLowerCase() === email.toLowerCase());
  if (!user)
  {
    throw new Error(`No account for ${email}. Create it in Supabase first.`);
  }
  return user.id;
}

async function seedPeople(client: Client): Promise<void>
{
  const mentorId = await findUserId(client, requireEnv('MENTOR_EMAIL'));
  const studentId = await findUserId(client, requireEnv('STUDENT_EMAIL'));

  unwrap(await client.from('profiles').upsert([
    { id: mentorId, role: 'mentor', name: requireEnv('MENTOR_NAME') },
    { id: studentId, role: 'student', name: requireEnv('STUDENT_NAME') },
  ]).select());
  unwrap(await client.from('mentorships')
    .upsert({ mentor_id: mentorId, student_id: studentId })
    .select());
}

async function seedSkills(client: Client): Promise<Map<string, string>>
{
  const rows = Object.entries(skills).flatMap(([section, domains]) =>
    Object.entries(domains).flatMap(([domain, names]) =>
      names.map((name) => ({ section, domain, name }))));
  const saved = unwrap(await client.from('skills')
    .upsert(rows, { onConflict: 'section,domain,name' })
    .select('id, name'));
  return new Map(saved.map((skill) => [skill.name, skill.id]));
}

async function fillModule(
  client: Client,
  moduleId: string,
  content: SeedModule,
  skillIds: Map<string, string>,
): Promise<void>
{
  function skillId(name: string): string
  {
    const id = skillIds.get(name);
    if (!id)
    {
      throw new Error(`Unknown skill: ${name}`);
    }
    return id;
  }

  const names = [...new Set(content.questions.map((question) => question.skill))];
  unwrap(await client.from('module_skills')
    .insert(names.map((name) => ({ module_id: moduleId, skill_id: skillId(name) })))
    .select());
  unwrap(await client.from('resources')
    .insert(content.resources.map((resource, index) =>
      ({ ...resource, module_id: moduleId, position: index + 1 })))
    .select());

  for (const question of content.questions)
  {
    const { id } = unwrap(await client.from('questions')
      .insert({
        module_id: moduleId,
        skill_id: skillId(question.skill),
        prompt: question.prompt,
        choices: question.choices,
      })
      .select('id')
      .single());
    unwrap(await client.from('answer_keys')
      .insert({ question_id: id, answer: question.answer, explanation: question.explanation })
      .select());
  }

  unwrap(await client.from('modules').update({ status: 'published' }).eq('id', moduleId).select());
}

// Gives a module from an older version of this script its new title. Returns false if there is none.
async function updateFormerModule(client: Client, content: SeedModule): Promise<boolean>
{
  if (!content.formerTitle)
  {
    return false;
  }
  const [former] = unwrap(await client.from('modules').select('id, body').eq('title', content.formerTitle));
  if (!former)
  {
    return false;
  }
  const hash = createHash('sha256').update(former.body).digest('hex');
  const replaceBody = hash === content.formerBodyHash;
  unwrap(await client.from('modules')
    .update({ title: content.title, ...(replaceBody && { body: content.body }) })
    .eq('id', former.id)
    .select());
  console.log(`Renamed "${content.formerTitle}" to "${content.title}"${replaceBody ? ' and updated its lesson' : ''}.`);
  return true;
}

// Replaces explanations that an older version got wrong, unless they have been edited.
async function fixExplanations(client: Client, moduleId: string, content: SeedModule): Promise<void>
{
  const faulty = content.questions.filter((question) => question.formerExplanation);
  if (faulty.length === 0)
  {
    return;
  }
  const saved = unwrap(await client.from('questions')
    .select('id, prompt, answer_keys(explanation)')
    .eq('module_id', moduleId));
  let count = 0;
  for (const { prompt, explanation, formerExplanation } of faulty)
  {
    const match = saved.find((row) => row.prompt === prompt && row.answer_keys?.explanation === formerExplanation);
    if (match)
    {
      unwrap(await client.from('answer_keys').update({ explanation }).eq('question_id', match.id).select());
      count += 1;
    }
  }
  if (count > 0)
  {
    console.log(`Corrected ${count} explanations in "${content.title}".`);
  }
}

async function seedModule(
  client: Client,
  content: SeedModule,
  skillIds: Map<string, string>,
): Promise<void>
{
  const [existing] = unwrap(await client.from('modules').select('id').eq('title', content.title));
  if (existing)
  {
    await fixExplanations(client, existing.id, content);
    console.log(`Skipped "${content.title}": it already exists.`);
    return;
  }
  if (await updateFormerModule(client, content))
  {
    return;
  }

  const { id } = unwrap(await client.from('modules')
    .insert({ title: content.title, body: content.body, quiz_size: content.quizSize ?? 10 })
    .select('id')
    .single());
  try
  {
    await fillModule(client, id, content, skillIds);
  }
  catch (error)
  {
    // Remove the half-finished module this run created, so a new run can retry.
    await client.from('modules').delete().eq('id', id);
    throw error;
  }
  console.log(`Added "${content.title}" with ${content.questions.length} questions.`);
}

const client: Client = createClient<Database>(
  requireEnv('NEXT_PUBLIC_SUPABASE_URL'),
  requireEnv('SUPABASE_SECRET_KEY'),
  { auth: { persistSession: false } },
);

await seedPeople(client);
const skillIds = await seedSkills(client);
for (const content of seedModules)
{
  await seedModule(client, content, skillIds);
}
console.log('Done.');
