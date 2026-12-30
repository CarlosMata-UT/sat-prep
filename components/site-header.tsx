import Link from 'next/link';
import { Bubbles } from './bubbles';
import { NavLinks } from './nav-links';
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
      <Link className="brand" href="/">
        <Bubbles marks={['blank', 'filled', 'blank']} />
        SAT Prep
      </Link>
      <NavLinks links={links} />
      <div className="account">
        <span>{name}</span>
        <form action={signOut}>
          <button type="submit" className="plain">Sign out</button>
        </form>
      </div>
    </header>
  );
}
