import React, { useState, useRef } from 'react';
import type { MouseEvent, TouchEvent } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

interface ComparisonItem {
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
}

const EXAMPLES: ComparisonItem[] = [
  {
    title: "Detallado Exterior SUV",
    category: "Par 1: Exterior SUV",
    beforeImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573643450-12lcimqh.png",
    afterImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573643452-h686cr4h.png",
    beforeLabel: "SUV sucio",
    afterLabel: "SUV limpio"
  },
  {
    title: "Limpieza Interior Tapicería",
    category: "Par 2: Interior Tapicería",
    beforeImage: "https://img.b2bpic.net/free-photo/lateral-view-beautiful-blonde-woman-car_23-2148384915.jpg",
    afterImage: "https://img.b2bpic.net/free-photo/hand-steering-wheel-sunset-highway-drive-evening-car-travel_169016-68695.jpg",
    beforeLabel: "Asientos con pelo de perro",
    afterLabel: "Asientos limpios"
  }
];

export default function BeforeAfterSlider(): React.JSX.Element {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeTab, setActiveTab] = useState(0);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = EXAMPLES[activeTab];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  };

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDragging.current) handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  return (
    <section id="antes-despues" data-section="antes-despues" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-primary-cta/40">
            <Sparkles className="w-4 h-4 text-primary-cta" />
            <span className="font-semibold text-primary-cta font-mono">Trabajos Reales 24/7</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Deslizador Antes y Después
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            Arrastra el selector para comprobar los resultados del detallado profesional a domicilio en Gran Canaria.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-3">
          {EXAMPLES.map((ex, index) => (
            <button
              key={ex.title}
              onClick={() => {
                setActiveTab(index);
                setSliderPos(50);
              }}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === index
                  ? 'bg-primary-cta text-white shadow-lg ring-2 ring-primary-cta'
                  : 'card border border-accent/30 text-accent hover:text-foreground'
              }`}
            >
              {ex.category}
            </button>
          ))}
        </div>

        {/* Comparison Image Container */}
        <div className="max-w-4xl mx-auto w-full">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:h-[480px] rounded-xl overflow-hidden select-none cursor-ew-resize border border-accent/30 shadow-2xl bg-black/40"
          >
            {/* After Image (Background layer - 100% width & height) */}
            <div className="absolute inset-0 z-0">
              <img
                src={current.afterImage}
                alt={`${current.title} - Después (${current.afterLabel})`}
                loading="lazy"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
            
            <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 shadow border border-emerald-400/30 pointer-events-none">
              DESPUÉS ({current.afterLabel})
            </div>

            {/* Before Image (Foreground layer - exact same dimensions, clipped horizontally) */}
            <div
              className="absolute inset-0 z-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={current.beforeImage}
                alt={`${current.title} - Antes (${current.beforeLabel})`}
                loading="lazy"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>

            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 border border-amber-400/30 pointer-events-none">
              ANTES ({current.beforeLabel})
            </div>

            {/* Divider Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary-cta text-white flex items-center justify-center shadow-2xl border-2 border-white cursor-grab active:cursor-grabbing">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-accent mt-3">
            ↔️ Arrastra o desplaza con el dedo a izquierda y derecha para comparar el antes y después.
          </p>

          {/* Mandatory disclaimer text below slider */}
          <p className="text-center text-xs text-accent/70 mt-1 italic">
            Imagen ilustrativa
          </p>
        </div>

      </div>
    </section>
  );
}
