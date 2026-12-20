import React, { useState, useRef } from 'react';
import type { MouseEvent, TouchEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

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
    title: "Carrocería exterior",
    category: "Carrocería exterior",
    beforeImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573643450-12lcimqh.png",
    afterImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573643452-h686cr4h.png",
    beforeLabel: "BEFORE / ANTES",
    afterLabel: "AFTER / DESPUÉS"
  },
  {
    title: "Interior",
    category: "Interior",
    beforeImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190964-h9zwomwt.png",
    afterImage: "https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1796573190965-r70cem3j.png",
    beforeLabel: "BEFORE / ANTES",
    afterLabel: "AFTER / DESPUÉS"
  }
];

export default function BeforeAfterSlider(): React.JSX.Element {
  const { language } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const [activeTab, setActiveTab] = useState(0);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = EXAMPLES[activeTab];

  const title = language === 'en'
    ? "Before and after"
    : language === 'de'
    ? "Vorher und Nachher"
    : "Antes y después";

  const subtitle = language === 'en'
    ? "Drag the slider to compare the car before and after a wash."
    : language === 'de'
    ? "Ziehen Sie den Schieberegler, um das Auto vor und nach der Wäsche zu vergleichen."
    : "Arrastra el deslizador para comparar el coche antes y después del lavado.";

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
    <section id="antes-despues" data-section="antes-despues" className="relative bg-background py-[var(--section-space)] text-foreground border-b border-border/40">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,4vw,3rem)]">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Resultados LAVA2
          </p>

          <h2 className="text-[length:var(--text-h1)] font-heading tracking-[-0.04em] text-balance text-foreground">
            {title}
          </h2>

          <p className="max-w-2xl text-[length:var(--text-body-lg)] text-muted-foreground text-balance">
            {subtitle}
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
              className={`min-h-[2.5rem] px-5 rounded-md font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] transition-colors cursor-pointer ${
                activeTab === index
                  ? 'btn-primary'
                  : 'btn-secondary'
              }`}
            >
              <span className="btn-label">{ex.category}</span>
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
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:h-[480px] rounded-xl overflow-hidden select-none cursor-ew-resize border border-border shadow-2xl bg-card"
          >
            {/* After Image */}
            <div className="absolute inset-0 z-0">
              <img
                src={current.afterImage}
                alt={`${current.title} - Después (${current.afterLabel})`}
                loading="lazy"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
            
            <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur text-white font-mono text-[0.6875rem] font-semibold px-3 py-1.5 rounded-full uppercase tracking-[var(--label-tracking)] z-10 shadow border border-emerald-400/30 pointer-events-none">
              DESPUÉS ({current.afterLabel})
            </div>

            {/* Before Image */}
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

            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur text-amber-400 font-mono text-[0.6875rem] font-semibold px-3 py-1.5 rounded-full uppercase tracking-[var(--label-tracking)] z-10 border border-amber-400/30 pointer-events-none">
              ANTES ({current.beforeLabel})
            </div>

            {/* Divider Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-primary-cta text-white flex items-center justify-center shadow-2xl border-2 border-white cursor-grab active:cursor-grabbing">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>

          <p className="text-center font-mono text-[length:var(--text-small)] text-muted-foreground mt-4">
            ↔️ Arrastra o desplaza con el dedo a izquierda y derecha para comparar el antes y después.
          </p>

          <p className="text-center font-mono text-xs text-muted-foreground/70 mt-1 italic">
            Imagen ilustrativa
          </p>
        </div>

      </div>
    </section>
  );
}
