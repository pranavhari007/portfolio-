import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen w-full bg-theme-primary text-theme-primary overflow-x-hidden transition-colors duration-300">
      <main>{children}</main>
    </div>
  );
}
