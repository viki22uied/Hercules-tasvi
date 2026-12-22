import { Suspense } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/common/SidebarNav';
import { Header } from '@/components/common/Header';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <Suspense>
        <SidebarNav />
      </Suspense>
      <SidebarInset>
        <div className="flex min-h-screen w-full flex-col">
          <Suspense>
            <Header />
          </Suspense>
          <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <Suspense>{children}</Suspense>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
