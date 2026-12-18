'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Landing from '@/components/home/Landing';

export default function Home() {
  const { status } = useSession();
  const router = useRouter();

  // Signed-in patients go straight to their dashboard
  useEffect(() => {
    if (status === 'authenticated') router.push('/dashboard');
  }, [status, router]);

  return <Landing />;
}
