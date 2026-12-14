import React from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function HeroSection(): React.JSX.Element {
  const { language } = useLanguage();

  const title = language === 'en'
    ? "Your car spotless, without leaving home"
    : language === 'de'
    ? "Ihr Auto makellos, ohne das Haus zu verlassen"
    : "Tu coche impecable, sin salir de casa";

  const subtitle = language === 'en'
    ? "Mobile car wash and detailing anywhere in Gran Canaria. Available 24/7. No need to provide water or electricity."
    : language === 'de'
    ? "Mobile Autowäsche und Detailing überall auf Gran Canaria. 24/7 verfügbar. Kein Wasser- oder Stromanschluss erforderlich."
    : "Lavado y detailing a domicilio en toda Gran Canaria. Disponible 24/7. Sin necesidad de aportar agua ni electricidad.";

  const btnWhatsapp = language === 'en' ? "Book on WhatsApp" : language === 'de' ? "Auf WhatsApp buchen" : "Reservar por WhatsApp";
  const btnServices = language === 'en' ? "See services" : language === 'de' ? "Dienste sehen" : "Ver servicios";
  const scrollText = language === 'en' ? "Scroll down" : language === 'de' ? "Nach unten scrollen" : "Desplaza hacia abajo";

  return (
    <div data-webild-section="hero" data-section="hero" id="hero" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-black text-white">
      {/* Background Image Overlay: Dark Studio with ceiling LED overhead grid */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://0m700a-qr.myshopify.com/cdn/shop/files/lava2-studio-frente-encendido.png?v=1796654345&width=2000"
          alt="LAVA2 Studio Car Wash"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-content-width mx-auto flex-1 flex flex-col justify-center items-start pt-28 pb-16 px-4 md:px-0">
        <div className="max-w-2xl flex flex-col gap-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl 2xl:text-8xl font-black tracking-tight leading-[1.08] text-white">
            {title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl font-normal">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20un%20lavado%20a%20domicilio"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2.5 shadow-xl transition-all hover:scale-105 text-sm md:text-base cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
              <span>{btnWhatsapp}</span>
            </a>

            <a
              href="#servicios"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold px-6 py-3.5 rounded-full text-sm md:text-base transition-all cursor-pointer"
            >
              {btnServices}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-10 w-content-width mx-auto pb-8 px-4 flex items-center gap-2 text-xs font-semibold text-gray-400 tracking-wider">
        <ArrowDown className="w-4 h-4 animate-bounce text-emerald-400" />
        <span>{scrollText}</span>
      </div>

      {/* Sticky / Floating WhatsApp Badge on bottom right */}
      <a
        href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20más%20información"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white text-xs md:text-sm font-bold px-4 py-3 rounded-full flex items-center gap-2 shadow-2xl transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
        <span className="hidden sm:inline">{btnWhatsapp}</span>
      </a>
    </div>
  );
}

