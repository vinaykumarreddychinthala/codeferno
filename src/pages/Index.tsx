
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import useScrollAnimation from '@/utils/useScrollAnimation';
import CodefernoWidget from '@/components/CodefernoWidget';
import Team from '@/components/Team';

const Index = () => {
  // Initialize scroll animations
  useScrollAnimation();
const [isOpen, setIsOpen] = useState(false)
  // Set page title
  
  
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Team />
      <FAQ />
      <CTA />
      <Footer />
      <CodefernoWidget  isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  );
};

export default Index;
