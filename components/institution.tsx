import { Tilt } from "./tilt";

export function Institution() {
  return (
    <section id="instituicao" className="wrap grid items-stretch gap-4 md:grid-cols-2">
      <Tilt>
        <div className="panel flex h-full min-h-72 items-center justify-center bg-[radial-gradient(ellipse,#50350e55,transparent_70%)]">
          <img src="/marca-ravik.webp" width="224" height="240" loading="lazy" className="my-10 object-contain" alt="RAVIK TRADE"/>
        </div>
      </Tilt>
      <div className="grid gap-4">
        <article className="panel p-7">
          <p className="kicker">Sobre a RAVIK TRADE</p>
          <h2 className="my-4 text-3xl">O que define uma opção binária?</h2>
          <p className="text-silver">Na forma mais simples, o contrato pergunta se o preço de um ativo estará acima ou abaixo de um nível em um horário específico.</p>
        </article>
        <article className="panel panel-carbon p-7">
          <h3 className="mb-3 text-2xl">Por que o horário importa?</h3>
          <p className="text-silver">O preço pode cruzar a referência várias vezes. Em contratos que consideram o fechamento, é o valor no vencimento que determina o resultado.</p>
        </article>
      </div>
    </section>
  );
}
