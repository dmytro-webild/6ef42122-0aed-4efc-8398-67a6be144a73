import React, { useState } from 'react';
import { Sparkles, Briefcase, Wind, CheckCircle2, RotateCw, MessageCircle, Clock, Truck, ShieldCheck } from 'lucide-react';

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
    title: "Detallado & Lavado Exterior",
    icon: Sparkles,
    shortDesc: "Lavado a mano con champú pH neutro, encerado cerámico y acabado de llantas.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793440184722-ch6frzlj.jpg",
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
    title: "Limpieza Profunda Interior",
    icon: Briefcase,
    shortDesc: "Aspirado minucioso, limpieza de plásticos, cristales y tratamiento de tapicería.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793583-2hmvmqub.jpg?_wi=2",
    includes: [
      "Aspirado profundo de moqueta, alfombrillas y maletero",
      "Limpieza y nutrición de plásticos, salpicadero y consola",
      "Limpieza interior de cristales sin reflejos",
      "Desinfección de conductos de aire acondicionado",
      "Limpieza detallada de rejillas, pedales y rincones"
    ]
  },
  {
    id: 'ozono',
    title: "Tratamiento de Ozono & Olores",
    icon: Wind,
    shortDesc: "Elimina virus, bacterias, ácaros y malos olores (humo, mascotas, humedad).",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793438793588-rlhuuzja.jpg?_wi=2",
    includes: [
      "Generador industrial de ozono de alta potencia",
      "Eliminación permanente de olor a tabaco o humedad",
      "Neutralización de bacterias en tapicería y aire",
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                    className="absolute inset-0 rounded-2xl p-6 card border border-accent/30 flex flex-col justify-between overflow-hidden"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                      <img src={s.imageSrc} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur text-white p-2 rounded-full text-xs flex items-center gap-1 border border-white/20">
                        <RotateCw className="w-3.5 h-3.5 text-primary-cta" />
                        <span>Girar tarjeta</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="w-10 h-10 rounded-lg primary-button flex items-center justify-center text-white mb-1">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-2xl font-bold">{s.title}</h3>
                      <p className="text-sm text-accent leading-relaxed">{s.shortDesc}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-accent/20 flex items-center justify-between text-xs text-primary-cta font-bold">
                      <span>Ver qué incluye ›</span>
                      <span>Disponibilidad 24/7</span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div
                    className="absolute inset-0 rounded-2xl p-6 bg-card border-2 border-primary-cta/40 flex flex-col justify-between overflow-hidden"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4 pb-2 border-b border-accent/20">
                        <h4 className="text-lg font-bold text-primary-cta">{s.title}</h4>
                        <span className="text-xs text-accent">Girar ↩</span>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-wider text-accent mb-3">Qué Incluye este Servicio:</p>

                      <ul className="space-y-2.5 text-xs md:text-sm">
                        {s.includes.map((inc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="text-foreground/90">{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20el%20servicio%20de%20${encodeURIComponent(s.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-button py-3 px-4 rounded text-white font-bold text-xs text-center flex items-center justify-center gap-2 mt-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>Reservar {s.title.split(' ')[0]} por WhatsApp</span>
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
                Dejamos tu vehículo con acabado de exposición. Pagas cómodamente en efectivo o Bizum al finalizar.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

