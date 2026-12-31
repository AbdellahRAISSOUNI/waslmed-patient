import type { Metadata } from 'next';

/** Change this one line if WaslMed moves to its own domain. */
export const SITE_URL = 'https://waslmed-patient.vercel.app';
export const SITE_NAME = 'WaslMed';
export const HOME_TITLE = 'WaslMed | Your medical record, one scan away';
export const HOME_DESCRIPTION =
  'Keep your allergies, medicines and visits in one place that belongs to you. Show your health pass at the clinic, and the doctor sees what you allow.';

const IMAGE = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'WaslMed: your medical record, one scan away. A phone shows the health pass with its QR code.',
};

export function pageMeta(title: string, description: string): Metadata {
  const full = title === HOME_TITLE ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: './' },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: './',
      title: full,
      description,
      images: [IMAGE],
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [IMAGE] },
  };
}

/** Private pages stay out of search results. */
export const privateMeta: Metadata = { robots: { index: false, follow: false } };
