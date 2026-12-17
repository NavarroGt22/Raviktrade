import { CookieSettings } from "./consent-banner";
import { Support } from "./support";
import { BrandMark } from "./brand-mark";

const groups = [
  {
    title: "Documentos",
    links: [
      { href: "/riscos", label: "Aviso de risco" },
      { href: "/termos", label: "Termos de uso" },
      { href: "/aviso-legal", label: "Aviso legal" },
    ],
  },
  {
    title: "Privacidade",
    links: [
      { href: "/privacidade", label: "Política de privacidade" },
      { href: "/cookies", label: "Política de cookies" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="contato" className="border-t border-white/10 pb-12 pt-14">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_1.25fr]">
        <div>
          <a href="/" className="inline-flex items-center gap-2.5 text-ice" aria-label="RAVIK, início">
            <BrandMark compact />
            <span className="font-display text-sm tracking-[0.18em]">RAVIK</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver">
            RAVIK TRADE. Página sobre a interface e os riscos das opções binárias. Não é oferta e não declara autorização.
          </p>
          <Support />
        </div>
        <div className="grid grid-cols-[0.85fr_1.15fr] gap-3 sm:grid-cols-2 sm:gap-6">
          {groups.map(group => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                {group.title}
              </h2>
              <ul className="mt-2 text-[13px] sm:text-sm">
                {group.links.map(item => (
                  <li key={item.href}>
                    <a href={item.href} className="link inline-flex min-h-11 items-center">
                      {item.label}
                    </a>
                  </li>
                ))}
                {group.title === "Privacidade" && <li><CookieSettings /></li>}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap mt-10 border-t border-white/10 pt-6">
        <p className="max-w-3xl text-xs leading-relaxed text-mute">
          © 2026 RAVIK. Material de apresentação. Condições comerciais, licenças e políticas definitivas devem ser verificadas antes de publicação ou oferta.
        </p>
      </div>
    </footer>
  );
}
