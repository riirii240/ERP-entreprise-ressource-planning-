"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/src/lib/auth';

export default function AuthGate({ children }:{children:React.ReactNode}) {
  const router = useRouter();
  useEffect(() => { if (!authService.isAuthenticated()) router.replace('/auth/login'); }, [router]);
  return <>{children}</>;
}
