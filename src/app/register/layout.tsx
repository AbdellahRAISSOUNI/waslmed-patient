import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('Create your health pass', 'Create a WaslMed account and keep your allergies, medicines and visits in one place that belongs to you.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
