import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/landing/HeroSection';
import DocumentSelectionSection from '../components/landing/DocumentSelectionSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import WhyChooseSection from '../components/landing/WhyChooseSection';
import DisclaimerBanner from '../components/landing/DisclaimerBanner';

/**
 * Landing page for LegalDocs TN.
 */
export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div>
      <HeroSection />
      <DocumentSelectionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <WhyChooseSection />
      <DisclaimerBanner />
    </div>
  );
}
