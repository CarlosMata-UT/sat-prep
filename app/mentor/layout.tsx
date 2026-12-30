import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site-header';
import { requireRole } from '@/lib/auth';

const LINKS = [
  { href: '/mentor', label: 'Timeline' },
  { href: '/mentor/review', label: 'Needs attention' },
  { href: '/mentor/modules', label: 'Modules' },
  { href: '/mentor/assign', label: 'Assign' },
];

export default async function MentorLayout({ children }: { children: ReactNode })
{
  const { profile } = await requireRole('mentor');
  return (
    <>
      <SiteHeader name={profile.name} links={LINKS} />
      <main>{children}</main>
    </>
  );
}
