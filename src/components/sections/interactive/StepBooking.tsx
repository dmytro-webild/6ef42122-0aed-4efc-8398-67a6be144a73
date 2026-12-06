import React, { useState } from 'react';
import { Calendar, MapPin, User, CheckCircle2, ArrowRight, ArrowLeft, MessageCircle, Sparkles, Car } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function StepBooking(): React.JSX.Element {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);

  // Form State
  const [pkg, setPkg] = useState('estandar');
  const [vehicle, setVehicle] = useState('turismo');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [municipio, setMunicipio] = useState('Las Palmas de Gran Canaria');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:00');
  const [timeOfDay, setTimeOfDay] = useState<'dia' | 'noche' | 'festivo'>('dia');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const MUNICIPIOS = [
    "Las Palmas de Gran Canaria",
    "Maspalomas / San Bartolomé de Tirajana",
    "Telde",
    "Mogán / Puerto Rico",
    "Santa Lucía de Tirajana / Vecindario",
    "Arucas",
    "Gáldar",
    "Agüimes",
    "Santa Brígida",
    "Teror",
    "San Mateo",
    "Firgas",
    "Moya",
    "Valleseco",
    "Santa María de Guía",
    "Agaete",
    "Ingenio",
    "Valsequillo",
    "La Aldea de San Nicolás",
    "Tejeda",
    "Artenara"
  ];

  const toggleExtra = (extra: string) => {
    if (selectedExtras.includes(extra)) {
      setSelectedExtras(selectedExtras.filter(e => e !== extra));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
      submitToWhatsApp();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitToWhatsApp = () => {
    const summaryMsg = encodeURIComponent(
      `🚗 *NUEVA RESERVA DE LAVADO 24/7 - LAVA2GC*\n\n` +
      `📋 *Servicio:* ${pkg.toUpperCase()}\n` +
      `🚙 *Vehículo:* ${vehicle === 'turismo' ? 'Turismo / Berlina' : 'SUV / Furgoneta'}\n` +
      `📍 *Desplazamiento:* desde 5 € según la zona\n` +
      `✨ *Extras:* ${selectedExtras.length > 0 ? selectedExtras.join(', ') : 'Ninguno'}\n` +
      `📍 *Municipio:* ${municipio}\n` +
      `🏠 *Dirección:* ${address || 'A convenir en la zona'}\n` +
      `📅 *Fecha:* ${date}\n` +
      `⏰ *Hora:* ${time} (${timeOfDay.toUpperCase()})\n` +
      `👤 *Nombre:* ${name}\n` +
      `📞 *Teléfono:* ${phone}\n` +
      `💬 *Notas:* ${notes || 'Sin observaciones'}\n\n` +
      `Confirmación inmediata 24/7.`
    );

    window.open(`https://wa.me/34656474532?text=${summaryMsg}`, '_blank');
  };

  return (
    <section id="reserva" data-section="reserva" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-emerald-500/40 text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold font-mono">Reserva Paso a Paso 24/7</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t.stepTitle}
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            {t.stepSub}
          </p>
        </div>

        {/* Form Container */}
        <div className="card rounded p-6 md:p-10 border border-accent/30 shadow-2xl relative max-w-4xl mx-auto w-full">
          
          {/* Progress Bar Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center text-xs md:text-sm font-semibold text-accent mb-2">
              <span className={currentStep >= 1 ? 'text-primary-cta font-bold' : ''}>1. Servicio</span>
              <span className={currentStep >= 2 ? 'text-primary-cta font-bold' : ''}>2. Vehículo</span>
              <span className={currentStep >= 3 ? 'text-primary-cta font-bold' : ''}>3. Dirección</span>
              <span className={currentStep >= 4 ? 'text-primary-cta font-bold' : ''}>4. Fecha & Hora</span>
              <span className={currentStep >= 5 ? 'text-primary-cta font-bold' : ''}>5. Confirmar</span>
            </div>

            <div className="w-full bg-accent/20 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-primary-cta h-full transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Contents */}
          {isCompleted ? (
            <div className="text-center py-10 flex flex-col items-center gap-4 animate-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-foreground">¡Solicitud de Reserva Lista!</h3>
              <p className="text-accent max-w-md">
                Se ha abierto WhatsApp para enviar todos los datos. Si no se abrió automáticamente, haz clic abajo.
              </p>
              <button
                onClick={submitToWhatsApp}
                className="primary-button py-3.5 px-6 rounded text-white font-bold flex items-center gap-2 mt-4"
              >
                <MessageCircle className="w-5 h-5 fill-white text-primary-cta" />
                <span>Reabrir WhatsApp (+34 656 474 532)</span>
              </button>
            </div>
          ) : (
            <div>
              {/* STEP 1: SERVICE */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-primary-cta" />
                    <span>Selecciona el Servicio de Lavado</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'esencial', name: 'Esencial', price: 'desde 20 €', desc: 'Lavado exterior a mano, llantas y cristales impecables.' },
                      { id: 'estandar', name: 'Estándar', price: 'desde 50 €', desc: 'Exterior + Aspirado completo interior, plásticos y cristales.', popular: true },
                      { id: 'completo', name: 'Completo', price: 'desde 60 €', desc: 'Detallado integral profundo interior y exterior completo.' }
                    ].map((s) => (
                      <div
                        key={s.id}
                        onClick={() => setPkg(s.id)}
                        className={`p-5 rounded border cursor-pointer transition-all flex flex-col justify-between ${
                          pkg === s.id
                            ? 'border-primary-cta bg-primary-cta/15 ring-2 ring-primary-cta shadow-lg'
                            : 'border-accent/30 bg-background hover:bg-accent/10'
                        }`}
                      >
                        <div>
                          {s.popular && <span className="text-[10px] uppercase font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full mb-2 inline-block">Recomendado</span>}
                          <h4 className="text-xl font-bold">{s.name}</h4>
                          <p className="text-xs text-accent mt-2">{s.desc}</p>
                        </div>
                        <p className="text-xl font-black text-primary-cta mt-4">{s.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: VEHICLE & EXTRAS */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Car className="w-6 h-6 text-primary-cta" />
                    <span>Vehículo y Extras Opcionales</span>
                  </h3>

                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-semibold text-accent">Tipo de Vehículo</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setVehicle('turismo')}
                        className={`p-4 rounded border text-left cursor-pointer transition-all ${
                          vehicle === 'turismo' ? 'border-primary-cta bg-primary-cta/10 font-bold' : 'border-accent/30 bg-background'
                        }`}
                      >
                        Turismo / Berlina / Compacto (Tarifa Base)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicle('suv')}
                        className={`p-4 rounded border text-left cursor-pointer transition-all ${
                          vehicle === 'suv' ? 'border-primary-cta bg-primary-cta/10 font-bold' : 'border-accent/30 bg-background'
                        }`}
                      >
                        SUV / 4x4 / Furgoneta (+10 €)
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 mt-4">
                    <label className="text-sm font-semibold text-accent">Extras Opcionales</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'Pelo de Mascota (+20€)', name: 'Eliminación pelo de mascota (+20 €)' },
                        { id: 'Tratamiento Ozono (+15€)', name: 'Eliminación olores / Ozono (+15 €)' },
                        { id: 'Cera Cerámica (+25€)', name: 'Protección Cera Cerámica (+25 €)' },
                        { id: 'Limpieza Tapicería (+30€)', name: 'Limpieza profunda tapicería (+30 €)' },
                      ].map((ex) => (
                        <div
                          key={ex.id}
                          onClick={() => toggleExtra(ex.id)}
                          className={`p-3 rounded border cursor-pointer flex items-center justify-between text-xs md:text-sm ${
                            selectedExtras.includes(ex.id) ? 'border-primary-cta bg-primary-cta/10 text-foreground font-semibold' : 'border-accent/30 bg-background'
                          }`}
                        >
                          <span>{ex.name}</span>
                          <span className={`w-4 h-4 rounded border flex items-center justify-center ${selectedExtras.includes(ex.id) ? 'bg-primary-cta text-white' : ''}`}>
                            {selectedExtras.includes(ex.id) && <CheckCircle2 className="w-3 h-3" />}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: LOCATION */}
              {currentStep === 3 && (
                <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-primary-cta" />
                    <span>Ubicación en Gran Canaria (A Domicilio)</span>
                  </h3>

                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Municipio</label>
                      <select
                        value={municipio}
                        onChange={(e) => setMunicipio(e.target.value)}
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      >
                        {MUNICIPIOS.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Dirección exact o punto de referencia (Calle, Casa, Hotel, Trabajo)</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ej. Calle Triana 45, Las Palmas / Hotel Meloneras / Garaje de empresa"
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      />
                    </div>

                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded text-emerald-400 text-xs md:text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Llegamos a tu ubicación con nuestro vehículo 100% equipado con agua y luz propias.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: DATE & TIME */}
              {currentStep === 4 && (
                <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-primary-cta" />
                    <span>Fecha y Hora de Servicio (Disponible 24/7)</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Fecha deseada</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Hora aproximada</label>
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mt-2">
                    <label className="text-sm font-semibold text-accent">Preferencia Horaria 24h</label>
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setTimeOfDay('dia')}
                        className={`p-3 rounded border text-xs md:text-sm cursor-pointer ${
                          timeOfDay === 'dia' ? 'border-primary-cta bg-primary-cta/15 font-bold' : 'border-accent/30 bg-background'
                        }`}
                      >
                        ☀️ Día (08:00 - 20:00)
                      </button>
                      <button
                        type="button"
                        onClick={() => setTimeOfDay('noche')}
                        className={`p-3 rounded border text-xs md:text-sm cursor-pointer ${
                          timeOfDay === 'noche' ? 'border-primary-cta bg-primary-cta/15 font-bold' : 'border-accent/30 bg-background'
                        }`}
                      >
                        🌙 Noche (20:00 - 08:00)
                      </button>
                      <button
                        type="button"
                        onClick={() => setTimeOfDay('festivo')}
                        className={`p-3 rounded border text-xs md:text-sm cursor-pointer ${
                          timeOfDay === 'festivo' ? 'border-primary-cta bg-primary-cta/15 font-bold' : 'border-accent/30 bg-background'
                        }`}
                      >
                        🎉 Festivos / Urgente
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: CONTACT & CONFIRMATION */}
              {currentStep === 5 && (
                <div className="flex flex-col gap-6 animate-in fade-in duration-200">
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <User className="w-6 h-6 text-primary-cta" />
                    <span>Datos de Contacto y Confirmación</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Nombre completo</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-accent mb-2">Teléfono de contacto</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+34 600 000 000"
                        className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-accent mb-2">Observaciones o notas adicionales (opcional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Coche aparcado en el subterráneo plaza 12 / Llave en recepción"
                      className="w-full p-3 bg-background border border-accent/40 rounded text-foreground text-sm focus:border-primary-cta h-20"
                    />
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 rounded border border-primary-cta/30 bg-primary-cta/5 space-y-2 text-xs md:text-sm">
                    <p className="font-bold text-primary-cta text-base">Resumen de tu Reserva 24/7:</p>
                    <p>• Servicio: <strong className="capitalize">{pkg}</strong> ({vehicle === 'turismo' ? 'Turismo' : 'SUV/Furgoneta'})</p>
                    <p>• Desplazamiento: <strong>desde 5 € según la zona</strong></p>
                    <p>• Municipio: <strong>{municipio}</strong></p>
                    <p>• Fecha & Hora: <strong>{date} a las {time} ({timeOfDay.toUpperCase()})</strong></p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-accent/20">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className={`px-5 py-2.5 rounded text-sm font-medium flex items-center gap-2 cursor-pointer ${
                    currentStep === 1 ? 'opacity-40 cursor-not-allowed' : 'secondary-button'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.prevStep}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="primary-button px-6 py-3 rounded text-white font-bold flex items-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02] transition-transform"
                >
                  <span>{currentStep === 5 ? t.confirmBooking : t.nextStep}</span>
                  {currentStep === 5 ? <MessageCircle className="w-4 h-4 fill-white" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
