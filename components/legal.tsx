import { JsonLd } from "./json-ld";
import { breadcrumbGraph } from "@/lib/seo";

export function Legal({
  title,
  lede,
  path,
  children,
}: {
  title: string;
  lede: string;
  path: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="wrap max-w-3xl pb-24 pt-8">
      <JsonLd
        data={breadcrumbGraph([
          { name: "Início", path: "/" },
          { name: title, path },
        ])}
      />
      <nav aria-label="Trilha" className="text-sm text-mute">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a className="link" href="/">
              Início
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-gold">DOCUMENTO</p>
      <h1 className="mt-3 text-4xl leading-tight text-ice sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-silver">{lede}</p>
      {children && <div className="legal-prose mt-8">{children}</div>}
      <p className="mt-10 text-sm text-mute">Texto de apresentação, dezembro de 2026. Não substitui documento jurídico revisado.</p>
    </article>
  );
}
