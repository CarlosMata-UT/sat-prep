'use client';

import { useState } from 'react';
import { useMounted } from './use-mounted';

interface Props
{
  label: string;
  name: string;
  defaultIso?: string;
}

function toLocalInput(iso: string): string
{
  const date = new Date(iso);
  const shifted = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return shifted.toISOString().slice(0, 16);
}

function toIso(local: string): string
{
  const time = Date.parse(local);
  return Number.isNaN(time) ? '' : new Date(time).toISOString();
}

function LocalInput({ label, name, defaultIso }: Props)
{
  const [value, setValue] = useState(defaultIso ? toLocalInput(defaultIso) : '');
  return (
    <label>
      {label}
      <input type="datetime-local" required value={value} onChange={(event) => setValue(event.target.value)} />
      <input type="hidden" name={name} value={toIso(value)} />
    </label>
  );
}

// Shows and reads the time in the browser's time zone, and submits it as UTC.
export function DateTimeField(props: Props)
{
  if (!useMounted())
  {
    return (
      <label>
        {props.label}
        <input type="datetime-local" disabled />
      </label>
    );
  }
  return <LocalInput {...props} />;
}
