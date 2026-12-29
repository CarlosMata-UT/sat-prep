import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site-header';
import { requireRole } from '@/lib/auth';

const LINKS = [{ href: '/student', label: 'My modules' }];

export default async function StudentLayout({ children }: { children: ReactNode })
{
  const { profile } = await requireRole('student');
  return (
    <>
      <SiteHeader name={profile.name} links={LINKS} />
      <main>{children}</main>
    </>
  );
}
