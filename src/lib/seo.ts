import { Metadata } from 'next';
import { site } from '@/constants';

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://kidsa-playschool.vercel.app'),
  title: {
    default: site.name,
    template: `%s | ${site.name}`
  },
  description: site.description,
  keywords: [
    'playschool',
    'preschool',
    'child development',
    'early learning',
    'toddler care',
    'kindergarten',
    'childcare center'
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: site.name,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${site.name} - ${site.tagline}`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: ['/og-image.jpg'],
    creator: '@kidsa'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest'
};

export function generatePageMetadata(
  title: string,
  description?: string,
  image?: string
): Metadata {
  return {
    title,
    description: description || site.description,
    openGraph: {
      title: `${title} | ${site.name}`,
      description: description || site.description,
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined
    },
    twitter: {
      title: `${title} | ${site.name}`,
      description: description || site.description,
      images: image ? [image] : undefined
    }
  };
}
