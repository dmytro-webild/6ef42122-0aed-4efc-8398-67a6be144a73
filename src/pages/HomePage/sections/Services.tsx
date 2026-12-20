import React, { useState } from 'react';
import { Sparkles, Briefcase, Wind, CheckCircle2, RotateCw, MessageCircle, Car, Plus } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface ServiceItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  shortDesc: string;
  imageSrc: string;
  includes: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: 'exterior',
    title: "Detallado exterior",
    icon: Sparkles,
    shortDesc: "Lavado a mano con champú pH neutro, encerado cerámico y pulido de pintura.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190960-gr5idnlt.png",
    includes: [
      "Lavado a mano con espuma de nieve activa",
      "Limpieza profunda de llantas y pasos de rueda",
      "Aplicación de cera rápida con protección UV",
      "Secado con microfibra ultra-suave sin arañazos",
      "Acondicionamiento y brillo de neumáticos"
    ]
  },
  {
    id: 'interior',
    title: "Detallado interior",
    icon: Briefcase,
    shortDesc: "Aspirado minucioso, nutrición de plásticos, salpicadero, consola y cristales.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190964-h9zwomwt.png",
    includes: [
      "Aspirado profundo de moqueta, alfombrillas y maletero",
      "Limpieza y nutrición de plásticos, salpicadero y consola",
      "Limpieza interior de cristales sin reflejos",
      "Desinfección de conductos de aire acondicionado",
      "Limpieza detallada de rejillas, pedales y rincones"
    ]
  },
  {
    id: 'profunda',
    title: "Limpieza interior profunda",
    icon: Car,
    shortDesc: "Inyección-extracción en asientos y tapicería, eliminación de manchas difíciles.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190965-r70cem3j.png",
    includes: [
      "Limpieza por inyección y extracción en asientos",
      "Eliminación de manchas difíciles de tapicería y moqueta",
      "Higienización intensiva de tejidos y piel",
      "Tratamiento anti-manchas protector",
      "Secado acelerado de interiores"
    ]
  },
  {
    id: 'ozono',
    title: "Tratamiento de Ozono & Olores",
    icon: Wind,
    shortDesc: "Eliminamos malos olores de tabaco, mascotas y humedad",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190966-3xss046w.png",
    includes: [
      "Generador industrial de ozono dentro del vehículo",
      "Eliminación permanente de olor a tabaco o humedad",
      "Neutralización de malos olores de mascotas",
      "Acción desinfectante 100% ecológica sin químicos",
      "Aroma a limpio fresco y duradero"
    ]
  }
];

