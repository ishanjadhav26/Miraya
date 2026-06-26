import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HeartbreakSection } from './components/HeartbreakSection';
import { WhatIsMirayaSection } from './components/WhatIsMirayaSection';
import { HardestMomentsSection } from './components/HardestMomentsSection';
import { HowItHelpsSection } from './components/HowItHelpsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { CTASection, Footer } from './components/CTASection';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HeartbreakSection />
      <WhatIsMirayaSection />
      <HardestMomentsSection />
      <HowItHelpsSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}