'use client';

import { useMemo, useSyncExternalStore } from 'react';
import type { LETTERS } from '@/lib/letters';

type Picks = Record<string, typeof LETTERS[number]>;

const listeners = new Set<() => void>();

// Used when the browser blocks localStorage, so the quiz still works.
const memory = new Map<string, string>();

function read(key: string): string
{
  try
  {
    return localStorage.getItem(key) ?? memory.get(key) ?? '{}';
  }
  catch
  {
    return memory.get(key) ?? '{}';
  }
}

function write(key: string, value: string | null)
{
  if (value === null)
  {
    memory.delete(key);
  }
  else
  {
    memory.set(key, value);
  }
  try
  {
    if (value === null)
    {
      localStorage.removeItem(key);
    }
    else
    {
      localStorage.setItem(key, value);
    }
  }
  catch
  {
    // The copy in memory is enough until the page is refreshed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void)
{
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () =>
  {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function parse(raw: string): Picks
{
  try
  {
    return JSON.parse(raw) as Picks;
  }
  catch
  {
    return {};
  }
}

// Selected answers, kept in this browser so that a refresh does not lose them.
export function usePicks(attemptId: string)
{
  const key = `quiz-picks:${attemptId}`;
  const raw = useSyncExternalStore(subscribe, () => read(key), () => '{}');
  const picks = useMemo(() => parse(raw), [raw]);

  return {
    picks,
    pick: (questionId: string, letter: Picks[string]) =>
      write(key, JSON.stringify({ ...parse(read(key)), [questionId]: letter })),
    clear: () => write(key, null),
  };
}
