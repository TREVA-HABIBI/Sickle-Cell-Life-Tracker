import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import AppShell from "@/components/app-shell"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Sickle Cell Life Tracker - Uganda",
  description:
    "Understand your sickle cell risk. Make informed decisions. Protect your family. A screening and education tool for Uganda.",
}

export const viewport: Viewport = {
  themeColor: "#1E40AF",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground">
        <AppShell>{children}</AppShell>
        <Analytics />
      </body>
    </html>
  )
}
