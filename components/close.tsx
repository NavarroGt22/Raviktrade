import { LOGIN_URL, REGISTER_URL } from "@/lib/auth";

export function Close() {
  return (
    <section className="border-t border-white/10 bg-graphite">
      <div className="wrap py-20 sm:py-28">
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">RAVIK TRADE</p>
          <h2 className="mt-3 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05] text-ice">
            Acesse sua conta RAVIK.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            Entre com seu cadastro ou crie uma conta. Confira os termos da plataforma e os riscos antes de operar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={REGISTER_URL} data-track="register" className="btn btn-gold w-full sm:w-auto">
              <span className="beam" aria-hidden="true">
                <span />
              </span>
              Criar conta
            </a>
            <a href={LOGIN_URL} data-track="login" className="btn btn-ghost w-full sm:w-auto">
              Entrar
            </a>
            <a href="/riscos" data-track="risks" className="btn btn-ghost w-full sm:w-auto">
              Ler os riscos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

