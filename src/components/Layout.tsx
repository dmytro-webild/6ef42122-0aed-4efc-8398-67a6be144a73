import { useState } from 'react';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";
import { LanguageProvider, useLanguage } from '@/lib/i18n';
import { X, ShieldCheck, Menu } from 'lucide-react';

function LayoutContent() {
  const { t, language, setLanguage } = useLanguage();
  const [modalType, setModalType] = useState<'privacy' | 'terms' | 'cookies' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: t.navServices || "Servicios", href: "#servicios" },
    { name: "Cómo funciona", href: "#como-funciona" },
    { name: t.navMap || "Zonas", href: "#zonas" },
    { name: t.navBeforeAfter || "Antes y después", href: "#antes-despues" },
    { name: "Fidelidad", href: "#loyalty" },
    { name: t.navFaq || "FAQ", href: "#faq" },
    { name: "Reservar", href: "#reserva" }
  ];

  return (
    <StyleProvider buttonVariant="shift" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      
      <SectionErrorBoundary name="navbar">
        <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
          <div className="w-content-width mx-auto flex items-center justify-between h-16 md:h-20 px-4">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 group">
              <img
                src="https://0m700a-qr.myshopify.com/cdn/shop/files/lava2-logo.png?v=1796651103&width=240"
                alt="LAVA2 Logo"
                className="h-9 md:h-11 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-xl md:text-2xl font-black tracking-tighter text-white">LAVA2</span>
            </a>

            {/* Nav Menu Desktop */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-gray-300">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Right CTAs & Lang */}
            <div className="flex items-center gap-3">
              {/* Language Selector Toggle */}
              <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 text-xs font-bold text-gray-300">
                {(['es', 'en', 'de'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-1 rounded-full uppercase transition-colors cursor-pointer ${
                      language === lang ? 'bg-emerald-500 text-white shadow' : 'hover:text-white'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* Green WhatsApp CTA Button */}
              <a
                href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20un%20lavado%20a%20domicilio"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs md:text-sm font-bold px-3 md:px-4 py-2 md:py-2.5 rounded-full flex items-center gap-1.5 md:gap-2 shadow-lg transition-transform hover:scale-105 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
                <span className="hidden xs:inline">WhatsApp</span>
              </a>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-black/95 border-b border-white/10 backdrop-blur-xl px-4 py-6 animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col gap-4 text-base font-medium text-gray-200">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-emerald-400 py-1 transition-colors border-b border-white/5 pb-2"
                  >
                    {item.name}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </header>
      </SectionErrorBoundary>

      <main className="flex-grow">
        <Outlet />
      </main>

      <SectionErrorBoundary name="footer">
        <FooterSimple
          brand="LAVA2"
          columns={[
            {
              title: "Servicios 24/7",
              items: [
                { label: "Paquete Esencial (desde 20 €)", href: "#servicios" },
                { label: "Paquete Estándar (desde 50 €)", href: "#servicios" },
                { label: "Paquete Completo (desde 60 €)", href: "#servicios" },
                { label: "Pelos de Mascota (desde 20 €)", href: "#servicios" },
                { label: "Tratamiento de Ozono (desde 15 €)", href: "#servicios" }
              ],
            },
            {
              title: "Zonas Gran Canaria",
              items: [
                { label: "Las Palmas de Gran Canaria", href: "#zonas" },
                { label: "Maspalomas / S. Bartolomé", href: "#zonas" },
                { label: "Telde & Jinámar", href: "#zonas" },
                { label: "Mogán & Puerto Rico", href: "#zonas" },
                { label: "Arucas, Gáldar & Vecindario", href: "#zonas" }
              ],
            },
            {
              title: "Contacto Directo",
              items: [
                { label: "WhatsApp: +34 656 474 532", href: "https://wa.me/34656474532" },
                { label: "Email: matteoronsies@gmail.com", href: "mailto:matteoronsies@gmail.com" },
                { label: "Pago en efectivo o Bizum", href: "#contacto" }
              ],
            },
          ]}
          copyright="© 2026 LAVA2. Todos los derechos reservados."
          links={[
            { label: "Política de Privacidad", href: "#privacy" }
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
