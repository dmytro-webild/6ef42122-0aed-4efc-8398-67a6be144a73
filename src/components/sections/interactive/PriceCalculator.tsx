import React, { useState } from 'react';
import { Calculator, Car, Sparkles, Check, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function PriceCalculator(): React.JSX.Element {
  const { t } = useLanguage();

  const [vehicleType, setVehicleType] = useState<'turismo' | 'suv'>('turismo');
  const [pkg, setPkg] = useState<'esencial' | 'estandar' | 'completo'>('estandar');
  const [extras, setExtras] = useState<{ [key: string]: boolean }>({
    pet: false,
    ozone: false,
    wax: false,
    upholstery: false,
  });

  const packagePrices = {
    esencial: 20,
    estandar: 50,
    completo: 60,
  };

  const vehicleExtra = vehicleType === 'suv' ? 10 : 0;
  const displacementPrice = 5;

  const extraPrices = {
    pet: 20,
    ozone: 15,
    wax: 25,
    upholstery: 30,
  };

  const total = packagePrices[pkg] + vehicleExtra + displacementPrice + Object.entries(extras).reduce((acc, [key, val]) => {
    return acc + (val ? extraPrices[key as keyof typeof extraPrices] : 0);
  }, 0);

  const toggleExtra = (key: string) => {
    setExtras(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const waMessage = encodeURIComponent(
    `Hola LAVA2, quisiera reservar con este presupuesto calculado:\n` +
    `• Vehículo: ${vehicleType === 'turismo' ? 'Turismo / Berlina' : 'SUV / Furgoneta (+10 €)'}\n` +
    `• Paquete: ${pkg.toUpperCase()} (${packagePrices[pkg]} €)\n` +
    `• Extras: ${Object.entries(extras).filter(([, v]) => v).map(([k]) => k).join(', ') || 'Ninguno'}\n` +
    `• Total estimado: desde ${total} € (incluye desplazamiento desde 5 €; precio final confirmado por WhatsApp)\n` +
    `¿Podemos confirmar fecha y hora?`
  );

  return (
    <section id="calculadora" data-section="calculadora" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-primary-cta/40">
            <Calculator className="w-4 h-4 text-primary-cta" />
            <span className="font-semibold text-primary-cta font-mono">Calculadora de Precios</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t.calcTitle}
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            {t.calcSub}
          </p>
        </div>

        {/* Calculator Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Options Column (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Step 1: Vehicle selection */}
            <div className="card rounded p-6 flex flex-col gap-4 border border-accent/20">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Car className="w-5 h-5 text-primary-cta" />
                <span>1. {t.vehicleType}</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setVehicleType('turismo')}
                  className={`p-4 rounded border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    vehicleType === 'turismo'
                      ? 'border-primary-cta bg-primary-cta/10 shadow-md ring-1 ring-primary-cta'
                      : 'border-accent/30 bg-background hover:bg-accent/10'
                  }`}
                >
                  <span className="font-bold text-base">{t.turismo}</span>
                  <span className="text-xs text-accent mt-2">Turismos, compactos y berlinas</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVehicleType('suv')}
                  className={`p-4 rounded border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    vehicleType === 'suv'
                      ? 'border-primary-cta bg-primary-cta/10 shadow-md ring-1 ring-primary-cta'
                      : 'border-accent/30 bg-background hover:bg-accent/10'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-base">{t.suv}</span>
                    <span className="text-xs bg-primary-cta/20 text-primary-cta font-bold px-2 py-0.5 rounded">+10 €</span>
                  </div>
                  <span className="text-xs text-accent mt-2">SUVs, todoterrenos, monovolúmenes y furgonetas</span>
                </button>
              </div>
            </div>

            {/* Step 2: Package selection */}
            <div className="card rounded p-6 flex flex-col gap-4 border border-accent/20">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-cta" />
                <span>2. {t.selectPackage}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setPkg('esencial')}
                  className={`p-4 rounded border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    pkg === 'esencial'
                      ? 'border-primary-cta bg-primary-cta/10 shadow-md ring-1 ring-primary-cta'
                      : 'border-accent/30 bg-background hover:bg-accent/10'
                  }`}
                >
                  <div>
                    <span className="text-xs uppercase font-bold text-accent">Básico</span>
                    <h4 className="text-lg font-bold">Esencial</h4>
                    <p className="text-xs text-accent mt-1">Lavado exterior a mano, llantas y cristales.</p>
                  </div>
                  <p className="text-xl font-black text-primary-cta mt-4">desde 20 €</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPkg('estandar')}
                  className={`p-4 rounded border text-left flex flex-col justify-between transition-all cursor-pointer relative ${
                    pkg === 'estandar'
                      ? 'border-primary-cta bg-primary-cta/15 shadow-md ring-2 ring-primary-cta'
                      : 'border-accent/30 bg-background hover:bg-accent/10'
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 bg-emerald-500 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-full shadow">
                    Popular
                  </span>
                  <div>
                    <span className="text-xs uppercase font-bold text-emerald-400">Recomendado</span>
                    <h4 className="text-lg font-bold">Estándar</h4>
                    <p className="text-xs text-accent mt-1">Interior + exterior, aspirado completo y plásticos.</p>
                  </div>
                  <p className="text-xl font-black text-primary-cta mt-4">desde 50 €</p>
                </button>

                <button
                  type="button"
                  onClick={() => setPkg('completo')}
                  className={`p-4 rounded border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    pkg === 'completo'
                      ? 'border-primary-cta bg-primary-cta/10 shadow-md ring-1 ring-primary-cta'
                      : 'border-accent/30 bg-background hover:bg-accent/10'
                  }`}
                >
                  <div>
                    <span className="text-xs uppercase font-bold text-amber-400">Integral</span>
                    <h4 className="text-lg font-bold">Completo</h4>
                    <p className="text-xs text-accent mt-1">Detallado integral profundo interior y exterior.</p>
                  </div>
                  <p className="text-xl font-black text-primary-cta mt-4">desde 60 €</p>
                </button>
              </div>
            </div>

            {/* Step 3: Extras */}
            <div className="card rounded p-6 flex flex-col gap-4 border border-accent/20">
              <h3 className="text-xl font-bold">3. {t.selectExtras}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'pet', label: t.extraPet, price: '+20 €' },
                  { key: 'ozone', label: t.extraOzone, price: '+15 €' },
                  { key: 'wax', label: t.extraWax, price: '+25 €' },
                  { key: 'upholstery', label: t.extraUpholstery, price: '+30 €' },
                ].map((item) => {
                  const isChecked = extras[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleExtra(item.key)}
                      className={`p-3 rounded border flex items-center justify-between text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'border-primary-cta bg-primary-cta/10 text-foreground font-semibold'
                          : 'border-accent/30 bg-background text-accent hover:border-accent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                          isChecked ? 'bg-primary-cta border-primary-cta text-white' : 'border-accent/50'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-xs md:text-sm">{item.label}</span>
                      </div>
                      <span className="text-xs font-bold text-primary-cta">{item.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Real-Time Total & Action Column */}
          <div className="card rounded p-6 md:p-8 flex flex-col justify-between gap-6 border-2 border-primary-cta/40 shadow-2xl sticky top-24 bg-card">
            <div>
              <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full w-fit mb-4 flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Cálculo Instantáneo</span>
              </div>

              <h3 className="text-xl font-semibold opacity-90">{t.estimatedTotal}</h3>

              <div className="my-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-accent">desde</span>
                <span className="text-5xl md:text-6xl font-black text-primary-cta tracking-tight animate-in fade-in duration-300">
                  {total} €
                </span>
              </div>

              <p className="text-xs text-emerald-400 font-semibold mb-3">
                Total estimado desde {total} € (incluye desplazamiento desde 5 €; precio final confirmado por WhatsApp)
              </p>

              <div className="space-y-2 border-t border-b border-accent/20 py-4 text-xs text-accent">
                <div className="flex justify-between">
                  <span>Paquete seleccionado:</span>
                  <span className="font-semibold text-foreground capitalize">{pkg} ({packagePrices[pkg]} €)</span>
                </div>
                <div className="flex justify-between">
                  <span>Tipo de vehículo:</span>
                  <span className="font-semibold text-foreground capitalize">{vehicleType} (+{vehicleExtra} €)</span>
                </div>
                <div className="flex justify-between font-semibold text-primary-cta">
                  <span>Desplazamiento a domicilio:</span>
                  <span>desde {displacementPrice} € incluido</span>
                </div>
                <div className="flex justify-between">
                  <span>Extras incluidos:</span>
                  <span className="font-semibold text-foreground">
                    {Object.values(extras).filter(Boolean).length} opcionales
                  </span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/34656474532?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button py-4 px-4 rounded text-white font-bold flex items-center justify-center gap-2 text-center shadow-xl hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white text-primary-cta" />
              <span className="text-sm md:text-base">{t.sendCalcWhatsapp}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
