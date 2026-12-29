'use client';

import { useMounted } from './use-mounted';

export function LocalTime({ iso }: { iso: string })
{
  const mounted = useMounted();
  const text = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: mounted ? undefined : 'UTC',
  }).format(new Date(iso));

  return <time dateTime={iso}>{mounted ? text : `${text} UTC`}</time>;
}
