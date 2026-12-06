import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Trabajáis 24h?",
    answer: "Sí, trabajamos las 24 horas del día, los 7 días de la semana, incluidos domingos y festivos en toda Gran Canaria."
  },
  {
    question: "¿Cobráis el desplazamiento?",
    answer: "Sí, desde 5 € según la zona de Gran Canaria."
  },
  {
    question: "¿A qué zonas llegáis?",
    answer: "Llegamos a toda la isla de Gran Canaria: Las Palmas, Maspalomas, Telde, Mogán, Arucas, Vecindario, Gáldar, Agüimes, Santa Brígida, Teror y municipios circundantes."
  },
  {
    question: "¿Necesitáis agua o electricidad?",
    answer: "No, no necesitamos ni agua ni electricidad de tu casa o garaje. Acudimos con nuestro vehículo 100% autónomo equipado con depósito de agua limpia y generador propio."
  },
  {
    question: "¿Cuánto tarda el servicio?",
    answer: "El tiempo estimado es desde 2 horas, dependiendo del nivel de suciedad y del paquete contratado (exterior, interior o detallado completo)."
  },
  {
    question: "¿Qué formas de pago aceptáis?",
    answer: "Efectivo o Bizum al terminar el servicio."
  },
  {
    question: "¿Podéis lavarlo en el parking de mi hotel u oficina?",
    answer: "Sí, nos desplazamos al parking privado o público de tu hotel, oficina o puesto de trabajo sin molestias."
  },
  {
    question: "¿Os desplazáis a mi domicilio?",
    answer: "Sí, somos un servicio 100% móvil y nos desplazamos hasta la puerta de tu domicilio en cualquier momento."
  },
  {
    question: "¿Cuál es el suplemento para SUVs o todoterrenos?",
    answer: "Los vehículos grandes tipo SUV, todoterreno o furgoneta tienen un pequeño suplemento de solo +10 € debido a su mayor superficie."
  },
  {
    question: "¿Cómo puedo reservar un servicio?",
    answer: "Puedes reservar directamente por WhatsApp en el +34 656 474 532 o usando el formulario de reserva 24/7 en nuestra web."
  }
];

export default function FaqSection(): React.JSX.Element {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter(
    item => item.question.toLowerCase().includes(search.toLowerCase()) ||
            item.answer.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq" data-section="faq" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-primary-cta/40">
            <HelpCircle className="w-4 h-4 text-primary-cta" />
            <span className="font-semibold text-primary-cta font-mono">Resuelve tus Dudas 24/7</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t.faqTitle}
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            {t.faqSub}
          </p>
        </div>

        {/* Live Search Input */}
        <div className="max-w-xl mx-auto w-full relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.faqSearchPlaceholder}
            className="w-full pl-12 pr-4 py-3.5 bg-card border border-accent/40 rounded-xl focus:outline-none focus:border-primary-cta text-foreground placeholder:text-accent/70 text-sm md:text-base shadow-lg"
          />
        </div>

        {/* Accordion FAQ List */}
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`card rounded-xl border transition-all overflow-hidden ${
                    isOpen ? 'border-primary-cta/60 shadow-lg' : 'border-accent/20 hover:border-accent/50'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                  >
                    <h3 className="text-base md:text-lg font-bold text-foreground">
                      {faq.question}
                    </h3>
                    <ChevronDown className={`w-5 h-5 text-primary-cta shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm md:text-base text-accent leading-relaxed border-t border-accent/10 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-accent py-6">No se encontraron preguntas que coincidan con la búsqueda.</p>
          )}
        </div>

        {/* Direct WhatsApp Call to Action */}
        <div className="text-center mt-6">
          <p className="text-sm text-accent mb-3">¿Tienes otra pregunta sobre el servicio en Gran Canaria?</p>
          <a
            href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20tengo%20una%20pregunta%20sobre%20el%20lavado%20a%20domicilio"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button px-6 py-3 rounded text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Consultar por WhatsApp 24/7</span>
          </a>
        </div>

      </div>
    </div>
  );
}
