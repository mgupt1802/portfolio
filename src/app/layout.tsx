import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { config } from '@/lib/config'
import { PWARegistrar } from '@/components/PWARegistrar'
import { VercelAnalytics } from '@/components/VercelAnalytics'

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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: config.personal.name,
  jobTitle: config.personal.title,
  url: config.personal.portfolio,
  sameAs: [
    config.personal.linkedin,
    config.personal.github,
  ],
  email: config.personal.email,
  knowsAbout: [
    'Software Engineering',
    'Cloud Native Architecture',
    'Kubernetes',
    'Spring Boot',
    'AI/LLM Engineering',
    'DevOps',
    'Microservices',
    'System Design',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Healthcare Technology Company',
  },
}

export const metadata: Metadata = {
  metadataBase: new URL(config.personal.portfolio),
  title: {
    default: config.seo.title,
    template: '%s | ' + config.personal.name,
  },
  description: config.seo.description,
  keywords: config.seo.keywords,
  authors: [{ name: config.personal.name, url: config.personal.github }],
  creator: config.personal.name,
  publisher: config.personal.name,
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
    url: config.personal.portfolio,
    siteName: config.personal.name + ' | ' + config.personal.title,
    title: config.seo.title,
    description: config.seo.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: config.personal.name + ' - ' + config.personal.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: config.personal.name + ' | ' + config.personal.title,
    description: config.seo.description,
    creator: '@mgupt1802',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  other: {
    'theme-color': '#6366f1',
  },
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
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#6366f1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        <div className="relative z-10">{children}</div>
        <PWARegistrar />
        <VercelAnalytics />
      </body>
    </html>
  )
}