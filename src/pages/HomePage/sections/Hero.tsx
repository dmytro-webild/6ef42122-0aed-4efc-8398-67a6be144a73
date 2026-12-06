import React from 'react';
import HeroBackgroundSlot from "@/components/ui/HeroBackgroundSlot";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import { Sparkles, MessageCircle, Calculator, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const items = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793583-2hmvmqub.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793586-wlvsv10g.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793588-rlhuuzja.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793590-9vbsvenq.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793449292480-i4p74mkt.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793575-5g1502ii.jpg" }
];

export default function HeroSection(): React.JSX.Element {
  const { t } = useLanguage();
  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <section
        aria-label="Hero section"
        className="relative flex flex-col items-center justify-center gap-8 md:gap-10 w-full min-h-svh pt-25 pb-20 md:pt-30"
      >
        <HeroBackgroundSlot />
        
        <div className="flex flex-col items-center gap-4 w-content-width mx-auto text-center">
          
          {/* Animated 24/7 Availability Badge */}
          <div className="px-4 py-1.5 text-xs md:text-sm card rounded-full flex items-center gap-2 border border-emerald-500/40 shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-bold text-emerald-400 uppercase tracking-wider">{t.badge247}</span>
          </div>

          {/* H1 Heading */}
          <h1 className="md:max-w-9/10 text-4xl sm:text-6xl md:text-7xl 2xl:text-8xl font-black tracking-tight leading-[1.1] text-center text-balance text-foreground">
            {t.heroH1}
          </h1>

          {/* Subtitle */}
          <p className="md:max-w-7/10 text-base md:text-xl text-accent leading-relaxed text-balance">
            {t.heroSub}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-3">
            <a
              href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20un%20lavado%20a%20domicilio%2024/7"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button px-6 py-3.5 rounded text-white font-bold flex items-center gap-2 shadow-xl hover:scale-[1.02] transition-transform text-sm md:text-base cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white text-primary-cta" />
              <span>{t.btnWhatsapp}</span>
            </a>

            <a
              href="#calculadora"
              className="secondary-button px-6 py-3.5 rounded font-bold flex items-center gap-2 text-sm md:text-base cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Calculator className="w-5 h-5 text-primary-cta" />
              <span>{t.btnCalculate}</span>
            </a>
          </div>

          {/* Features Pill Row */}
          <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-accent mt-4">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary-cta" />
              <span>Cobertura 100% Toda Gran Canaria</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>4.9 ★★★★★ Google Reviews</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Autónomos (Agua y luz propias)</span>
            </div>
          </div>

        </div>

        {/* Carousel marquee */}
        <div className="w-content-width mx-auto overflow-hidden mask-fade-x mt-4">
          <div className="flex w-max animate-marquee-horizontal" style={{ animationDuration: "60s" }}>
            {duplicated.map((item, i) => (
              <div key={i} className="shrink-0 w-60 md:w-75 2xl:w-80 aspect-4/5 mr-3 md:mr-5 p-2 xl:p-3 2xl:p-4 card rounded-lg overflow-hidden">
                <ImageOrVideo
                  imageSrc={item.imageSrc}
                  className="w-full h-full rounded-lg object-cover"
                />
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}
