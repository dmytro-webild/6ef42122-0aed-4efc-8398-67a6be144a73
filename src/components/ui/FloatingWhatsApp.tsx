import React, { useState } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function FloatingWhatsApp(): React.JSX.Element {
  const { t } = useLanguage();
  const [showBubble, setShowBubble] = useState(true);

  return (
    <>
      {/* Floating WhatsApp Widget (Bottom Right) */}
      <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end gap-2">
        
        {/* Speech Bubble Popup */}
        {showBubble && (
          <div className="relative bg-card border border-emerald-500/40 rounded-xl p-3 md:p-4 shadow-2xl max-w-xs animate-in slide-in-from-bottom-2 fade-in duration-300">
            <button
              onClick={() => setShowBubble(false)}
              className="absolute -top-2 -right-2 bg-accent/80 hover:bg-accent text-white p-1 rounded-full text-xs transition-colors cursor-pointer"
              aria-label="Cerrar mensaje"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-center gap-2 mb-1 text-emerald-400 font-bold text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Disponibles Ahora • 24/7</span>
            </div>
            <p className="text-xs md:text-sm font-medium text-foreground leading-snug">
              {t.waPopup}
            </p>
          </div>
        )}

        {/* WhatsApp Icon Button */}
        <a
          href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20necesito%20un%20lavado%20a%20domicilio%2024/7"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform duration-200 group cursor-pointer border-2 border-white/30"
          aria-label="Contactar por WhatsApp 24/7"
        >
          <MessageCircle className="w-8 h-8 md:w-9 md:h-9 fill-white text-emerald-500" />
        </a>
      </div>

      {/* Fixed Bottom Call Bar on Mobile Screens */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur border-t border-accent/20 p-2.5 px-4 flex items-center justify-between gap-3 shadow-2xl">
        <a
          href="tel:+34656474532"
          className="secondary-button flex-1 py-2.5 rounded-lg text-white font-bold text-xs flex items-center justify-center gap-2 text-center"
        >
          <Phone className="w-4 h-4 text-primary-cta" />
          <span>Llamar: +34 656 474 532</span>
        </a>

        <a
          href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20quiero%20reservar%20un%20lavado"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button flex-1 py-2.5 rounded-lg text-white font-bold text-xs flex items-center justify-center gap-2 text-center"
        >
          <MessageCircle className="w-4 h-4 fill-white text-primary-cta" />
          <span>WhatsApp 24/7</span>
        </a>
      </div>
    </>
  );
}
