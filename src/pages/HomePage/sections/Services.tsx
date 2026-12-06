import React, { useState } from 'react';
import { Sparkles, Briefcase, Wind, CheckCircle2, RotateCw, MessageCircle, Clock, Truck, ShieldCheck, Car } from 'lucide-react';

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
  const [flipped, setFlipped] = useState<{ [key: string]: boolean }>({});

  const toggleFlip = (id: string) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="services" data-section="services" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-primary-cta/40">
            <Sparkles className="w-4 h-4 text-primary-cta" />
            <span className="font-semibold text-primary-cta">Nuestra Especialidad 24/7</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Cuidado Integral para tu Vehículo
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            Toca o pasa el ratón sobre cualquier tarjeta para ver todo lo que incluye el servicio.
          </p>
        </div>

        {/* Flipping Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => {
            const isFlipped = flipped[s.id];
            const IconComp = s.icon;

            return (
              <div
                key={s.id}
                onClick={() => toggleFlip(s.id)}
                className="h-[440px] perspective-1000 cursor-pointer group"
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
                    className="absolute inset-0 rounded-2xl p-5 card border border-accent/30 flex flex-col justify-between overflow-hidden"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="relative h-44 rounded-xl overflow-hidden mb-3">
                      <img
                        src={s.imageSrc}
                        alt={s.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur text-white px-2 py-1 rounded-full text-[11px] flex items-center gap-1 border border-white/20">
                        <RotateCw className="w-3 h-3 text-primary-cta" />
                        <span>Girar</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 flex-1">
                      <div className="w-9 h-9 rounded-lg primary-button flex items-center justify-center text-white mb-0.5">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-bold leading-tight">{s.title}</h3>
                      <p className="text-xs text-accent leading-relaxed">{s.shortDesc}</p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-accent/20 flex items-center justify-between text-xs text-primary-cta font-bold">
                      <span>Ver qué incluye ›</span>
                      <span>24/7</span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div
                    className="absolute inset-0 rounded-2xl p-5 bg-card border-2 border-primary-cta/40 flex flex-col justify-between overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-3 pb-2 border-b border-accent/20">
                        <h4 className="text-base font-bold text-primary-cta truncate">{s.title}</h4>
                        <span className="text-xs text-accent shrink-0">↩</span>
                      </div>

                      <p className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2">Qué Incluye:</p>

                      <ul className="space-y-2 text-xs">
                        {s.includes.map((inc, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="text-foreground/90 leading-tight">{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20el%20servicio%20de%20${encodeURIComponent(s.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-button py-2.5 px-3 rounded text-white font-bold text-xs text-center flex items-center justify-center gap-1.5 mt-3"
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

        {/* 3-Step "Cómo Funciona" Animated Section */}
        <div className="mt-12 card rounded-2xl p-8 md:p-12 border border-accent/30 bg-gradient-to-b from-card to-background">
          <div className="text-center mb-10">
            <span className="text-xs uppercase font-bold text-primary-cta tracking-wider">Paso a Paso</span>
            <h3 className="text-3xl md:text-4xl font-bold mt-1">¿Cómo Funciona en 3 Pasos?</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="flex flex-col items-center text-center gap-4 relative z-10">
              <div className="w-16 h-16 rounded-full bg-primary-cta text-white flex items-center justify-center text-2xl font-black shadow-xl">
                1
              </div>
              <h4 className="text-xl font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-cta" />
                <span>Reserva 24/7</span>
              </h4>
              <p className="text-sm text-accent leading-relaxed">
                Elige fecha, hora y ubicación en Gran Canaria por WhatsApp o nuestra web. Confirmamos de inmediato.
              </p>
            </div>

            <div className="flex flex-col items-center text-center gap-4 relative z-10">
              <div className="w-16 h-16 rounded-full bg-primary-cta text-white flex items-center justify-center text-2xl font-black shadow-xl">
                2
              </div>
              <h4 className="text-xl font-bold flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary-cta" />
                <span>Acudimos 100% Equipados</span>
              </h4>
              <p className="text-sm text-accent leading-relaxed">
                Vamos a tu casa, oficina o garaje con agua y electricidad propias. No tienes que preocuparte por nada.
              </p>
            </div>

            <div className="flex flex-col items-center text-center gap-4 relative z-10">
              <div className="w-16 h-16 rounded-full bg-primary-cta text-white flex items-center justify-center text-2xl font-black shadow-xl">
                3
              </div>
              <h4 className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Coche Impecable & Pago</span>
              </h4>
              <p className="text-sm text-accent leading-relaxed">
                Dejamos tu vehículo con acabado de exposición. Pagas cómodamente en efectivo o Bizum al terminar el servicio.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

