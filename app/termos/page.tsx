import { Support } from "@/components/support";
import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Termos de uso",
  description:
    "Termos de uso da página da RAVIK TRADE. O texto cobre esta página e não substitui o contrato da conta na aplicação.",
  path: "/termos",
});

export default function TermosPage() {
  return (
    <Legal
      path="/termos"
      title="Termos de uso"
      lede="Estes termos cobrem apenas o uso desta página. Não são um contrato de operação, conta ou pagamento."
    >
      <h2>O que esta página é</h2>
      <p>
        A RAVIK apresenta uma interface de leitura e explica a estrutura clássica das opções binárias. O texto é informativo. Ele não constitui oferta pública, solicitação de depósito, intermediação ou recomendação.
      </p>
      <h2>O que não está incluído</h2>
      <ul>
        <li>Os links de acesso e cadastro levam a app.raviktrade.com. Consulte os termos e a política de privacidade da plataforma antes de fornecer dados.</li>
        <li>Não há condições comerciais vigentes. Payout, custo e limite não foram publicados porque não foram verificados.</li>
        <li>Não há garantia de disponibilidade de mercado, de ativo ou de prazo.</li>
      </ul>
      <h2>Uso do material</h2>
      <p>
        A faixa de preços mostra dados do mercado à vista da Binance, sujeitos a atraso. Os gráficos da interface são ilustrativos. As cotações da faixa não representam preços de execução da RAVIK TRADE. A marca, o texto e a interface ilustrativa não autorizam reprodução como se fossem uma oferta de outra empresa.
      </p>
      <h2>Responsabilidade</h2>
      <p>
        Decisões tomadas fora desta página são de quem as toma. A RAVIK não responde, por este texto, por perdas em produtos de terceiros. A entidade legal responsável por uma oferta futura precisa estar nomeada em documento próprio antes dessa oferta existir.
      </p>
      <h2>Alterações</h2>
      <p>
        O texto pode mudar quando houver revisão jurídica. A versão visível é a de dezembro de 2026 e está marcada como material de apresentação.
      </p>
      <h2>Aplicação</h2>
      <p>
        Os botões Entrar e Criar conta levam para app.raviktrade.com. As condições da conta, se houver, são as daquele ambiente. Este texto não as substitui.
      </p>
      <Support />
    </Legal>
  );
}
