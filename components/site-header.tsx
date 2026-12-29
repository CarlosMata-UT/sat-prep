import Link from 'next/link';
import { signOut } from '@/app/actions';

interface Props
{
  name: string;
  links: { href: string; label: string }[];
}

export function SiteHeader({ name, links }: Props)
{
  return (
    <header className="site-header">
      <strong>SAT Prep</strong>
      <nav>
        {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </nav>
      <span className="muted">{name}</span>
      <form action={signOut}>
        <button type="submit" className="secondary">Sign out</button>
      </form>
    </header>
  );
}
