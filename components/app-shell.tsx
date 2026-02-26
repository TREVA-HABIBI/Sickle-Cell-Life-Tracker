"use client"

import { AppProvider } from "@/lib/app-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MobileBottomNav } from "@/components/mobile-bottom-nav"

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <SiteHeader />
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>
      <SiteFooter />
      <MobileBottomNav />
    </AppProvider>
  )
}
