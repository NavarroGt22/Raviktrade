import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de cookies",
  description:
    "Quais cookies a RAVIK TRADE usa, o que fica desligado sem consentimento e como aceitar ou recusar a medição.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <Legal
      path="/cookies"
      title="Política de cookies"
      lede="A escolha fica no seu navegador. Recusar não bloqueia a leitura da página."
    >
      <h2>Necessário</h2>
      <p>
        A preferência Aceitar ou Recusar é guardada neste navegador, na chave local ravik-consent. O estado do consentimento orienta as tags do Google. Serve só para não perguntar de novo e para respeitar a escolha na visita seguinte.
      </p>
      <h2>Medição</h2>
      <p>
        Só depois do aceite, e só se o ambiente tiver identificador, a página carrega Google Analytics 4 ou Google Tag Manager. Os cookies típicos dessa medição são _ga e _ga_ seguido do identificador. Eles distinguem um navegador, não uma pessoa nomeada.
      </p>
      <p>O que pode ser enviado:</p>
      <ul>
        <li>página vista e título;</li>
        <li>origem da campanha, para valores aprovados de utm_source, utm_medium, utm_campaign, utm_content ou utm_term;</li>
        <li>clique em botão identificado, como entrar, criar conta ou ler os riscos;</li>
        <li>envio de formulário, apenas com o identificador do formulário, nunca com os campos.</li>
      </ul>
      <p>Não são enviados nome, e-mail, telefone, documento, senha, saldo ou valor de operação.</p>
      <h2>Publicidade</h2>
      <p>
        Armazenamento e personalização de anúncio permanecem recusados. Esta página não usa cookie de publicidade. Uma tag colocada no Tag Manager também recebe o sinal de publicidade negado.
      </p>
      <h2>Como mudar de ideia</h2>
      <p>
        Use “Gerenciar cookies” no rodapé para alterar ou retirar seu consentimento.
      </p>
      <h2>Prazo</h2>
      <p>
        A preferência local permanece até ser apagada. Os cookies do Google, quando criados, seguem o prazo definido por essa ferramenta, em geral até 24 meses para _ga. Sem aceite, eles não são criados por esta página.
      </p>
    </Legal>
  );
}
