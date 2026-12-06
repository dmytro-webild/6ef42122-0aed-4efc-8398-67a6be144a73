import React, { useEffect, useState, useRef } from 'react';
import { Star, ShieldCheck, Clock, Award } from 'lucide-react';

interface CounterProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

function CounterNumber({ end, decimals = 0, prefix = "", suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const updateCount = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const currentVal = start + (end - start) * (1 - (1 - progress) * (1 - progress));
            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(updateCount);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="font-mono">
      {prefix}{count.toFixed(decimals)}{suffix}
    </span>
  );
}

export default function AnimatedCounters(): React.JSX.Element {
  return (
    <section className="py-14 bg-card/60 border-y border-accent/20 relative">
      <div className="w-content-width mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          
          <div className="p-4 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary-cta/10 text-primary-cta flex items-center justify-center mb-1">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-3xl md:text-5xl font-black text-primary-cta">
              <CounterNumber end={1850} prefix="+" />
            </p>
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-wider">
              Lavados Realizados
            </p>
          </div>

          <div className="p-4 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary-cta/10 text-primary-cta flex items-center justify-center mb-1">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-3xl md:text-5xl font-black text-primary-cta">
              <CounterNumber end={1420} prefix="+" />
            </p>
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-wider">
              Clientes Satisfechos
            </p>
          </div>

          <div className="p-4 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-1">
              <Star className="w-6 h-6 fill-amber-400" />
            </div>
            <p className="text-3xl md:text-5xl font-black text-amber-400 flex items-center gap-1 justify-center">
              <CounterNumber end={4.9} decimals={1} />
              <span className="text-xl md:text-2xl font-bold text-amber-400">★</span>
            </p>
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-wider">
              Valoración Google Maps
            </p>
          </div>

          <div className="p-4 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-1">
              <Clock className="w-6 h-6" />
            </div>
            <p className="text-3xl md:text-5xl font-black text-emerald-400">
              24/7
            </p>
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-wider">
              Horas & Días Activos
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
