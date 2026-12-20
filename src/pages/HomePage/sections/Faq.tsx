import React, { useState } from 'react';
import { Search, ChevronDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "¿Qué zonas cubrís?",
    answer: "Llegamos a toda la isla de Gran Canaria: Las Palmas, Maspalomas, Telde, Mogán, Arucas, Vecindario, Gáldar, Agüimes, Santa Brígida, Teror y todos los demás municipios."
  },
  {
    question: "¿Cuándo estáis disponibles?",
    answer: "Puedes reservar fácilmente a través de WhatsApp. La llegada y atención se realiza según la zona y la disponibilidad."
  },
  {
    question: "¿Cuánto dura el servicio?",
    answer: "Los servicios duran desde 2 horas, dependiendo del paquete contratado (Esencial, Estándar o Completo) y del estado del vehículo."
  },
  {
    question: "¿Necesito aportar agua o electricidad?",
    answer: "No, acudimos con nuestra unidad móvil 100% autónoma equipada con depósito de agua propia y generador eléctrico. No tienes que aportar nada."
  },
  {
    question: "¿Hay algún suplemento?",
    answer: "Los vehículos tipo SUV, todoterreno o furgoneta tienen un suplemento de +10 € por su tamaño. El desplazamiento es desde 5 € según la zona."
  },
  {
    question: "¿Cómo puedo pagar?",
    answer: "Puedes pagar cómodamente en efectivo o a través de Bizum al finalizar el servicio."
  }
];

export default function FaqSection(): React.JSX.Element {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter(
    item => item.question.toLowerCase().includes(search.toLowerCase()) ||
            item.answer.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const title = language === 'en'
    ? "Frequently asked questions"
    : language === 'de'
    ? "Häufig gestellte Fragen"
    : "Preguntas frecuentes";

  return (
    <div id="faq" data-section="faq" className="py-20 bg-black text-white relative border-b border-white/10">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            {title}
          </h2>
        </div>

        {/* Live Search Input */}
        <div className="max-w-xl mx-auto w-full relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === 'en' ? "Search a question..." : "Buscar una pregunta..."}
            className="w-full pl-12 pr-4 py-3.5 bg-[#0f1015] border border-white/15 rounded-xl focus:outline-none focus:border-emerald-500 text-white placeholder:text-gray-500 text-sm md:text-base shadow-lg"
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
                  className={`bg-[#0f1015] rounded-xl border transition-all overflow-hidden ${
                    isOpen ? 'border-emerald-500/80 shadow-lg' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                  >
                    <h3 className="text-base md:text-lg font-bold text-white">
                      {faq.question}
                    </h3>
                    <ChevronDown className={`w-5 h-5 text-emerald-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm md:text-base text-gray-300 leading-relaxed border-t border-white/10 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-400 py-6">No se encontraron preguntas que coincidan con la búsqueda.</p>
          )}
        </div>

        {/* Direct WhatsApp Call to Action */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-400 mb-3">¿Tienes otra pregunta sobre el servicio en Gran Canaria?</p>
          <a
            href="https://wa.me/34656474532?text=Hola%20LAVA2,%20tengo%20una%20pregunta%20sobre%20el%20lavado%20a%20domicilio"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-lg transition-transform hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-500" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
}
