import React from "react";
import { useButtonClick } from "@/hooks/useButtonClick";

type FooterColumn = {
  title: string;
  items: { label: string; href?: string; onClick?: () => void }[];
};

type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

const FooterLinkItem = ({ label, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      className="text-left text-[length:var(--text-body)] text-muted-foreground hover:text-foreground transition-colors cursor-pointer [overflow-wrap:anywhere]"
    >
      {label}
    </button>
  );
};

const FooterBottomLink = ({ label, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      className="text-[length:var(--text-small)] font-mono text-muted-foreground/70 hover:text-foreground transition-colors cursor-pointer"
    >
      {label}
    </button>
  );
};

const FooterSimple = ({
  brand,
  columns,
  copyright,
  links,
}: {
  brand: string;
  columns: FooterColumn[];
  copyright: string;
  links: FooterLink[];
}) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="w-full bg-card border-t border-border/60 py-[clamp(3rem,6vw,4.5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <div className="grid gap-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-12">
          
          {/* Brand Info */}
          <div className="flex flex-col items-start gap-3 lg:col-span-4">
            <h2 className="text-[length:var(--text-h2)] font-heading font-medium tracking-tight text-foreground">
              {brand}
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-[var(--label-tracking)]">
              Gran Canaria • Mobile Detailing 24/7
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[var(--gap)] gap-y-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-8">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col items-start gap-3">
                <h3 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <FooterLinkItem label={item.label} href={item.href} onClick={item.onClick} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border/40">
          <span className="font-mono text-xs text-muted-foreground/70">{copyright}</span>
          <div className="flex items-center gap-4">
            {links.map((link) => (
              <FooterBottomLink key={link.label} label={link.label} href={link.href} onClick={link.onClick} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSimple;
