import { Currency, ChartNoAxesCombined, Pickaxe, Bitcoin } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Tilt } from "./tilt";

const markets = [
  {
    title: "Câmbio",
    text: "O preço de uma moeda em relação a outra pode mudar com decisões de juros.",
    Icon: Currency,
  },
  {
    title: "Índices",
    text: "Um índice reúne vários ativos e mostra como o conjunto se comporta.",
    Icon: ChartNoAxesCombined,
  },
  {
    title: "Commodities",
    text: "Estoques, produção e demanda influenciam o preço do ouro e do petróleo.",
    Icon: Pickaxe,
  },
  {
    title: "Criptoativos",
    text: "Bitcoin e Ethereum são negociados todos os dias, inclusive nos fins de semana.",
    Icon: Bitcoin,
  },
];

export function Markets() {
  return (
    <section id="mercados" className="section">
      <div className="wrap">
        <SectionHeading eyebrow="Mercados" title="O que move cada mercado?">
          Conheça quatro tipos de referência para contratos. A disponibilidade de cada ativo depende da plataforma e da sua região.
        </SectionHeading>
        <ul className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4" data-stagger-group>
          {markets.map((market) => (
            <li key={market.title} data-stagger className="h-full">
              <Tilt className="h-full">
                <article className="panel flex h-full flex-col p-5 transition-colors hover:border-gold/40">
                  <span className="grid size-13 place-items-center rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/15 to-transparent text-lumen">
                    <market.Icon size={29} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl text-ice">{market.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{market.text}</p>
                </article>
              </Tilt>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
