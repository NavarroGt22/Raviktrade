import { Support } from "@/components/support";
import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Aviso legal",
  description:
    "Nome comercial RAVIK TRADE e domínio raviktrade.com. Registro, sede e autorização só entram com documento verificável.",
  path: "/aviso-legal",
});

export default function AvisoLegalPage() {
  return (
    <Legal
      path="/aviso-legal"
      title="Aviso legal"
      lede="A página apresenta a marca RAVIK TRADE. Ela não identifica ainda uma entidade autorizada a oferecer opções binárias."
    >
      <h2>O que está publicado</h2>
      <ul>
        <li>Nome comercial: RAVIK TRADE.</li>
        <li>Domínio desta página: raviktrade.com.</li>
      </ul>
      <h2>Identificação empresarial</h2>
      <p>A identificação da empresa responsável e suas autorizações regulatórias aguardam verificação.</p>
      <h2>Sem recomendação</h2>
      <p>
        Nada no site indica compra, venda, direção, prazo ou valor. Exemplos como EUR/USD e o prazo de 5 minutos são peças da maquete, não uma sugestão de operação.
      </p>
      <h2>Marca e interface</h2>
      <p>
        RAVIK, o símbolo com a letra R e a sala de leitura ilustrativa identificam este material. Gráficos, órbitas e painéis são desenhos da interface, não captura de um sistema em produção.
      </p>
      <h2>Lei aplicável</h2>
      <p>
        O foro e a lei do contrato só podem ser indicados quando a entidade responsável estiver constituída e nomeada. Até lá, não inventamos jurisdição.
      </p>
      <Support />
    </Legal>
  );
}
