'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().finally(() => {
      router.replace('/');
    });
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1120] text-white">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-300">Completing sign in...</p>
      </div>
    </div>
  );
}
