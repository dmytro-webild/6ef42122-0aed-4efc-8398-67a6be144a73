import { useState } from 'react';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";
import { LanguageProvider, useLanguage } from '@/lib/i18n';
import { X, ShieldCheck } from 'lucide-react';

function LayoutContent() {
  const { t } = useLanguage();
  const [modalType, setModalType] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  const navItems = [
    { name: t.navHome, href: "#hero" },
    { name: t.navMap, href: "#mapa" },
    { name: t.navCalc, href: "#calculadora" },
    { name: t.navBooking, href: "#reserva" },
    { name: t.navServices, href: "#services" },
    { name: t.navBeforeAfter, href: "#antes-despues" },
    { name: t.navLoyalty, href: "#loyalty" },
    { name: t.navPricing, href: "#pricing" },
    { name: t.navReviews, href: "#reviews" },
    { name: t.navFaq, href: "#faq" },
    { name: t.navContact, href: "#contact" }
  ];

  return (
    <StyleProvider buttonVariant="shift" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
          logo="Lava2GC"
          logoImageSrc="https://storage.googleapis.com/webild/users/user_3HmIunhUsPJFEwuG291xChkZ9Bs/uploaded-1793440355459-mn4tk8ks.png"
          ctaButton={{
            text: "Reservar 24/7",
            href: "https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20un%20lavado%20a%20domicilio",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>

      <main className="flex-grow">
        <Outlet />
      </main>

      <SectionErrorBoundary name="footer">
        <FooterSimple
          brand="LAVA2GC"
          columns={[
            {
              title: "Servicios 24/7",
              items: [
                { label: "Detailing Exterior", href: "#services" },
                { label: "Limpieza Interior", href: "#services" },
                { label: "Tratamiento de Ozono", href: "#services" },
                { label: "Calculadora de Precios", href: "#calculadora" },
                { label: "Reserva Paso a Paso", href: "#reserva" }
              ],
            },
            {
              title: "Zonas en Gran Canaria",
              items: [
                { label: "Las Palmas de Gran Canaria", href: "#mapa" },
                { label: "Maspalomas / S. Bartolomé", href: "#mapa" },
                { label: "Telde & Jinámar", href: "#mapa" },
                { label: "Mogán & Puerto Rico", href: "#mapa" },
                { label: "Arucas, Gáldar & Vecindario", href: "#mapa" }
              ],
            },
            {
              title: "Contacto Directo",
              items: [
                { label: "WhatsApp: +34 656 474 532", href: "https://wa.me/34656474532" },
                { label: "Llamar: +34 656 474 532", href: "tel:+34656474532" },
                { label: "Email: info@lava2.org", href: "mailto:info@lava2.org" },
                { label: "Google Maps Profile: LAVA2GC", href: "https://www.google.com/maps/search/?api=1&query=LAVA2GC" }
              ],
            },
          ]}
          copyright="© 2026 Lava2GC · 24/7 en toda Gran Canaria"
          links={[
            { label: "Política de Privacidad", href: "#privacy" },
            { label: "Términos de Servicio", href: "#terms" },
            { label: "Aviso de Cookies", href: "#cookies" }
          ]}
        />
      </SectionErrorBoundary>

      {/* Legal Modals */}
      {modalType && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
          onClick={() => setModalType(null)}
        >
          <div 
            className="card rounded-2xl p-6 md:p-8 max-w-2xl w-full border border-accent/40 max-h-[85vh] overflow-y-auto relative cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-accent hover:text-white p-2 rounded-full bg-background"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-primary-cta mb-4">
              <ShieldCheck className="w-6 h-6" />
              <h3 className="text-2xl font-bold uppercase">
                {modalType === 'privacy' && 'Política de Privacidad'}
                {modalType === 'terms' && 'Términos de Servicio'}
                {modalType === 'cookies' && 'Aviso de Cookies'}
              </h3>
            </div>

            <div className="space-y-4 text-sm text-accent leading-relaxed">
              <p>
                <strong>Lava2GC (lava2.org)</strong> garantiza la máxima transparencia y protección de datos en la prestación del servicio de lavado y detallado de vehículos a domicilio en la isla de Gran Canaria.
              </p>
              <p>
                • <strong>Responsable:</strong> Lava2GC · Email: info@lava2.org · Teléfono: +34 656 474 532.
              </p>
              <p>
                • <strong>Finalidad:</strong> Gestión y confirmación de citas de lavado a domicilio 24/7 vía WhatsApp o formulario web.
              </p>
              <p>
                • <strong>Cookies:</strong> Utilizadas exclusivamente para conservar las preferencias de idioma y funcionamiento técnico de la aplicación web sin rastreo invasivo.
              </p>
              <p>
                © 2026 Lava2GC · 24/7 en toda Gran Canaria.
              </p>
            </div>
          </div>
        </div>
      )}

    </StyleProvider>
  );
}

export default function Layout() {
  return (
    <LanguageProvider>
      <LayoutContent />
    </LanguageProvider>
  );
}
