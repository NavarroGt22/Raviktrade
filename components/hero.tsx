import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { REGISTER_URL } from "@/lib/auth";
import { PriceChart } from "./price-chart";

export function Hero() {
  return (
    <section className="opening" data-hero>
      <div className="wrap relative text-center">
        <h1 data-hero-line>O mercado se move.<br/><span>Acompanhe de perto.</span></h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-silver sm:text-lg" data-hero-line>
          Compare preços de criptoativos e explore como funciona uma opção binária com dados reais de mercado.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3" data-hero-line>
          <a className="btn btn-gold gap-3" data-track="register" href={REGISTER_URL}>Criar conta <ArrowUpRight size={18}/></a>
          <a className="btn btn-ghost gap-3" href="#plataforma">Testar simulador <ArrowDownRight size={18}/></a>
        </div>
        <PriceChart />
      </div>
    </section>
  );
}
