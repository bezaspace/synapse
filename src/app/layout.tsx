import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'
import { Sidebar, SidebarProvider } from '@/components/ui/sidebar'
import { MainNav } from '@/components/main-nav'
import { UserNav } from '@/components/user-nav'
import { SidebarTrigger } from '@/components/ui/sidebar'

export const metadata: Metadata = {
  title: 'Synapse',
  description: 'AI-powered neurosurgery copilot',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider defaultOpen>
          <div className="flex min-h-screen">
            <Sidebar className="border-r" collapsible="icon">
              <MainNav />
            </Sidebar>
            <div className="flex flex-1 flex-col">
              <header className="flex h-14 items-center justify-between gap-4 border-b bg-background/95 px-4 sm:px-6">
                <div className="md:hidden">
                  <SidebarTrigger />
                </div>
                <div className="ml-auto">
                  <UserNav />
                </div>
              </header>
              <main className="flex-1 overflow-auto">{children}</main>
            </div>
          </div>
          <Toaster />
        </SidebarProvider>
      </body>
    </html>
  )
}
