'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Props
{
  links: { href: string; label: string }[];
}

export function NavLinks({ links }: Props)
{
  const path = usePathname();
  // The longest match wins, so /mentor is not also current on /mentor/modules.
  const current = links
    .filter((link) => path === link.href || path.startsWith(`${link.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];

  return (
    <nav aria-label="Main">
      {links.map((link) => (
        <Link key={link.href} href={link.href} aria-current={link === current ? 'page' : undefined}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
