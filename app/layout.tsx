import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import './globals.css'

import { ThemeProvider } from '@/components/ui/theme-provider'

const urbanist = Urbanist({
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'User Landing Page',
  description: 'User Landing Page built with Next.js'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={urbanist.className}>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
