import { Link, useLocation } from 'wouter';
import { cn } from '~/utils';

export function Sidebar({ className }: { className?: string }) {
  return (
    <ul className={cn('menu bg-base-200 rounded-box w-56 h-screen sticky top-0', className)}>
      <li className="menu-title">Pages</li>
      <SidebarItem href="/">Home</SidebarItem>
      <SidebarItem href="/about">About</SidebarItem>
    </ul>
  );
}

export function SidebarItem({ href, children }: { href: string; children: React.ReactNode }) {
  const [location] = useLocation();
  const isActive = location === href;

  return (
    <li>
      <Link href={href} className={cn({ 'menu-active': isActive })}>
        {children}
      </Link>
    </li>
  );
}
