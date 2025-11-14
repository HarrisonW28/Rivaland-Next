import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import type { ReactNode } from 'react'
import './globals.css'

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Riva Land - Specialist Land Promotion Services',
  description: 'Specialist land promotion services to help you gain planning consent. Experts in promoting land through the planning system.',
  keywords: 'land promotion, planning consent, property development, land acquisition, UK property',
  authors: [{ name: 'Riva Land' }],
  openGraph: {
    type: 'website',
    title: 'Riva Land - Specialist Land Promotion Services',
    description: 'Specialist land promotion services to help you gain planning consent',
    images: ['/assets/images/header.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riva Land - Specialist Land Promotion Services',
    description: 'Specialist land promotion services to help you gain planning consent',
  },
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Riva Land',
              url: 'https://rivaland.co.uk',
              logo: 'https://rivaland.co.uk/assets/logo.svg',
              description: 'Specialist land promotion services',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Beech House, Poolhead Lane',
                addressLocality: 'Tanworth In Arden',
                postalCode: 'B94 5ED',
                addressCountry: 'GB',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+44-1564-123456',
                contactType: 'customer service',
                email: 'info@rivaland.co.uk',
              },
            }),
          }}
        />
      </head>
      <body className={roboto.className}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  )
}

