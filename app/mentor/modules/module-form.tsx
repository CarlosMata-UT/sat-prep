import { saveModule } from '../actions';
import { ActionForm } from '@/components/action-form';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';

interface Props
{
  module?: { id: string; title: string; body: string };
  skillIds?: string[];
}

export async function ModuleForm({ module, skillIds = [] }: Props)
{
  const { supabase } = await requireRole('mentor');
  const skills = unwrap(await supabase.from('skills')
    .select('id, section, domain, name')
    .order('section').order('domain').order('name'));
  const domains = [...new Set(skills.map((skill) => `${skill.section}: ${skill.domain}`))];

  return (
    <ActionForm action={saveModule.bind(null, module?.id ?? null)} submitLabel="Save module">
      <label>
        Title
        <input name="title" required maxLength={200} defaultValue={module?.title} />
      </label>
      <label>
        Lesson
        <textarea name="body" rows={16} defaultValue={module?.body} />
      </label>
      <p className="muted">
        Write the lesson in Markdown. Put math between dollar signs, like <code>$x^2$</code>. For a normal
        dollar sign, write <code>\$</code>.
      </p>
      <fieldset>
        <legend>Skills</legend>
        <p className="muted">Three or more skills give each quiz a better mix.</p>
        {domains.map((domain) => (
          <details key={domain} open={skills.some((skill) =>
            `${skill.section}: ${skill.domain}` === domain && skillIds.includes(skill.id))}
          >
            <summary>{domain}</summary>
            {skills.filter((skill) => `${skill.section}: ${skill.domain}` === domain).map((skill) => (
              <label key={skill.id} className="check">
                <input
                  type="checkbox" name="skillIds" value={skill.id}
                  defaultChecked={skillIds.includes(skill.id)}
                />
                {skill.name}
              </label>
            ))}
          </details>
        ))}
      </fieldset>
    </ActionForm>
  );
}
