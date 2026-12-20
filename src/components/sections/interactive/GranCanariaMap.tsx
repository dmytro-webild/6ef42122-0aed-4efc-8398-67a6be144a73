import React, { useState, useEffect, useRef } from 'react';
import { Navigation, Search, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface Zone {
  name: string;
  lat: number;
  lng: number;
  desc: string;
}

const ZONES: Zone[] = [
  { name: "Maspalomas / San Bartolomé de Tirajana", lat: 27.7606, lng: -15.5860, desc: "Zona principal de atención prioritaria: Playa del Inglés, Maspalomas, Meloneras y San Agustín." },
  { name: "Mogán / Puerto Rico", lat: 27.8173, lng: -15.7265, desc: "Zona principal de atención prioritaria: Arguineguín, Puerto Rico, Amadores y Mogán." },
  { name: "Las Palmas de Gran Canaria", lat: 28.1235, lng: -15.4363, desc: "Servicio a domicilio en toda la capital, Vegueta, Puerto-Canteras, Mesa y López." },
  { name: "Telde", lat: 27.9946, lng: -15.4172, desc: "Atención a domicilio en San Gregorio, Jinámar, Melenara y La Garita." },
  { name: "Santa Lucía de Tirajana / Vecindario", lat: 27.8711, lng: -15.4746, desc: "Servicio en Vecindario, Doctoral y Pozo Izquierdo." },
  { name: "Arucas", lat: 28.1172, lng: -15.5230, desc: "Atención en Arucas centro, Bañaderos y Santidad." },
  { name: "Gáldar", lat: 28.1444, lng: -15.6558, desc: "Servicio a domicilio en Gáldar, Sardina del Norte y Barrial." },
  { name: "Agüimes", lat: 27.9056, lng: -15.4452, desc: "Servicio a domicilio en Agüimes pueblo, Arinaga y Cruce de Arinaga." },
  { name: "Santa Brígida", lat: 28.0319, lng: -15.5003, desc: "Detallado a domicilio en Villa de Santa Brígida y Tafira." },
  { name: "Teror", lat: 28.0583, lng: -15.5481, desc: "Servicio móvil en Teror y alrededores." }
];

interface LeafletInstance {
  setView: (center: [number, number], zoom: number) => void;
  remove: () => void;
}

export default function GranCanariaMap(): React.JSX.Element {
  const { t, language } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<Zone>(ZONES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletInstance | null>(null);

  const title = language === 'en'
    ? "We cover all of Gran Canaria"
    : language === 'de'
    ? "Wir decken ganz Gran Canaria ab"
    : "Cubrimos toda Gran Canaria";

  const subtitle = language === 'en'
    ? "We bring the wash and detailing to wherever your car is, anywhere on the island."
    : language === 'de'
    ? "Wir bringen Wäsche und Detailing dorthin, wo Ihr Auto steht, überall auf der Insel."
    : "Llevamos el lavado y detailing a donde esté tu coche, en cualquier punto de la isla.";

  const travelNotice = language === 'en'
    ? "Travel fee from €5, depending on the area."
    : language === 'de'
    ? "Anfahrtsgebühr ab 5 €, je nach Gebiet."
    : "Tarifa de desplazamiento desde 5 €, según la zona.";

  useEffect(() => {
    const loadLeaflet = async () => {
      if (!(window as unknown as Record<string, unknown>).L) {
        if (!document.getElementById('leaflet-css')) {
          const link = document.createElement('link');
          link.id = 'leaflet-css';
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          document.head.appendChild(link);
        }

        if (!document.getElementById('leaflet-js')) {
          const script = document.createElement('script');
          script.id = 'leaflet-js';
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = () => initMap();
          document.head.appendChild(script);
        } else {
          initMap();
        }
      } else {
        initMap();
      }
    };

    const initMap = () => {
      const globalWindow = window as unknown as Record<string, unknown>;
      if (!mapContainerRef.current || mapInstanceRef.current || !globalWindow.L) return;
      
      const L = globalWindow.L as {
        map: (element: HTMLElement, options: unknown) => LeafletInstance;
        tileLayer: (url: string, options: unknown) => { addTo: (map: LeafletInstance) => void };
        marker: (coords: [number, number]) => {
          addTo: (map: LeafletInstance) => {
            bindPopup: (content: string) => { openPopup: () => void };
            on: (event: string, fn: () => void) => void;
          };
        };
      };

      const map = L.map(mapContainerRef.current, {
        center: [27.95, -15.58],
        zoom: 10,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | LAVA2',
        maxZoom: 18,
      }).addTo(map);

      ZONES.forEach((zone) => {
        const marker = L.marker([zone.lat, zone.lng]).addTo(map);
        marker.bindPopup(`
          <div style="text-align: center; font-family: sans-serif; padding: 4px;">
            <strong style="color: #106EFB; font-size: 14px;">${zone.name}</strong>
            <p style="margin: 4px 0; font-size: 12px; color: #333;">🟢 Reserva por WhatsApp</p>
            <a href="https://wa.me/34656474532?text=Hola%20LAVA2,%20quiero%20reservar%20un%20lavado%20a%20domicilio%20en%20${encodeURIComponent(zone.name)}" 
               target="_blank" 
               style="display: inline-block; background: #106EFB; color: white; padding: 4px 10px; border-radius: 4px; text-decoration: none; font-size: 11px; font-weight: bold; margin-top: 4px;">
               Reservar por WhatsApp
            </a>
          </div>
        `);
        marker.on('click', () => {
          setSelectedZone(zone);
        });
      });

      mapInstanceRef.current = map;
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const queryLower = searchQuery.toLowerCase();
    const matched = ZONES.find(z => z.name.toLowerCase().includes(queryLower));

    if (matched) {
      setSelectedZone(matched);
      setSearchResult(`¡Llegamos a ${matched.name}! Servicio disponible con reserva previa por WhatsApp.`);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([matched.lat, matched.lng], 13);
      }
    } else {
      setSearchResult(`¡Sí! Cobertura confirmada en "${searchQuery}" y en toda Gran Canaria. Reserva por WhatsApp.`);
    }
  };

  const handleUseLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          const { latitude, longitude } = position.coords;
          setSearchResult(`Ubicación detectada (Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}). ¡Cubrimos tu dirección! Reserva por WhatsApp.`);
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setView([latitude, longitude], 13);
            const globalWindow = window as unknown as Record<string, unknown>;
            if (globalWindow.L) {
              const L = globalWindow.L as {
                marker: (coords: [number, number]) => {
                  addTo: (map: LeafletInstance) => {
                    bindPopup: (content: string) => { openPopup: () => void };
                  };
                };
              };
              L.marker([latitude, longitude]).addTo(mapInstanceRef.current)
                .bindPopup('<b>Tu Ubicación</b><br>🟢 Cobertura LAVA2 Activa')
                .openPopup();
            }
          }
        },
        () => {
          setIsLocating(false);
          setSearchResult("No se pudo obtener la ubicación exacta, pero recuerda que cubrimos toda la isla de Gran Canaria con reserva previa.");
        }
      );
    } else {
      setIsLocating(false);
      setSearchResult("Servicio activo en toda la isla de Gran Canaria con reserva por WhatsApp.");
    }
  };

  const currentWaUrl = `https://wa.me/34656474532?text=Hola%20LAVA2,%20quisiera%20reservar%20un%20lavado%20a%20domicilio%20en%20${encodeURIComponent(selectedZone.name)}`;

  return (
    <section id="zonas" data-section="zonas" className="relative bg-background py-[var(--section-space)] text-foreground border-b border-border/40">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,4vw,3rem)]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{travelNotice}</span>
          </div>

          <h2 className="text-[length:var(--text-h1)] font-heading tracking-[-0.04em] text-balance text-foreground">
            {title}
          </h2>

          <p className="max-w-2xl text-[length:var(--text-body-lg)] text-muted-foreground text-balance">
            {subtitle}
          </p>
        </div>

        {/* Search Bar & Location controls */}
        <div className="card p-[clamp(1rem,2vw,1.5rem)] flex flex-col md:flex-row gap-3 items-center justify-between shadow-lg">
          <form onSubmit={handleSearch} className="flex-1 flex flex-col md:flex-row gap-2 w-full">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.mapSearchPlaceholder}
                className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border rounded-md text-foreground placeholder:text-muted-foreground text-[length:var(--text-body)] focus:outline-none focus:ring-1 focus:ring-primary-cta"
              />
            </div>
            <button
              type="submit"
              className="btn-primary min-h-[2.875rem] px-6 rounded-md font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="btn-label">{t.mapSearchBtn}</span>
            </button>
          </form>

          <button
            onClick={handleUseLocation}
            disabled={isLocating}
            className="btn-secondary min-h-[2.875rem] px-5 rounded-md font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] flex items-center gap-2 cursor-pointer w-full md:w-auto justify-center"
          >
            <Navigation className={`w-3.5 h-3.5 text-primary-cta ${isLocating ? 'animate-spin' : ''}`} />
            <span className="btn-label">{isLocating ? "Localizando..." : t.mapLocationBtn}</span>
          </button>
        </div>

        {/* Search status result banner */}
        {searchResult && (
          <div className="p-4 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-in fade-in duration-300 font-mono text-[length:var(--text-small)]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <p>{searchResult}</p>
          </div>
        )}

        {/* Interactive Map Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--gap)]">
          {/* Map Box */}
          <div className="lg:col-span-7 xl:col-span-8 card overflow-hidden relative min-h-[400px] md:min-h-[500px]">
            <div ref={mapContainerRef} className="w-full h-full min-h-[400px] md:min-h-[500px] z-0" />
          </div>

          {/* Zone Details Box */}
          <div className="lg:col-span-5 xl:col-span-4 card p-[clamp(1.25rem,2.5vw,2rem)] flex flex-col justify-between gap-6 relative">
            <div>
              <div className="flex items-center gap-2 text-primary-cta font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zona Seleccionada</span>
              </div>
              
              <h3 className="text-[length:var(--text-h3)] font-heading font-medium tracking-tight mb-2 text-foreground">
                {selectedZone.name}
              </h3>
              
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Servicio Móvil · Reserva por WhatsApp</span>
              </div>

              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                {selectedZone.desc}
              </p>

              <div className="space-y-3 border-t border-border/60 pt-4 text-[length:var(--text-small)] text-foreground/90">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Desplazamiento a domicilio desde 5 € según la zona</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Llegada según zona y disponibilidad</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Agua y electricidad propias (100% Autónomo)</span>
                </div>
              </div>
            </div>

            {/* Municipalities Quick Selector */}
            <div>
              <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                Municipios Principales
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {ZONES.map((zone) => (
                  <button
                    key={zone.name}
                    onClick={() => {
                      setSelectedZone(zone);
                      if (mapInstanceRef.current) {
                        mapInstanceRef.current.setView([zone.lat, zone.lng], 13);
                      }
                    }}
                    className={`px-2.5 py-1 text-[0.75rem] font-mono rounded transition-colors cursor-pointer ${
                      selectedZone.name === zone.name
                        ? 'bg-primary-cta text-white font-semibold'
                        : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50'
                    }`}
                  >
                    {zone.name.split(' / ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <a
              href={currentWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full min-h-[3rem] rounded-md font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-current text-white shrink-0" />
              <span className="btn-label">{t.mapReserveZone}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
