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
  { name: "Las Palmas de Gran Canaria", lat: 28.1235, lng: -15.4363, desc: "Servicio 24/7 en toda la capital, Vegueta, Puerto-Canteras, Mesa y López." },
  { name: "Maspalomas / San Bartolomé de Tirajana", lat: 27.7606, lng: -15.5860, desc: "Servicio 24/7 en Playa del Inglés, Maspalomas, Meloneras y San Agustín." },
  { name: "Telde", lat: 27.9946, lng: -15.4172, desc: "Atención inmediata 24h en San Gregorio, Jinámar, Melenara y La Garita." },
  { name: "Mogán / Puerto Rico", lat: 27.8173, lng: -15.7265, desc: "Servicio a domicilio 24/7 en Arguineguín, Puerto Rico, Amadores y Mogán." },
  { name: "Santa Lucía de Tirajana / Vecindario", lat: 27.8711, lng: -15.4746, desc: "Lavado rápido en Vecindario, Doctoral y Pozo Izquierdo 24/7." },
  { name: "Arucas", lat: 28.1172, lng: -15.5230, desc: "Atención 24h en Arucas centro, Bañaderos y Santidad." },
  { name: "Gáldar", lat: 28.1444, lng: -15.6558, desc: "Servicio a domicilio en Gáldar, Sardina del Norte y Barrial." },
  { name: "Agüimes", lat: 27.9056, lng: -15.4452, desc: "Servicio 24/7 en Agüimes pueblo, Arinaga y Cruce de Arinaga." },
  { name: "Santa Brígida", lat: 28.0319, lng: -15.5003, desc: "Detallado a domicilio en Villa de Santa Brígida y Tafira." },
  { name: "Teror", lat: 28.0583, lng: -15.5481, desc: "Servicio móvil 24h en Teror y alrededores." }
];

interface LeafletInstance {
  setView: (center: [number, number], zoom: number) => void;
  remove: () => void;
}

