interface Props
{
  resource?: { type: string; title: string; url: string; position: number };
  nextPosition?: number;
}

export function ResourceFields({ resource, nextPosition }: Props)
{
  return (
    <div className="pair">
      <label>
        Type
        <select name="type" defaultValue={resource?.type ?? 'youtube'}>
          <option value="youtube">YouTube</option>
          <option value="khan">Khan Academy</option>
          <option value="link">Other link</option>
        </select>
      </label>
      <label>
        Title
        <input name="title" required maxLength={200} defaultValue={resource?.title} />
      </label>
      <label>
        Link
        <input name="url" type="url" required placeholder="https://" defaultValue={resource?.url} />
      </label>
      <label>
        Position
        <input name="position" type="number" min={1} required defaultValue={resource?.position ?? nextPosition} />
      </label>
    </div>
  );
}
