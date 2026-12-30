import Link from 'next/link';
import type { ReactNode } from 'react';

interface Props
{
  title: ReactNode;
  back?: { href: string; label: string };
  children?: ReactNode;
  aside?: ReactNode;
}

// The yellow band at the top of every page.
export function PageHeader({ title, back, children, aside }: Props)
{
  return (
    <div className="page-head">
      <div className="page-head-inner">
        <div className="page-head-text">
          {back && <Link className="back" href={back.href}>← {back.label}</Link>}
          <h1>{title}</h1>
          {children}
        </div>
        {aside}
      </div>
    </div>
  );
}
