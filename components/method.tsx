import { ArrowUpRight, ChartCandlestick, ListChecks, UserRound } from "lucide-react";
import { REGISTER_URL } from "@/lib/auth";

const steps = [
  {icon: ChartCandlestick, title:"Teste sua leitura", text:"Escolha um par no simulador e compare sua hipótese com o fechamento real do minuto seguinte."},
  {icon: ListChecks, title:"Confira as condições", text:"Verifique o intermediário, os custos, os critérios de vencimento e o valor que você pode perder."},
  {icon: UserRound, title:"Acesse a plataforma", text:"Confira os requisitos para sua região e leia os termos antes de concluir o cadastro."},
];

export function Method() {
  return (
    <section id="operacao" className="wrap section">
      <p className="kicker">Como começar</p>
      <h2 className="headline">Do simulador ao cadastro</h2>
      <ol className="my-10 grid gap-6 md:grid-cols-3" data-stagger-group>
        {steps.map(({icon: Icon,title,text})=>(
          <li key={title} data-stagger className="border-t border-white/15 pt-6">
            <Icon className="text-gold" />
            <h3 className="my-3 text-2xl">{title}</h3>
            <p className="text-silver">{text}</p>
          </li>
        ))}
      </ol>
      <a href={REGISTER_URL} data-track="register" className="btn btn-gold gap-3">Criar conta <ArrowUpRight size={16}/></a>
    </section>
  );
}
