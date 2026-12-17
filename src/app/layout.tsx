import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500', '600'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Mohit Gupta | Software Engineer Lead | AI/LLM & Cloud Native',
    template: '%s | Mohit Gupta',
  },
  description: 'Software Engineer Lead with 5+ years building AI/LLM platforms, cloud-native systems, and developer tools. Expert in Spring Boot, Kubernetes, Deno, and AI/ML platform engineering.',
  keywords: ['Software Engineer', 'AI Engineer', 'LLM', 'Spring Boot', 'Kubernetes', 'Deno', 'Cloud Native', 'MCP', 'AI Platform'],
  authors: [{ name: 'Mohit Gupta', url: 'https://github.com/mgupt1802' }],
  creator: 'Mohit Gupta',
  publisher: 'Mohit Gupta',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mgupt1802.github.io',
    siteName: 'Mohit Gupta | Software Engineer Lead',
    title: 'Mohit Gupta | Software Engineer Lead | AI/LLM & Cloud Native',
    description: 'Software Engineer Lead with 5+ years building AI/LLM platforms, cloud-native systems, and developer tools.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohit Gupta | Software Engineer Lead',
    description: 'Software Engineer Lead with 5+ years building AI/LLM platforms, cloud-native systems, and developer tools.',
    creator: '@mgupt1802',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}