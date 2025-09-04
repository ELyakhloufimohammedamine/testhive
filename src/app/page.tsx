'use client';
import {useState} from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Why from '@/components/Why';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import CalendlyModal from '@/components/CalendlyModal';

const CALENDLY_URL = 'https://calendly.com/YOUR-CALENDLY-LINK';

export default function Page() {
  const [open, setOpen] = useState(false);
  const onBook = () => setOpen(true);
  return (
    <main className="min-h-screen text-gray-900 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <Header onBookClick={onBook} />
      <Hero onBookClick={onBook} />
      <Services />
      <Why />
      <Pricing onBookClick={onBook} />
      <About />
      <CTA onBookClick={onBook} />
      <Footer />
      <CalendlyModal open={open} onClose={() => setOpen(false)} url={CALENDLY_URL} />
    </main>
  );
}

