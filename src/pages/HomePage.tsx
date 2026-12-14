import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import ServicesSection from './HomePage/sections/Services';
import HowItWorksSection from './HomePage/sections/HowItWorks';
import GranCanariaMap from '@/components/sections/interactive/GranCanariaMap';
import BeforeAfterSlider from '@/components/sections/interactive/BeforeAfterSlider';
import LoyaltySection from './HomePage/sections/Loyalty';
import StepBooking from '@/components/sections/interactive/StepBooking';
import ReviewsSection from './HomePage/sections/Reviews';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />

      <ServicesSection />

      <HowItWorksSection />

      <GranCanariaMap />

      <BeforeAfterSlider />

      <LoyaltySection />

      <StepBooking />

      <ReviewsSection />

      <FaqSection />

      <ContactSection />
    </>
  );
}
