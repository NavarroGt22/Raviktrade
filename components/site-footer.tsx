import { CookieSettings } from "./consent-banner";
import { Support } from "./support";
import { BrandMark } from "./brand-mark";

const docs = [
  { href: "/riscos", label: "Aviso de risco" },
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/cookies", label: "Cookies" },
  { href: "/aviso-legal", label: "Aviso legal" },
];

export function SiteFooter() {
  return (
    <footer id="contato" className="border-t border-white/10 pb-12 pt-14">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.9fr]">
        <div>
          <a href="/" className="inline-flex items-center gap-2.5 text-ice" aria-label="RAVIK, início">
            <BrandMark compact />
            <span className="font-display text-sm tracking-[0.18em]">RAVIK</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver">
            RAVIK TRADE. Página sobre a interface e os riscos das opções binárias. Não é oferta e não declara autorização.
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-gold">DOCUMENTOS</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {docs.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="link text-ice">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest text-gold">PRIVACIDADE</p>
          <CookieSettings />
          <Support />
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