export default function GranCanariaMap(): React.JSX.Element {
  const { t } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<Zone>(ZONES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletInstance | null>(null);

  useEffect(() => {
    // Load Leaflet dynamically if not loaded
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

      // Center on Gran Canaria
      const map = L.map(mapContainerRef.current, {
        center: [27.95, -15.58],
        zoom: 10,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | Lava2GC',
        maxZoom: 18,
      }).addTo(map);

      // Add markers
      ZONES.forEach((zone) => {
        const marker = L.marker([zone.lat, zone.lng]).addTo(map);
        marker.bindPopup(`
          <div style="text-align: center; font-family: sans-serif; padding: 4px;">
            <strong style="color: #106EFB; font-size: 14px;">${zone.name}</strong>
            <p style="margin: 4px 0; font-size: 12px; color: #333;">🟢 Disponible 24/7</p>
            <a href="https://wa.me/34656474532?text=Hola%20Lava2GC,%20quiero%20reservar%20un%20lavado%20a%20domicilio%20en%20${encodeURIComponent(zone.name)}" 
               target="_blank" 
               style="display: inline-block; background: #106EFB; color: white; padding: 4px 10px; border-radius: 4px; text-decoration: none; font-size: 11px; font-weight: bold; margin-top: 4px;">
               Reservar 24/7 por WhatsApp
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
      setSearchResult(`¡Llegamos a ${matched.name}! Servicio disponible 24 horas, 7 días.`);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([matched.lat, matched.lng], 13);
      }
    } else {
      setSearchResult(`¡Sí! Cobertura 100% confirmada en "${searchQuery}" y en toda Gran Canaria 24/7.`);
    }
  };

  const handleUseLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          const { latitude, longitude } = position.coords;
          setSearchResult(`Ubicación detectada (Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}). ¡Llegamos a tu dirección 24/7!`);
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
                .bindPopup('<b>Tu Ubicación</b><br>🟢 Cobertura Lava2GC 24/7 Activa')
                .openPopup();
            }
          }
        },
        () => {
          setIsLocating(false);
          setSearchResult("No se pudo obtener la ubicación exacta, pero recuerda que cubrimos toda la isla de Gran Canaria 24/7.");
        }
      );
    } else {
      setIsLocating(false);
      setSearchResult("Servicio 24/7 activo en toda la isla de Gran Canaria.");
    }
  };

  const currentWaUrl = `https://wa.me/34656474532?text=Hola%20Lava2GC,%20quisiera%20reservar%20un%20lavado%20a%20domicilio%20en%20${encodeURIComponent(selectedZone.name)}`;

  return (
    <section id="mapa" data-section="mapa" className="py-20 bg-background text-foreground relative">
      <div className="w-content-width mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="px-3 py-1 text-sm card rounded flex items-center gap-2 border border-emerald-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-emerald-400">{t.mapAvailableBadge}</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            {t.mapTitle}
          </h2>

          <p className="text-lg md:text-xl text-balance max-w-3xl opacity-80">
            {t.mapSub}
          </p>
        </div>

        {/* Search Bar & Location controls */}
        <div className="card rounded p-4 md:p-6 flex flex-col md:flex-row gap-3 items-center justify-between shadow-lg">
          <form onSubmit={handleSearch} className="flex-1 flex flex-col md:flex-row gap-2 w-full">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.mapSearchPlaceholder}
                className="w-full pl-10 pr-4 py-3 bg-background border border-accent/40 rounded focus:outline-none focus:border-primary-cta text-foreground placeholder:text-accent/70 text-sm md:text-base"
              />
            </div>
            <button
              type="submit"
              className="primary-button px-6 py-3 rounded text-white font-medium flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <Search className="w-4 h-4" />
              <span>{t.mapSearchBtn}</span>
            </button>
          </form>

          <button
            onClick={handleUseLocation}
            disabled={isLocating}
            className="secondary-button px-5 py-3 rounded font-medium flex items-center gap-2 cursor-pointer w-full md:w-auto justify-center hover:opacity-90 transition-opacity"
          >
            <Navigation className={`w-4 h-4 text-primary-cta ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? "Localizando..." : t.mapLocationBtn}</span>
          </button>
        </div>

        {/* Search status result banner */}
        {searchResult && (
          <div className="p-4 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 animate-in fade-in duration-300">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
            <p className="text-sm md:text-base font-medium">{searchResult}</p>
          </div>
        )}

        {/* Interactive Map Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Map Container */}
          <div className="lg:col-span-2 card rounded overflow-hidden relative min-h-[400px] md:min-h-[500px] border border-accent/20 shadow-xl">
            <div ref={mapContainerRef} className="w-full h-full min-h-[400px] md:min-h-[500px] z-0" />
          </div>

          {/* Right Column: Zone info & direct WhatsApp Booking */}
          <div className="card rounded p-6 flex flex-col justify-between gap-6 border border-primary-cta/30 relative bg-card">
            <div>
              <div className="flex items-center gap-2 text-primary-cta text-sm font-semibold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Zona Seleccionada</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2 text-foreground">
                {selectedZone.name}
              </h3>
              
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Servicio Móvil 24/7 Disponible</span>
              </div>

              <p className="text-base text-accent leading-relaxed mb-6">
                {selectedZone.desc}
              </p>

              <div className="space-y-3 border-t border-accent/20 pt-4 text-sm text-foreground/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Desplazamiento a domicilio desde 5 € según la zona</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Llegada estimada en 30-60 minutos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary-cta shrink-0" />
                  <span>Agua y electricidad propias (100% Autónomo)</span>
                </div>
              </div>
            </div>

            {/* Municipalities Quick Pill Selector */}
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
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
                    className={`px-2.5 py-1 text-xs rounded transition-all cursor-pointer ${
                      selectedZone.name === zone.name
                        ? 'bg-primary-cta text-white font-semibold shadow'
                        : 'bg-background hover:bg-accent/20 text-foreground/80 border border-accent/30'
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
              className="primary-button w-full py-3.5 px-4 rounded text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-transform"
            >
              <MessageCircle className="w-5 h-5 fill-white text-primary-cta" />
              <span>{t.mapReserveZone}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
