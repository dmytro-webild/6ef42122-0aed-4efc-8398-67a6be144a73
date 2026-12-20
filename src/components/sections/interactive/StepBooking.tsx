import React, { useState } from 'react';
import { Calendar, Clock, MessageCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export default function StepBooking(): React.JSX.Element {
  const { language } = useLanguage();

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [vehicle, setVehicle] = useState<'car' | 'suv' | 'van'>('car');
  const [pkg, setPkg] = useState<'esencial' | 'estandar' | 'completo' | 'unsure'>('estandar');
  const [extras, setExtras] = useState<{ pet: boolean; ozone: boolean }>({
    pet: false,
    ozone: false,
  });
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:00');

  // Pricing calculations
  const packageBase = pkg === 'esencial' ? 20 : pkg === 'estandar' ? 50 : pkg === 'completo' ? 60 : 0;
  const vehicleExtra = (vehicle === 'suv' || vehicle === 'van') ? 10 : 0;
  const petPrice = extras.pet ? 20 : 0;
  const ozonePrice = extras.ozone ? 15 : 0;
  const estimatedTotal = (packageBase > 0 ? packageBase : 20) + vehicleExtra + petPrice + ozonePrice;

  const toggleExtra = (key: 'pet' | 'ozone') => {
    setExtras(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const vehicleText = vehicle === 'car' ? 'Coche' : vehicle === 'suv' ? 'SUV (+10 €)' : 'Furgoneta (+10 €)';
    const pkgText = pkg === 'esencial' ? 'Esencial (desde 20 €)' : pkg === 'estandar' ? 'Estándar (desde 50 €)' : pkg === 'completo' ? 'Completo (desde 60 €)' : 'Necesito asesoramiento';
    const extrasList = [];
    if (extras.pet) extrasList.push('Pelo de mascota (desde 20 €)');
    if (extras.ozone) extrasList.push('Tratamiento de ozono (desde 15 €)');

    const message = encodeURIComponent(
      `🚗 *SOLICITUD DE CITA - LAVA2*\n\n` +
      `👤 *Nombre:* ${name || 'No indicado'}\n` +
      `📞 *Teléfono:* ${phone || 'No indicado'}\n` +
      `📍 *Zona/Municipio:* ${area || 'Gran Canaria'}\n` +
      `🚙 *Vehículo:* ${vehicleText}\n` +
      `✨ *Paquete:* ${pkgText}\n` +
      `➕ *Extras:* ${extrasList.length > 0 ? extrasList.join(', ') : 'Ninguno'}\n` +
      `📅 *Fecha preferida:* ${date}\n` +
      `⏰ *Hora preferida:* ${time}\n` +
      `💰 *Total estimado:* desde ${estimatedTotal} € (incluye desplazamiento desde 5 €; precio final confirmado por WhatsApp)\n\n` +
      `Hola LAVA2, quisiera confirmar disponibilidad para esta solicitud.`
    );

    window.open(`https://wa.me/34656474532?text=${message}`, '_blank');
  };

  const title = language === 'en'
    ? "Request your appointment"
    : language === 'de'
    ? "Termin anfragen"
    : "Solicita tu cita";

  const subtitle = language === 'en'
    ? "Fill in the form and WhatsApp will open with a summary of your request. We'll reply to confirm availability: your appointment isn't confirmed until we answer."
    : language === 'de'
    ? "Füllen Sie das Formular aus und WhatsApp öffnet sich mit einer Zusammenfassung Ihrer Anfrage. Wir antworten zur Terminbestätigung."
    : "Rellena el formulario y se abrirá WhatsApp con el resumen de tu solicitud. Te responderemos para confirmar disponibilidad: tu cita no queda confirmada hasta que te respondamos.";

  return (
    <section id="reserva" data-section="reserva" className="relative bg-background py-[var(--section-space)] text-foreground border-b border-border/40">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,4vw,3rem)]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-emerald-400">
            Reserva Directa WhatsApp
          </p>

          <h2 className="text-[length:var(--text-h1)] font-heading tracking-[-0.04em] text-balance text-foreground">
            {title}
          </h2>

          <p className="max-w-2xl text-[length:var(--text-body-lg)] text-muted-foreground text-balance">
            {subtitle}
          </p>
        </div>

        {/* Form & Calculator Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--gap)] items-start">
          
          {/* Form Fields Card (8 cols) */}
          <div className="lg:col-span-7 xl:col-span-8 card p-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-5">
            
            {/* Name */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Name *" : language === 'de' ? "Name *" : "Nombre *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === 'en' ? "Your name" : "Tu nombre"}
                className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Phone *" : language === 'de' ? "Telefon *" : "Teléfono *"}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+34 600 000 000"
                className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Area */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Area or town *" : language === 'de' ? "Gebiet oder Stadt *" : "Zona o municipio *"}
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder={language === 'en' ? "e.g. Las Palmas, Maspalomas, Telde" : "Ej. Las Palmas, Maspalomas, Telde..."}
                className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Vehicle type */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Vehicle type *" : language === 'de' ? "Fahrzeugtyp *" : "Tipo de vehículo *"}
              </label>
              <select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value as 'car' | 'suv' | 'van')}
                className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta"
              >
                <option value="car">{language === 'en' ? "Car" : "Coche"}</option>
                <option value="suv">{language === 'en' ? "SUV (+€10)" : "SUV (+10 €)"}</option>
                <option value="van">{language === 'en' ? "Van (+€10)" : "Furgoneta (+10 €)"}</option>
              </select>
            </div>

            {/* Package */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Package *" : language === 'de' ? "Paket *" : "Paquete *"}
              </label>
              <select
                value={pkg}
                onChange={(e) => setPkg(e.target.value as 'esencial' | 'estandar' | 'completo' | 'unsure')}
                className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta"
              >
                <option value="esencial">Esencial (desde 20 €)</option>
                <option value="estandar">Estándar (desde 50 €)</option>
                <option value="completo">Completo (desde 60 €)</option>
                <option value="unsure">{language === 'en' ? "Not sure, I need advice" : "No lo sé, necesito asesoramiento"}</option>
              </select>
            </div>

            {/* Extras optional */}
            <div>
              <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {language === 'en' ? "Extras (optional)" : language === 'de' ? "Extras (optional)" : "Extras (opcional)"}
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => toggleExtra('pet')}
                  className={`p-3 rounded-md border font-mono text-[0.75rem] text-left flex-1 transition-all cursor-pointer ${
                    extras.pet
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 font-semibold'
                      : 'border-border/60 bg-muted/40 text-muted-foreground hover:border-border hover:text-foreground'
                  }`}
                >
                  {language === 'en' ? "Pet hair removal · from €20" : "Eliminación pelo mascota · desde 20 €"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleExtra('ozone')}
                  className={`p-3 rounded-md border font-mono text-[0.75rem] text-left flex-1 transition-all cursor-pointer ${
                    extras.ozone
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 font-semibold'
                      : 'border-border/60 bg-muted/40 text-muted-foreground hover:border-border hover:text-foreground'
                  }`}
                >
                  {language === 'en' ? "Odour / ozone treatment · from €15" : "Tratamiento ozono / olores · desde 15 €"}
                </button>
              </div>
            </div>

            {/* Date and Time Pickers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{language === 'en' ? "Preferred date" : "Fecha preferida"}</span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta"
                />
              </div>

              <div>
                <label className="block font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{language === 'en' ? "Preferred time" : "Hora preferida"}</span>
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full p-3 bg-muted/40 border border-border rounded-md text-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta"
                />
              </div>
            </div>

          </div>

          {/* Real-Time Price Estimation Card (4 cols) */}
          <div className="lg:col-span-5 xl:col-span-4 card p-[clamp(1.5rem,3vw,2.5rem)] flex flex-col justify-between gap-6 border border-emerald-500/40 sticky top-24">
            <div>
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-emerald-400">
                {language === 'en' ? "ESTIMATED PRICE" : "PRECIO ESTIMADO"}
              </span>

              <div className="my-4 flex items-baseline gap-2">
                <span className="font-mono text-sm text-muted-foreground">desde</span>
                <span className="text-[length:var(--text-h1)] font-heading font-medium tracking-tight text-emerald-400">
                  {estimatedTotal} €
                </span>
              </div>

              <div className="p-3 bg-muted/40 border border-border/60 rounded-md font-mono text-xs text-muted-foreground leading-relaxed space-y-2 mb-4">
                <p className="font-semibold text-emerald-400">
                  {language === 'en'
                    ? `Total estimated from €${estimatedTotal} (includes travel from €5; final price confirmed on WhatsApp)`
                    : `Total estimado desde ${estimatedTotal} € (incluye desplazamiento desde 5 €; precio final confirmado por WhatsApp)`}
                </p>
                <div className="pt-2 border-t border-border/40 flex justify-between text-foreground/90">
                  <span>Desplazamiento mínimo:</span>
                  <span className="text-emerald-400">desde 5 €</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                className="btn-primary w-full min-h-[3.25rem] rounded-md font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current text-white shrink-0" />
                <span className="btn-label">{language === 'en' ? "Send request via WhatsApp" : "Enviar solicitud por WhatsApp"}</span>
              </button>

              <div className="flex items-start gap-2 text-[11px] font-mono text-muted-foreground leading-normal mt-1">
                <AlertCircle className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  {language === 'en'
                    ? "Your details aren't stored on this website: they're only included in the WhatsApp message you send."
                    : "Tus datos no se guardan en esta web: solo se incluyen en el mensaje de WhatsApp que envías."}
                </span>
              </div>
            </div>

          </div>

        </form>

      </div>
    </section>
  );
}