export default function ServicesSection(): React.JSX.Element {
  const { language } = useLanguage();
  const [flipped, setFlipped] = useState<{ [key: string]: boolean }>({});

  const toggleFlip = (id: string) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const mainTitle = language === 'en'
    ? "Mobile car wash in Gran Canaria"
    : language === 'de'
    ? "Mobile Autowäsche auf Gran Canaria"
    : "Lavado de coches a domicilio en Gran Canaria";

  const mainSub = language === 'en'
    ? "Choose the level of care your car needs. We confirm the final price on WhatsApp based on the vehicle and its condition."
    : language === 'de'
    ? "Wählen Sie die Pflegestufe für Ihr Auto. Wir bestätigen den Endpreis auf WhatsApp je nach Fahrzeug und Zustand."
    : "Elige el nivel de cuidado que necesita tu vehículo. Confirmamos el precio final por WhatsApp según el vehículo y su estado.";

  return (
    <div id="servicios" data-section="services" className="py-20 bg-black text-white relative border-b border-white/10">
      <div className="w-content-width mx-auto flex flex-col gap-14">
        
        {/* Main Section Header */}
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            {mainTitle}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl text-balance">
            {mainSub}
          </p>
        </div>

        {/* 3 Main Packages Cards (Shopify Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* PACKAGE 1: ESENCIAL */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 hover:border-emerald-500/50 transition-colors">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Esencial</h3>
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-sm text-gray-400">desde / from</span>
                <span className="text-4xl md:text-5xl font-black text-white">20 €</span>
              </div>
              <p className="text-xs font-semibold text-emerald-400 mb-4 uppercase tracking-wider">
                {language === 'en' ? "Essential exterior wash" : "Lavado exterior a mano"}
              </p>

              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Lavado exterior a mano</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Limpieza de llantas</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Cristales exteriores</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Secado a mano con microfibra</span>
                </li>
              </ul>
            </div>

            <a
              href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Esencial%20(desde%2020%20%E2%82%AC)"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-center transition-colors text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
              <span>{language === 'en' ? "Book Essential" : "Reservar Esencial"}</span>
            </a>
          </div>

          {/* PACKAGE 2: ESTÁNDAR (RECOMMENDED) */}
          <div className="bg-[#0f1015] border-2 border-emerald-500 rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 relative shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider shadow">
              {language === 'en' ? "RECOMMENDED" : language === 'de' ? "EMPFOHLEN" : "RECOMENDADO"}
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 mt-2">Estándar</h3>
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-sm text-gray-400">desde / from</span>
                <span className="text-4xl md:text-5xl font-black text-emerald-400">50 €</span>
              </div>
              <p className="text-xs font-semibold text-emerald-400 mb-4 uppercase tracking-wider">
                {language === 'en' ? "Interior + Exterior complete" : "Interior + exterior completo"}
              </p>

              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-start gap-2 font-semibold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Todo lo anterior del paquete Esencial</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Aspirado completo de interior</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Salpicadero y consola central</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Acondicionamiento de plásticos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Cristales interiores sin velos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Limpieza de maletero</span>
                </li>
              </ul>
            </div>

            <a
              href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Est%C3%A1ndar%20(desde%2050%20%E2%82%AC)"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-center transition-transform hover:scale-[1.02] text-sm cursor-pointer shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
              <span>{language === 'en' ? "Book Standard" : "Reservar Estándar"}</span>
            </a>
          </div>

          {/* PACKAGE 3: COMPLETO */}
          <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 hover:border-emerald-500/50 transition-colors">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Completo</h3>
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-sm text-gray-400">desde / from</span>
                <span className="text-4xl md:text-5xl font-black text-white">60 €</span>
              </div>
              <p className="text-xs font-semibold text-emerald-400 mb-4 uppercase tracking-wider">
                {language === 'en' ? "Deep professional detailing" : "Detailing integral profesional"}
              </p>

              <ul className="space-y-2.5 text-sm text-gray-300">
                <li className="flex items-start gap-2 font-semibold text-white">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Todo lo anterior del paquete Estándar</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Inyección-extracción en tapicería</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Tratamiento de manchas difíciles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Nutrición de cuero y plásticos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Cera cerámica protectora</span>
                </li>
              </ul>
            </div>

            <a
              href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Completo%20(desde%2060%20%E2%82%AC)"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-center transition-colors text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
              <span>{language === 'en' ? "Book Complete" : "Reservar Completo"}</span>
            </a>
          </div>

        </div>

        {/* SUV / Van Supplement Notice */}
        <div className="bg-[#0f1015] border border-white/10 rounded-xl p-4 flex items-center justify-center gap-2 text-sm md:text-base font-semibold text-gray-300">
          <Plus className="w-5 h-5 text-emerald-400" />
          <span>{language === 'en' ? "SUV / van supplement: +€10" : language === 'de' ? "Zuschlag SUV / Transporter: +10 €" : "Suplemento SUV / furgoneta: +10 €"}</span>
        </div>

        {/* EXTRAS SUBSECTION */}
        <div className="bg-[#0f1015] border border-white/10 rounded-2xl p-6 md:p-10 flex flex-col gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">Extras</h3>
            <p className="text-sm text-gray-400">
              {language === 'en' ? "You can add any extra to your package when you book." : language === 'de' ? "Sie können bei der Buchung jedes Extra zu Ihrem Paket hinzufügen." : "Puedes añadir cualquier extra a tu paquete al reservar."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-black/60 border border-white/10 rounded-xl p-5 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base md:text-lg">
                  {language === 'en' ? "Pet hair removal" : language === 'de' ? "Tierhaarentfernung" : "Eliminación de pelos de mascota"}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">Limpieza profunda de tapicería y moqueta</p>
              </div>
              <span className="font-black text-emerald-400 text-lg shrink-0">desde 20 €</span>
            </div>

            <div className="bg-black/60 border border-white/10 rounded-xl p-5 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base md:text-lg">
                  {language === 'en' ? "Odour / ozone treatment" : language === 'de' ? "Ozonbehandlung gegen Gerüche" : "Tratamiento de ozono y olores"}
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">Desinfección y neutralización permanente</p>
              </div>
              <span className="font-black text-emerald-400 text-lg shrink-0">desde 15 €</span>
            </div>
          </div>
        </div>

        {/* Interactive Flipping Specialty Cards */}
        <div className="flex flex-col gap-6 pt-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Detalles de Especialidad</span>
            <h3 className="text-2xl md:text-4xl font-bold text-white mt-1">Conoce al Detalle Cada Tratamiento</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => {
              const isFlipped = flipped[s.id];
              const IconComp = s.icon;

              return (
                <div
                  key={s.id}
                  onClick={() => toggleFlip(s.id)}
                  className="h-[420px] perspective-1000 cursor-pointer group"
                >
                  <div
                    className={`relative w-full h-full rounded-2xl transition-transform duration-500 transform-style-3d shadow-xl ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    {/* FRONT FACE */}
                    <div
                      className="absolute inset-0 rounded-2xl p-5 bg-[#0f1015] border border-white/10 flex flex-col justify-between overflow-hidden"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="relative h-44 rounded-xl overflow-hidden mb-3">
                        <img
                          src={s.imageSrc}
                          alt={s.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 right-2.5 bg-black/80 backdrop-blur text-white px-2 py-1 rounded-full text-[11px] flex items-center gap-1 border border-white/20">
                          <RotateCw className="w-3 h-3 text-emerald-400" />
                          <span>Girar</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 flex-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white mb-0.5">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <h4 className="text-lg font-bold text-white leading-tight">{s.title}</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">{s.shortDesc}</p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-emerald-400 font-bold">
                        <span>Ver detalles ›</span>
                        <span>Reserva WhatsApp</span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      className="absolute inset-0 rounded-2xl p-5 bg-[#0f1015] border-2 border-emerald-500/60 flex flex-col justify-between overflow-hidden"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                      }}
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/10">
                          <h4 className="text-base font-bold text-emerald-400 truncate">{s.title}</h4>
                          <span className="text-xs text-gray-400 shrink-0">↩</span>
                        </div>

                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Qué Incluye:</p>

                        <ul className="space-y-2 text-xs">
                          {s.includes.map((inc, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="text-gray-200 leading-tight">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={`https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20servicio%20de%20${encodeURIComponent(s.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg text-center flex items-center justify-center gap-1.5 mt-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                        <span>Reservar por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}


