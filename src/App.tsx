/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AppsSection } from './components/AppsSection';
import { FeaturesAndHowItWorks } from './components/Features';
import { FAQSection } from './components/FAQ';
import { ContactSection } from './components/Contact';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-50 selection:bg-blue-500/30 selection:text-blue-50 overflow-x-hidden">
      <Header />
      
      <main>
        <Hero />
        <AppsSection />
        <FeaturesAndHowItWorks />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer onOpenLegal={setLegalModalType} />
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
