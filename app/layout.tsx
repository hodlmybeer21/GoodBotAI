import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = {
  title: 'GoodBotAI | Tools for work by Tyler + GoodBot',
  description:
    'Tyler Dubuque and GoodBot build practical tools for sales training, beverage distribution and hands-on learning in New Hampshire.',
  // Without this, relative OG image URLs resolve against localhost and the
  // social preview breaks.
  icons: { icon: '/favicon.svg' },
  metadataBase: new URL('https://goodbotai.tech'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'GoodBotAI | Tools for work by Tyler + GoodBot',
    description:
      'Tyler Dubuque and GoodBot build practical tools for sales training, beverage distribution and hands-on learning in New Hampshire.',
    type: 'website',
    url: 'https://goodbotai.tech',
    siteName: 'GoodBotAI',
    images: [
      {
        url: '/studio-share.jpg',
        width: 1280,
        height: 720,
        alt: 'GoodBotAI | Tools for work by Tyler + GoodBot',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoodBotAI | Tyler + GoodBot',
    description:
      'Tyler Dubuque and GoodBot build practical tools for sales training, beverage distribution and hands-on learning in New Hampshire.',
    images: ['/studio-share.jpg'],
  },
}

/**
 * Site-level structured data. Lets a search engine or an AI assistant read
 * what this site is and what it links to without scraping the whole page.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://goodbotai.tech/#website',
      url: 'https://goodbotai.tech',
      name: 'GoodBotAI',
      description:
        'Tyler Dubuque and GoodBot build practical tools for sales training, beverage distribution and hands-on learning in New Hampshire.',
      publisher: { '@id': 'https://goodbotai.tech/#organization' },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Organization',
      '@id': 'https://goodbotai.tech/#organization',
      name: 'GoodBotAI',
      url: 'https://goodbotai.tech',
      email: 'hodlmybeer21@gmail.com',
      sameAs: ['https://x.com/Hodlmybeer21'],
    },
    {
      '@type': 'Person',
      name: 'Tyler Dubuque',
      jobTitle: 'Technology Innovator',
      worksFor: { '@type': 'Organization', name: 'Bellavance Beverage' },
      url: 'https://goodbotai.tech',
      sameAs: ['https://x.com/Hodlmybeer21'],
    },
    {
      '@type': 'ItemList',
      name: 'Projects',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'TrainField AI',
          url: 'https://training.goodbotai.tech',
          description: 'Voice practice for sales, service and management.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Value Tracker',
          url: 'https://tracker.goodbotai.tech',
          description:
            'Purchasing-power-parity tracker in USD, gold and Bitcoin back to 1970.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'BitcoinHub',
          url: 'https://bitcoinhub.goodbotai.tech',
          description:
            'Bitcoin education games, live market dashboard and trading cockpit.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'BrewBot',
          url: 'https://goodbotai.tech/brewbot',
          description: 'Weekly beer-industry intelligence for distributors.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'GoodBot Golf',
          url: 'https://golf.goodbotai.tech',
          description: 'Golf scorecard and trip app for New Hampshire courses.',
        },
        {
          '@type': 'ListItem',
          position: 6,
          name: 'Winni Nav',
          url: 'https://lakewinni.goodbotai.tech',
          description: 'GPS HUD for Lake Winnipesaukee.',
        },
        {
          '@type': 'ListItem',
          position: 7,
          name: 'GoodBot Kids',
          url: 'https://ideas.goodbotai.tech',
          description: 'Interactive learning platform for ages 4-7.',
        },
        {
          '@type': 'ListItem',
          position: 8,
          name: 'POS Training System',
          url: 'https://pos.goodbotai.tech',
          description:
            'Retail point-of-sale and restaurant host training simulator.',
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Agentic Resource Discovery. The ARD manifest tells AI agents and
            registries what this site offers and how to call it. The same
            signal is sent as a `Link: rel="ard"` response header. */}
        <link
          rel="ard"
          href="https://goodbotai.tech/.well-known/ard.json"
          type="application/json"
        />
        {/* A plain-text description of the site for AI models to read. */}
        <link
          rel="describedby"
          href="https://goodbotai.tech/llms.txt"
          type="text/plain"
        />
        {/* The markdown representation of the home page. The middleware serves
            this to any client that prefers markdown. */}
        <link
          rel="alternate"
          type="text/markdown"
          href="https://goodbotai.tech/home.md"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
