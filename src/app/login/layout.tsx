import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta('Sign in', 'Sign in to WaslMed to open your medical record and your health pass.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
