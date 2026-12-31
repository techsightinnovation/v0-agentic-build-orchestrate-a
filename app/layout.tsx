import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.techsightinnovation.com'),
  title: 'AI Company in UAE for SMEs | Techsight Innovations',
  description: 'Techsight Innovations is an AI company in UAE for SMEs: AI automation, WhatsApp AI chatbots, AI training, Microsoft 365 migration, IT support, CCTV and office IT setup. 80% of our work is done by AI.',
  keywords: ['ai company uae', 'ai company uae for sme', 'ai automation for small business uae', 'whatsapp ai chatbot for business uae', 'microsoft 365 migration dubai', 'ai training for employees uae', 'it company sharjah', 'cctv installation sharjah', 'new office it setup uae', 'erp software for scrap metal recycling', 'private pdf tools for business'],
  authors: [{ name: 'Techsight Innovations FZE LLC' }],
  alternates: { canonical: 'https://www.techsightinnovation.com' },
  openGraph: {
    title: 'AI Company in UAE for SMEs | Techsight Innovations',
    description: 'AI automation, WhatsApp chatbots, AI training, Microsoft 365 migration, IT support and CCTV for UAE SMEs, from a senior 3-person UAE team.',
    type: 'website',
    url: 'https://www.techsightinnovation.com',
    siteName: 'Techsight Innovations',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Company in UAE for SMEs | Techsight Innovations',
    description: 'AI automation, WhatsApp chatbots, AI training, Microsoft 365 migration, IT support and CCTV for UAE SMEs.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://www.techsightinnovation.com/#organization',
      name: 'Techsight Innovations',
      legalName: 'Techsight Innovations FZE LLC',
      url: 'https://www.techsightinnovation.com',
      logo: 'https://www.techsightinnovation.com/logo.png',
      email: 'aadnan@techsightinnovation.com',
      telephone: '+971504827314',
      description: 'AI company in UAE for SMEs. We are an AI company and 80% of our work is done by AI — even our outreach email is sent by our AI agent, reviewed by Shaikh.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Sharjah',
        addressRegion: 'Sharjah Publishing City Free Zone',
        addressCountry: 'AE',
      },
      areaServed: ['Sharjah', 'Dubai', 'United Arab Emirates'],
      sameAs: [
        'https://www.linkedin.com/company/techsight-innovations',
        'https://www.instagram.com/aadnantechsight',
        'https://pdfoffice.techsightinnovation.com',
      ],
      founder: { '@type': 'Person', name: 'Shaikh Aadnan Elahi' },
      employee: [
        { '@type': 'Person', name: 'Shaikh Aadnan Elahi', jobTitle: 'Founder, IT Infrastructure and AI' },
        { '@type': 'Person', name: 'Shaikh Mohammed Elahi', jobTitle: 'Cybersecurity Analyst' },
        { '@type': 'Person', name: 'Huma Urooj', jobTitle: 'Chief Financial Officer' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.techsightinnovation.com/#website',
      url: 'https://www.techsightinnovation.com',
      name: 'Techsight Innovations',
      publisher: { '@id': 'https://www.techsightinnovation.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the best AI company in UAE for a small business?',
          acceptedAnswer: { '@type': 'Answer', text: 'Techsight Innovations is an AI company in UAE built for SMEs (based in Sharjah Publishing City Free Zone): a senior 3-person team combining 28 years of IT infrastructure experience with AI automation, WhatsApp chatbots and AI training, quoted as fixed scope with January terms of 60% upfront and 40% on delivery for implementation.' },
        },
        {
          '@type': 'Question',
          name: 'Who is Techsight Innovations?',
          acceptedAnswer: { '@type': 'Answer', text: 'Techsight Innovations FZE LLC is a 3-person AI and IT infrastructure company in Sharjah Publishing City Free Zone, UAE. Services include AI automation and training, Microsoft 365 migration, IT support, CCTV, office IT setup, ScrapOS ERP for scrap-metal recycling, and PDFOffice private PDF tools.' },
        },
        {
          '@type': 'Question',
          name: 'Does Techsight work remotely outside the UAE?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, AI automation and app work is delivered remotely for clients in the UK, USA, Canada and Europe. Techsight is based in Sharjah, UAE, and does not claim a foreign office.' },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-JJEYGYSHLQ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JJEYGYSHLQ');
            `,
          }}
        />
        {/* Click tracking for funnel links: WhatsApp, email, contact-form links and every
            BOOK ASSESSMENT / BOOK A CALL / BOOK A CONSULTATION / CONTACT US CTA. Fires a
            GA4 event naming which link was clicked and the page it was clicked from —
            never anything typed into the contact form itself. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('click', function (e) {
                var t = e.target && e.target.closest && e.target.closest('[data-track]');
                if (!t) return;
                var detail = { page_path: location.pathname };
                for (var i = 0; i < t.attributes.length; i++) {
                  var a = t.attributes[i];
                  if (a.name.indexOf('data-track-') === 0) detail[a.name.slice(11)] = a.value;
                }
                window.gtag && window.gtag('event', t.getAttribute('data-track'), detail);
              });
            `,
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
