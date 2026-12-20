import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { cls } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n";
import type { Language } from "@/lib/i18n";

interface NavbarDropdownProps {
  logo?: string;
  logoImageSrc?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose?: () => void) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onClose?.();
};

const NavbarDropdown = ({ logo, logoImageSrc, navItems, ctaButton }: NavbarDropdownProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <nav data-section="navbar" ref={navRef} className="fixed z-1000 top-4 left-1/2 -translate-x-1/2 w-content-width">
      <div className="flex items-center justify-between p-2 xl:p-3 2xl:p-4 rounded backdrop-blur-md bg-card/80 border border-white/10 shadow-2xl">
        
        {/* Brand Logo & 24/7 Status Badge */}
        <div className="flex items-center gap-3">
          <a 
            href="/" 
            onClick={(e) => {
              if (window.location.pathname === '/' && !window.location.hash) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="pl-2 flex items-center gap-2 group cursor-pointer"
          >
            {logoImageSrc ? (
              <img src={logoImageSrc} alt={logo || "Lava2GC"} className="h-9 w-auto max-h-9 object-contain rounded-md group-hover:scale-105 transition-transform duration-300" />
            ) : (
              <>
                <div className="size-8 rounded-lg bg-gradient-to-br from-primary-cta to-blue-600 flex items-center justify-center shadow-lg shadow-primary-cta/30 group-hover:scale-105 transition-transform duration-300">
                  <Sparkles className="size-4 text-white animate-pulse" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-foreground uppercase italic font-sans">
                  LAVA<span className="text-primary-cta">2GC</span>
                </span>
              </>
            )}
          </a>

          {/* Green dot Reserva por WhatsApp badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-[11px] font-bold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Reserva por WhatsApp</span>
          </div>
        </div>

        {/* Actions (Language Switcher, CTA, Hamburger) */}
        <div className="flex items-center gap-2 xl:gap-3">
          
          {/* Language Selector ES | EN | DE */}
          <div className="flex items-center gap-1 bg-background/60 p-1 rounded border border-accent/20 text-xs font-bold">
            {(['es', 'en', 'de'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2 py-0.5 rounded uppercase transition-colors cursor-pointer ${
                  language === lang
                    ? 'bg-primary-cta text-white shadow'
                    : 'text-accent hover:text-foreground'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="text-xs sm:text-base [&_button]:text-xs [&_button]:px-2.5 [&_button]:py-1 sm:[&_button]:text-sm sm:[&_button]:px-4 sm:[&_button]:py-2 [&_a]:text-xs [&_a]:px-2.5 [&_a]:py-1.5 sm:[&_a]:text-sm sm:[&_a]:px-4 sm:[&_a]:py-2">
            <Button text={ctaButton.text} href={ctaButton.href} variant="primary" animate={false} />
          </div>

          <div
            className="relative flex items-center justify-center size-9 rounded cursor-pointer primary-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className={cls(
                "absolute w-3 h-px bg-primary-cta-text transition-all duration-300",
                menuOpen ? "rotate-45" : "-translate-y-1"
              )}
            />
            <span
              className={cls(
                "absolute w-3 h-px bg-primary-cta-text transition-all duration-300",
                menuOpen ? "-rotate-45" : "translate-y-1"
              )}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="absolute top-full right-2 xl:right-3 2xl:right-4 -mt-1 px-4 py-1 w-3/4 md:w-3/10 2xl:w-25/100 rounded primary-button shadow-2xl"
          >
            {navItems.map((item, index) => (
              <div key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, () => setMenuOpen(false))}
                  className="group flex items-center justify-between py-3 w-full"
                >
                  <span className="text-base text-primary-cta-text group-hover:ml-2 transition-[margin] duration-300">
                    {item.name}
                  </span>
                  <ArrowUpRight
                    className="h-(--text-base) w-auto text-primary-cta-text group-hover:rotate-45 group-hover:mr-2 transition-all duration-300"
                    strokeWidth={1.75}
                  />
                </a>
                {index < navItems.length - 1 && (
                  <div className="h-px bg-primary-cta-text/20" />
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavbarDropdown;
