import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <article className="wrap pb-24 pt-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-gold">404</p>
      <h1 className="mt-3 text-4xl text-ice sm:text-5xl">Esta página não existe.</h1>
      <p className="mt-4 max-w-xl text-lg text-silver">O endereço não leva a uma seção da RAVIK.</p>
      <a href="/" className="btn btn-gold mt-8">
        Voltar ao início
      </a>
    </article>
  );
}
