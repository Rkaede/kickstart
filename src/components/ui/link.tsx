import { Link as WouterLink } from 'wouter';

export function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <WouterLink href={href} className="text-blue-500 hover:underline">
      {children}
    </WouterLink>
  );
}
