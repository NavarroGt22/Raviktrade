import { PriceChart } from "./price-chart";
import { REGISTER_URL } from "@/lib/auth";

export function Platform() {
  return (
    <section className="section wrap" id="plataforma">
      <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="kicker">Simulador RAVIK</p>
          <h2 className="headline">Acima ou abaixo?</h2>
          <p className="mt-5 leading-relaxed text-silver">Veja um trecho do mercado e escolha onde o preço vai fechar um minuto depois. Revele o resultado e compare sua leitura com o que aconteceu.</p>
          <p className="mt-4 text-sm text-silver">Exercício com dados históricos, sem depósito ou envio de ordens. Em uma operação real, você pode perder todo o valor aplicado.</p>
          <a href={REGISTER_URL} data-track="register" className="btn btn-gold mt-7">Criar conta</a>
        </div>
        <PriceChart replay />
      </div>
    </section>
  );
}
