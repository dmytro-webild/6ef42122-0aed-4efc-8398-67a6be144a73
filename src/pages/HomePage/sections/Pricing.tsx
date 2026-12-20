import React from 'react';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function PricingSection(): React.JSX.Element {
  return (
    <div id="pricing" data-section="pricing">
      <SectionErrorBoundary name="pricing">
        <PricingHighlightedCards
          tag="Tarifas Transparentes"
          title="Tarifas y Precios"
          description="Servicios premium de lavado de coches a domicilio a tarifas competitivas. Desplazamiento desde 5 € según la zona."
          plans={[
            {
              tag: "Esencial",
              price: "desde 20 €",
              description: "Lavado exterior a mano y llantas.",
              features: [
                "Lavado exterior a mano",
                "Llantas",
                "Cristales exteriores",
                "Secado a mano"
              ],
              primaryButton: {
                text: "Reservar Esencial",
                href: "https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Esencial%20(desde%2020%20%E2%82%AC)"
              }
            },
            {
              tag: "Estándar",
              price: "desde 50 €",
              highlight: "Más Recomendado",
              description: "Interior + exterior completo.",
              features: [
                "Todo lo anterior del paquete Esencial",
                "Aspirado completo",
                "Salpicadero y consola",
                "Plásticos y cristales interiores",
                "Maletero"
              ],
              primaryButton: {
                text: "Reservar Estándar",
                href: "https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Est%C3%A1ndar%20(desde%2050%20%E2%82%AC)"
              }
            },
            {
              tag: "Completo",
              price: "desde 60 €",
              description: "Detailing integral profesional.",
              features: [
                "Todo lo anterior del paquete Estándar",
                "Inyección-extracción en tapicería",
                "Tratamiento de manchas",
                "Nutrición de cuero/plásticos",
                "Cera cerámica protectora"
              ],
              primaryButton: {
                text: "Reservar Completo",
                href: "https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20el%20paquete%20Completo%20(desde%2060%20%E2%82%AC)"
              }
            }
          ]}
          textAnimation="fade"
        />
      </SectionErrorBoundary>
    </div>
  );
}
