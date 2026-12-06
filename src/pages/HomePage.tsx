import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import GranCanariaMap from '@/components/sections/interactive/GranCanariaMap';
import PriceCalculator from '@/components/sections/interactive/PriceCalculator';
import StepBooking from '@/components/sections/interactive/StepBooking';
import ServicesSection from './HomePage/sections/Services';
import BeforeAfterSlider from '@/components/sections/interactive/BeforeAfterSlider';
import AnimatedCounters from '@/components/sections/interactive/AnimatedCounters';
import PricingSection from './HomePage/sections/Pricing';
import LoyaltySection from './HomePage/sections/Loyalty';
import ReviewsSection from './HomePage/sections/Reviews';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />

      <GranCanariaMap />

      <PriceCalculator />

      <StepBooking />

      <ServicesSection />

      <BeforeAfterSlider />

      <AnimatedCounters />

      <PricingSection />

      <LoyaltySection />

      <ReviewsSection />

      <FaqSection />

      <ContactSection />

      <FloatingWhatsApp />
    </>
  );
}
