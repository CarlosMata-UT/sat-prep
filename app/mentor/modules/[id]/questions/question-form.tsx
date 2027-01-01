import { saveQuestion } from '../../../actions';
import { ActionForm } from '@/components/action-form';
import { requireRole } from '@/lib/auth';
import { unwrap } from '@/lib/errors';
import { LETTERS } from '@/lib/letters';

interface Props
{
  moduleId: string;
  question?: {
    id: string;
    skillId: string;
    prompt: string;
    choices: string[];
    answer?: string;
    explanation?: string;
  };
}

export async function QuestionForm({ moduleId, question }: Props)
{
  const { supabase } = await requireRole('mentor');
  const skills = unwrap(await supabase.from('module_skills')
    .select('skill_id, skills(name)')
    .eq('module_id', moduleId));

  return (
    <ActionForm action={saveQuestion.bind(null, moduleId, question?.id ?? null)} submitLabel="Save question">
      <p className="muted">
        Markdown works in every field. Put math between dollar signs, like <code>$x^2$</code>. For a normal
        dollar sign, write <code>\$</code>.
      </p>
      <label>
        Skill
        <select name="skillId" defaultValue={question?.skillId}>
          {skills.map((row) => <option key={row.skill_id} value={row.skill_id}>{row.skills?.name}</option>)}
        </select>
      </label>
      <label>
        Question
        <textarea name="prompt" rows={6} required defaultValue={question?.prompt} />
      </label>
      <fieldset>
        <legend>Choices (select the correct one)</legend>
        {LETTERS.map((letter, index) => (
          <div key={letter} className="choice-edit">
            <label className="answer">
              <input type="radio" name="answer" value={letter} required defaultChecked={question?.answer === letter} />
              <span className="letter">{letter}</span>
            </label>
            <input
              name="choices" aria-label={`Choice ${letter}`} required maxLength={1000}
              defaultValue={question?.choices[index]}
            />
          </div>
        ))}
      </fieldset>
      <label>
        Explanation
        <textarea name="explanation" rows={4} required defaultValue={question?.explanation} />
      </label>
    </ActionForm>
  );
}
