/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type Language = 'es' | 'en' | 'de';

export const translations = {
  es: {
    badge247: "Disponibles ahora • 24/7",
    heroTag: "Lavado de coches a domicilio en Gran Canaria",
    heroH1: "Lavado de coches a domicilio en Gran Canaria, 24h, 7 días",
    heroSub: "Vamos a tu casa, oficina u hotel, de día o de noche. Tú no te mueves, tu coche queda impecable.",
    btnWhatsapp: "Reserva 24/7 por WhatsApp",
    btnCalculate: "Calcular Precio y Reservar",
    btnCall: "Llamar ahora: +34 656 474 532",
    navHome: "Inicio",
    navMap: "Mapa Gran Canaria",
    navCalc: "Calculadora",
    navBooking: "Reserva 24/7",
    navServices: "Servicios",
    navBeforeAfter: "Antes/Después",
    navLoyalty: "Fidelidad",
    navPricing: "Precios",
    navReviews: "Reseñas",
    navFaq: "FAQ",
    navContact: "Contacto",
    
    // Map section
    mapTitle: "Mapa de Gran Canaria - Servicio a Domicilio 24/7",
    mapSub: "Cubrimos toda la isla. Haz clic en tu municipio o busca tu ubicación exacta.",
    mapSearchPlaceholder: "Introduce tu municipio o dirección en Gran Canaria...",
    mapSearchBtn: "Buscar zona",
    mapLocationBtn: "Usar mi ubicación",
    mapAvailableBadge: "Disponible 24/7 en toda la isla",
    mapReserveZone: "Reservar ahora en esta zona",
    
    // Calculator
    calcTitle: "Calculadora de Precios en Tiempo Real",
    calcSub: "Calcula al instante el coste estimado para el lavado de tu vehículo a domicilio.",
    vehicleType: "Tipo de Vehículo",
    turismo: "Turismo / Compacto / Berlina (Base)",
    suv: "SUV / Todoterreno / Furgoneta (+10 €)",
    selectPackage: "Selecciona tu Paquete",
    packageEsencial: "Esencial (desde 20 €)",
    packageEstandar: "Estándar (desde 50 €)",
    packageCompleto: "Completo (desde 60 €)",
    selectExtras: "Extras Opcionales",
    extraPet: "Eliminación de pelo de mascota (desde 20 €)",
    extraOzone: "Eliminación de olores con Ozono (desde 15 €)",
    extraWax: "Tratamiento Cera Cerámica (+25 €)",
    extraUpholstery: "Limpieza profunda tapicería (+30 €)",
    estimatedTotal: "Precio Estimado:",
    sendCalcWhatsapp: "Reservar este presupuesto por WhatsApp",
    
    // Step booking
    stepTitle: "Reserva Tu Lavado Paso a Paso",
    stepSub: "Completa el formulario interactivo y confirmaremos tu cita 24/7 al instante por WhatsApp.",
    step1: "1. Servicio",
    step2: "2. Vehículo y Extras",
    step3: "3. Ubicación",
    step4: "4. Fecha y Hora 24/7",
    step5: "5. Confirmación",
    nextStep: "Siguiente paso",
    prevStep: "Paso anterior",
    confirmBooking: "Confirmar y Abrir WhatsApp",
    
    // Loyalty
    loyaltyTitle: "Tarjeta de Fidelidad Digital Lava2GC",
    loyaltySub: "¡Premiamos tu fidelidad! Por cada 10 lavados realizados, el lavado nº 11 es 100% GRATIS.",
    stampFree: "¡11º LAVADO GRATIS!",
    
    // FAQs
    faqTitle: "Preguntas Frecuentes (FAQ)",
    faqSub: "Todo lo que necesitas saber sobre nuestro servicio de lavado a domicilio 24/7 en Gran Canaria.",
    faqSearchPlaceholder: "Buscar una pregunta...",
    
    // WhatsApp popup
    waPopup: "¿Necesitas un lavado ahora? Estamos disponibles 24/7",
  },
  en: {
    badge247: "Available Now • 24/7",
    heroTag: "Mobile Car Wash in Gran Canaria",
    heroH1: "Mobile Car Wash in Gran Canaria, 24/7",
    heroSub: "We come to your house, office or hotel, day or night. You stay comfortable, your car stays spotless.",
    btnWhatsapp: "Book 24/7 on WhatsApp",
    btnCalculate: "Calculate Price & Book",
    btnCall: "Call now: +34 656 474 532",
    navHome: "Home",
    navMap: "Gran Canaria Map",
    navCalc: "Calculator",
    navBooking: "24/7 Booking",
    navServices: "Services",
    navBeforeAfter: "Before/After",
    navLoyalty: "Loyalty",
    navPricing: "Pricing",
    navReviews: "Reviews",
    navFaq: "FAQ",
    navContact: "Contact",
    
    // Map section
    mapTitle: "Gran Canaria Map - 24/7 Mobile Service",
    mapSub: "We cover the whole island. Click on your municipality or search your exact location.",
    mapSearchPlaceholder: "Enter your town or address in Gran Canaria...",
    mapSearchBtn: "Search zone",
    mapLocationBtn: "Use my location",
    mapAvailableBadge: "Available 24/7 island-wide",
    mapReserveZone: "Book now in this zone",
    
    // Calculator
    calcTitle: "Real-Time Price Calculator",
    calcSub: "Instantly estimate the cost of your mobile car wash.",
    vehicleType: "Vehicle Type",
    turismo: "Sedan / Hatchback / Compact (Base)",
    suv: "SUV / 4x4 / Van (+10 €)",
    selectPackage: "Select Your Package",
    packageEsencial: "Essential (from €20)",
    packageEstandar: "Standard (from €50)",
    packageCompleto: "Complete (from €60)",
    selectExtras: "Optional Extras",
    extraPet: "Pet hair removal (from €20)",
    extraOzone: "Odor elimination with Ozone (from €15)",
    extraWax: "Ceramic Wax Treatment (+€25)",
    extraUpholstery: "Deep upholstery cleaning (+€30)",
    estimatedTotal: "Estimated Price:",
    sendCalcWhatsapp: "Book this estimate on WhatsApp",
    
    // Step booking
    stepTitle: "Step-by-Step Car Wash Booking",
    stepSub: "Fill out the interactive form and confirm your 24/7 appointment instantly via WhatsApp.",
    step1: "1. Service",
    step2: "2. Vehicle & Extras",
    step3: "3. Location",
    step4: "4. Date & Time 24/7",
    step5: "5. Confirmation",
    nextStep: "Next step",
    prevStep: "Previous step",
    confirmBooking: "Confirm & Open WhatsApp",
    
    // Loyalty
    loyaltyTitle: "Lava2GC Digital Loyalty Card",
    loyaltySub: "We reward your loyalty! After 10 washes, your 11th wash is 100% FREE.",
    stampFree: "11th WASH FREE!",
    
    // FAQs
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqSub: "Everything you need to know about our 24/7 mobile car wash service in Gran Canaria.",
    faqSearchPlaceholder: "Search a question...",
    
    // WhatsApp popup
    waPopup: "Need a car wash right now? We are available 24/7",
  },
  de: {
    badge247: "Jetzt verfügbar • 24/7",
    heroTag: "Mobile Autowäsche auf Gran Canaria",
    heroH1: "Mobile Autowäsche auf Gran Canaria, 24/7",
    heroSub: "Wir kommen zu Ihnen nach Hause, ins Büro oder ins Hotel, Tag und Nacht. Sie entspannen sich, Ihr Auto wird makellos.",
    btnWhatsapp: "24/7 über WhatsApp buchen",
    btnCalculate: "Preis berechnen & Buchen",
    btnCall: "Jetzt anrufen: +34 656 474 532",
    navHome: "Startseite",
    navMap: "Gran Canaria Karte",
    navCalc: "Rechner",
    navBooking: "24/7 Buchung",
    navServices: "Leistungen",
    navBeforeAfter: "Vorher/Nachher",
    navLoyalty: "Treuekarte",
    navPricing: "Preise",
    navReviews: "Bewertungen",
    navFaq: "FAQ",
    navContact: "Kontakt",
    
    // Map section
    mapTitle: "Karte von Gran Canaria - 24/7 Mobiler Service",
    mapSub: "Wir decken die gesamte Insel ab. Klicken Sie auf Ihre Gemeinde oder suchen Sie Ihren Standort.",
    mapSearchPlaceholder: "Gemeinde oder Adresse auf Gran Canaria eingeben...",
    mapSearchBtn: "Zone suchen",
    mapLocationBtn: "Standort verwenden",
    mapAvailableBadge: "24/7 auf der gesamten Insel verfügbar",
    mapReserveZone: "Jetzt für diese Zone buchen",
    
    // Calculator
    calcTitle: "Echtzeit-Preisrechner",
    calcSub: "Berechnen Sie sofort die geschätzten Kosten für Ihre mobile Autowäsche.",
    vehicleType: "Fahrzeugtyp",
    turismo: "Limousine / Kompaktwagen (Basis)",
    suv: "SUV / Geländewagen / Transporter (+10 €)",
    selectPackage: "Wählen Sie Ihr Paket",
    packageEsencial: "Essentiell (ab 20 €)",
    packageEstandar: "Standard (ab 50 €)",
    packageCompleto: "Komplett (ab 60 €)",
    selectExtras: "Optionale Extras",
    extraPet: "Tierhaarentfernung (ab 20 €)",
    extraOzone: "Geruchsbeseitigung mit Ozon (ab 15 €)",
    extraWax: "Keramik-Wachs-Behandlung (+25 €)",
    extraUpholstery: "Tiefenreinigung der Polster (+30 €)",
    estimatedTotal: "Geschätzter Preis:",
    sendCalcWhatsapp: "Dieses Angebot auf WhatsApp buchen",
    
    // Step booking
    stepTitle: "Schritt-für-Schritt Buchung",
    stepSub: "Füllen Sie das Formular aus und bestätigen Sie Ihren 24/7 Termin direkt per WhatsApp.",
    step1: "1. Leistung",
    step2: "2. Fahrzeug & Extras",
    step3: "3. Standort",
    step4: "4. Datum & Uhrzeit 24/7",
    step5: "5. Bestätigung",
    nextStep: "Nächster Schritt",
    prevStep: "Vorheriger Schritt",
    confirmBooking: "Bestätigen & WhatsApp öffnen",
    
    // Loyalty
    loyaltyTitle: "Lava2GC Digitale Treuekarte",
    loyaltySub: "Wir belohnen Ihre Treue! Nach 10 Wäschen ist die 11. Wäsche 100% KOSTENLOS.",
    stampFree: "11. WÄSCHE GRATIS!",
    
    // FAQs
    faqTitle: "Häufig gestellte Fragen (FAQ)",
    faqSub: "Alles, was Sie über unseren 24/7 mobilen Autowaschservice auf Gran Canaria wissen müssen.",
    faqSearchPlaceholder: "Frage suchen...",
    
    // WhatsApp popup
    waPopup: "Brauchen Sie jetzt eine Autowäsche? Wir sind 24/7 für Sie da",
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.es;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es');

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'es' as Language,
      setLanguage: () => {},
      t: translations.es,
    };
  }
  return context;
}
