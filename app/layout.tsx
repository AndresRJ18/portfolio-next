import type { Metadata } from 'next'
import { Outfit, IBM_Plex_Sans } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { LanguageProvider } from '@/contexts/LanguageContext'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '600', '700'],
})

const ibmPlex = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Andres Rodas | Cloud & AI Engineer',
  description:
    'Informatics Engineering student shipping Cloud & AI systems to production. AWS, Azure, Terraform, AI Agents.',
  metadataBase: new URL('https://www.andresrodas.cloud'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Andres Rodas | Cloud & AI Engineer',
    description:
      'Computer Engineering student specializing in Cloud (AWS/Azure) and AI. Builder of NovA AI, ACS, Azurely.',
    url: 'https://www.andresrodas.cloud/',
    type: 'website',
  },
  twitter: {
    card: 'summary',
  },
  icons: {
    icon: '/assets/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className={`${outfit.variable} ${ibmPlex.variable} font-body`}>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
