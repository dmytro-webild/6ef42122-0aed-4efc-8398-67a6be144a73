import React, { useState } from 'react';
import { Award, Check, Sparkles, Gift } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function LoyaltySection(): React.JSX.Element {
  const { t } = useLanguage();
  // 10 stamps state
  const [stamps, setStamps] = useState<boolean[]>([
    true, true, true, true, true, true, true, true, true, true
  ]);

  const filledCount = stamps.filter(Boolean).length;

  const toggleStamp = (index: number) => {
    const updated = [...stamps];
    updated[index] = !updated[index];
    setStamps(updated);
  };

  return (
    <div id="loyalty" data-section="loyalty" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-amber-500/40 text-amber-400">
            <Gift className="w-4 h-4" />
            <span className="font-semibold font-mono">Programa Club Lava2GC</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t.loyaltyTitle}
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            {t.loyaltySub}
          </p>
        </div>

        {/* Digital Loyalty Card Container */}
        <div className="max-w-3xl mx-auto w-full">
          <div className="card rounded-2xl p-6 md:p-10 border-2 border-amber-500/30 bg-gradient-to-br from-card via-card to-amber-950/20 shadow-2xl relative overflow-hidden">
            
            {/* Card Background Branding */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Tarjeta de Cliente VIP</span>
                <h3 className="text-2xl md:text-3xl font-black text-foreground">LAVA2GC 24/7</h3>
                <p className="text-xs text-accent mt-1">Gran Canaria • Lavado a Domicilio</p>
              </div>
              <div className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold border border-amber-500/40 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{filledCount} / 10 Sellos</span>
              </div>
            </div>

            {/* Stamps Grid (10 stamps + 11th FREE) */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 md:gap-4 my-6">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
                const filled = stamps[i];
                return (
                  <button
                    key={i}
                    onClick={() => toggleStamp(i)}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 border-2 transition-all cursor-pointer relative ${
                      filled
                        ? 'border-amber-400 bg-amber-400/20 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)] scale-[1.02]'
                        : 'border-accent/30 bg-background/50 text-accent hover:border-accent'
                    }`}
                  >
                    <span className="text-[10px] font-mono text-accent absolute top-1 left-1.5">#{i + 1}</span>
                    {filled ? (
                      <div className="w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold shadow-md animate-in zoom-in duration-200">
                        <Check className="w-5 h-5 stroke-[3]" />
                      </div>
                    ) : (
                      <Award className="w-6 h-6 opacity-30" />
                    )}
                  </button>
                );
              })}

              {/* 11th FREE STAMP */}
              <div className="col-span-2 aspect-auto sm:aspect-square rounded-xl p-3 border-2 border-emerald-400 bg-emerald-500/20 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-[0_0_25px_rgba(52,211,153,0.3)] animate-pulse">
                <span className="absolute top-1 right-2 text-[9px] font-black uppercase text-emerald-300">PREMIO</span>
                <Sparkles className="w-6 h-6 text-emerald-300 mb-1 animate-spin" style={{ animationDuration: '4s' }} />
                <span className="text-xs md:text-sm font-black text-emerald-300 tracking-wide uppercase">
                  {t.stampFree}
                </span>
                <span className="text-[9px] text-emerald-200 mt-0.5 font-medium">Lavado nº 11</span>
              </div>
            </div>

            {/* Bottom Card Footer */}
            <div className="mt-8 pt-6 border-t border-accent/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-accent">
              <p>💡 Haz clic en los sellos para simular el progreso de fidelidad.</p>
              <a
                href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20solicitar%20mi%20tarjeta%20de%20fidelidad%20y%20reservar%20mi%20lavado"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button px-4 py-2 rounded text-white font-bold text-xs shrink-0 flex items-center gap-1.5"
              >
                <span>Solicitar Tarjeta por WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
