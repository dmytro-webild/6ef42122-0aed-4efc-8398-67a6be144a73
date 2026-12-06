import React from 'react';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function PricingSection(): React.JSX.Element {
  return (
    <div id="pricing" data-section="pricing">
      <SectionErrorBoundary name="pricing">
        <PricingHighlightedCards
          tag="Transparencia 24/7"
          title="Tarifas y Precios"
          description="Servicios premium de lavado de coches a domicilio a tarifas competitivas. Desplazamiento desde 5 € según la zona."
          plans={[
            {
              tag: "Esencial",
              price: "desde 20 €",
              description: "Lavado exterior básico.",
              features: [
                "Lavado a mano",
                "Brillo de neumáticos",
                "Limpieza de cristales"
              ],
              primaryButton: {
                text: "Reservar Ahora",
                href: "https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20el%20paquete%20Esencial%20(desde%2020%20%E2%82%AC)"
              }
            },
            {
              tag: "Estándar",
              price: "desde 50 €",
              highlight: "Más Recomendado",
              description: "Interior y exterior estándar.",
              features: [
                "Aspirado completo",
                "Limpieza de plásticos e interior",
                "Cristales"
              ],
              primaryButton: {
                text: "Reservar Ahora",
                href: "https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20el%20paquete%20Est%C3%A1ndar%20(desde%2050%20%E2%82%AC)"
              }
            },
            {
              tag: "Completo",
              price: "desde 60 €",
              description: "Lavado completo profesional por dentro y por fuera.",
              features: [
                "Interior completo",
                "Exterior completo",
                "Detallado integral"
              ],
              primaryButton: {
                text: "Reservar Ahora",
                href: "https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20el%20paquete%20Completo%20(desde%2060%20%E2%82%AC)"
              }
            }
          ]}
          textAnimation="fade"
        />
      </SectionErrorBoundary>
    </div>
  );
}
