import React from 'react';
import { FloatingWhatsAppButton } from '@/src/components/FloatingWhatsAppButton';
import { Footer } from '@/src/components/Footer';
import { Navbar } from '@/src/components/Navbar';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#061838] overflow-x-clip">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
