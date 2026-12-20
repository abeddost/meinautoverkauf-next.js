'use client';

import React, { useEffect } from 'react';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import ConfirmationStep from '@/components/ConfirmationStep';

const ConfirmationPage: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="astra funnel min-h-screen text-brand-dark flex flex-col">
      <Header />
      <main className="flex-grow py-4 sm:py-8 lg:py-4 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto px-0 sm:px-4 py-6 sm:py-10 lg:py-6">
          <ConfirmationStep onReset={() => router.replace('/')} />
        </div>
      </main>
    </div>
  );
};

export default ConfirmationPage;
