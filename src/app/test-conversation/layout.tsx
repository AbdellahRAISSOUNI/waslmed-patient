import type { ReactNode } from 'react';
import { privateMeta } from '@/lib/seo';

export const metadata = privateMeta;

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
