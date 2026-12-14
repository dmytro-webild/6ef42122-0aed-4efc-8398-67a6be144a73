import React from 'react';
import { MessageCircle, Mail, CreditCard } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function ContactSection(): React.JSX.Element {
  const { language } = useLanguage();

  const title = language === 'en' ? "Contact" : language === 'de' ? "Kontakt" : "Contacto";

  const subtitle = language === 'en'
    ? "Message us on WhatsApp for a quote or to book. You can also send us an email."
    : language === 'de'
    ? "Schreiben Sie uns auf WhatsApp für ein Angebot oder eine Buchung. Sie können uns auch eine E-Mail senden."
    : "Escríbenos por WhatsApp para pedir presupuesto o reservar. También puedes enviarnos un correo electrónico.";

  const btnBook = language === 'en' ? "Book on WhatsApp" : language === 'de' ? "Auf WhatsApp buchen" : "Reservar por WhatsApp";

  return (
    <div id="contacto" data-section="contact" className="py-20 bg-black text-white relative border-b border-white/10">
      <div className="w-content-width mx-auto flex flex-col gap-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            {title}
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl text-balance">
            {subtitle}
          </p>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto w-full">
          
          {/* WHATSAPP */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">WHATSAPP</span>
            <a
              href="https://wa.me/34656474532"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-white hover:text-emerald-400 transition-colors"
            >
              +34 656 474 532
            </a>
          </div>

          {/* EMAIL */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">EMAIL</span>
            <a
              href="mailto:matteoronsies@gmail.com"
              className="text-lg font-bold text-white hover:text-emerald-400 transition-colors"
            >
              matteoronsies@gmail.com
            </a>
          </div>

          {/* PAYMENT */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">PAGO / PAYMENT</span>
            <span className="text-base font-bold text-white">
              {language === 'en' ? "Payment in cash or Bizum" : "Pago en efectivo o Bizum"}
            </span>
          </div>

        </div>

        {/* CTA Button */}
        <div className="text-center mt-4">
          <a
            href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20pedir%20presupuesto"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-full inline-flex items-center gap-3 text-base shadow-xl transition-transform hover:scale-105 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
            <span>{btnBook}</span>
          </a>
        </div>

      </div>
    </div>
  );
}
