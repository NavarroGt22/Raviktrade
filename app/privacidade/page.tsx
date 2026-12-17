import { Support } from "@/components/support";
import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacidade",
  description:
    "Entenda a medição opcional de visitas, os dados técnicos e como alterar seu consentimento na RAVIK TRADE.",
  path: "/privacidade",
});

export default function PrivacidadePage() {
  return (
    <Legal
      path="/privacidade"
      title="Privacidade"
      lede="A medição de audiência é opcional. Sem o seu aceite, as tags do Google não são carregadas."
    >
      <h2>O que esta página não pede</h2>
      <p>
        Não há formulário, cadastro nem campo de pagamento. Não coletamos nome, e-mail, documento, endereço ou valor de operação para enviar a um serviço de análise.
      </p>
      <h2>Medição, se você aceitar</h2>
      <p>
        Com o aceite no aviso de cookies, a página pode carregar o Google Analytics 4 e o Google Tag Manager, se os identificadores estiverem configurados no ambiente. O evento registra a página vista, a origem de campanha presente no endereço (parâmetros utm) e o tipo de botão acionado, como entrar ou criar conta. Somente valores de campanha aprovados entram nos eventos. O Google pode processar identificadores de navegador e dados técnicos da conexão. Para retirar o consentimento, use “Gerenciar cookies” no rodapé.
      </p>
      <p>
        Os sinais de publicidade ficam recusados. A página não liga personalização de anúncio. O detalhe dos cookies está na <a className="link text-ice" href="/cookies">política de cookies</a>.
      </p>
      <h2>O que pode existir fora do nosso controle</h2>
      <p>
        O provedor que hospedar o site pode registrar endereço IP, horário e endereço da página em log técnico, pelo tempo que a política desse provedor definir. O provedor ainda não está identificado aqui. Quando estiver, o nome e o prazo de guarda precisam entrar neste texto.
      </p>
      <Support />
      <h2>Cotações</h2>
      <p>Para exibir preços públicos, o navegador consulta a API da Binance. Essa conexão transmite o endereço IP ao serviço. A consulta dispensa conta e credenciais.</p>
      <h2>Menores</h2>
      <p>A página não se dirige a menores. Opções binárias não são um produto para esse público.</p>
      <h2>Base e atualização</h2>
      <p>
        A base para a medição opcional é o consentimento. Você pode recusar e continuar lendo. Se a ferramenta, o identificador ou a finalidade mudarem, este texto precisa ser atualizado antes.
      </p>
    </Legal>
  );
}
