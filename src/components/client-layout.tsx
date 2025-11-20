'use client';

import { usePathname } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './app-sidebar';
import { AppHeader } from './app-header';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  const isReaderPage = pathname.startsWith('/read/');
  const isHomePage = pathname === '/';

  if (isReaderPage) {
    return <>{children}</>;
  }

  if (isAuthPage) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
        {children}
      </div>
    );
  }
  
  if (isHomePage) {
    return (
        <div className="flex flex-1 flex-col h-svh">
            <AppHeader />
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
        </div>
    )
  }

  return (
    <SidebarProvider>
        <div className="relative flex min-h-svh w-full">
            <AppSidebar />
            <div className="flex flex-1 flex-col h-svh">
                <AppHeader />
                <main className="flex-1 overflow-y-auto">
                  <div className="p-4 sm:p-6 lg:p-8">
                    {children}
                  </div>
                </main>
            </div>
        </div>
    </SidebarProvider>
  );
}
