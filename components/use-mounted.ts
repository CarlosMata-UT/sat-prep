'use client';

import { useSyncExternalStore } from 'react';

function subscribe()
{
  return () => undefined;
}

// False on the server and during hydration, then true. The server does not know
// the reader's time zone, so dates wait for this.
export function useMounted(): boolean
{
  return useSyncExternalStore(subscribe, () => true, () => false);
}
