import React from 'react';
import { useLanguage } from '@/lib/i18n';

export default function HowItWorksSection(): React.JSX.Element {
  const { language } = useLanguage();

  const title = language === 'en'
    ? "How does it work?"
    : language === 'de'
    ? "Wie funktioniert es?"
    : "¿Cómo funciona?";

  const step1Title = language === 'en' ? "Choose your service" : language === 'de' ? "Wählen Sie Ihren Service" : "Elige tu servicio";
  const step1Desc = language === 'en'
    ? "Esencial, Estándar or Completo package, with any extras you like."
    : language === 'de'
    ? "Paket Esencial, Estándar oder Completo, mit beliebig vielen Extras."
    : "Paquete Esencial, Estándar o Completo, con los extras que desees.";

  const step2Title = language === 'en' ? "Tell us where your car is" : language === 'de' ? "Sagen Sie uns, wo Ihr Auto steht" : "Dinos dónde está tu coche";
  const step2Desc = language === 'en'
    ? "At home, at work or wherever it's parked, anywhere in Gran Canaria."
    : language === 'de'
    ? "Zuhause, bei der Arbeit oder wo auch immer es geparkt ist, überall auf Gran Canaria."
    : "En casa, en el trabajo o donde esté aparcado, en toda Gran Canaria.";

  const step3Title = language === 'en' ? "Confirm your appointment on WhatsApp" : language === 'de' ? "Bestätigen Sie Ihren Termin auf WhatsApp" : "Confirma tu cita por WhatsApp";
  const step3Desc = language === 'en'
    ? "We reply to agree the day, time and final price. Services from 2 hours, depending on the vehicle and treatment."
    : language === 'de'
    ? "Wir antworten, um Tag, Uhrzeit und Endpreis zu vereinbaren. Services ab 2 Stunden, je nach Fahrzeug und Behandlung."
    : "Respondemos para acordar el día, hora y precio final. Servicios desde 2 horas, según el vehículo y tratamiento.";

  return (
    <div id="como-funciona" data-section="como-funciona" className="py-20 bg-black text-white relative border-b border-white/10">
      <div className="w-content-width mx-auto flex flex-col gap-14">
        
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* STEP 1 */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-8 flex flex-col gap-4 relative">
            <div className="text-6xl font-black text-emerald-400 font-mono">
              1
            </div>
            <h3 className="text-2xl font-bold text-white">
              {step1Title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {step1Desc}
            </p>
          </div>

          {/* STEP 2 */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-8 flex flex-col gap-4 relative">
            <div className="text-6xl font-black text-emerald-400 font-mono">
              2
            </div>
            <h3 className="text-2xl font-bold text-white">
              {step2Title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {step2Desc}
            </p>
          </div>

          {/* STEP 3 */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-8 flex flex-col gap-4 relative">
            <div className="text-6xl font-black text-emerald-400 font-mono">
              3
            </div>
            <h3 className="text-2xl font-bold text-white">
              {step3Title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {step3Desc}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
