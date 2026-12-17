import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Aviso de risco",
  description:
    "Conheça o risco de perda integral do capital em opções binárias e os cuidados antes de contratar.",
  path: "/riscos",
});

export default function RiscosPage() {
  return (
    <Legal
      path="/riscos"
      title="Aviso de risco"
      lede="Opções binárias envolvem alto risco. Você pode perder todo o valor comprometido em uma única operação. Confira as condições do contrato e a autorização do intermediário antes de decidir."
    />
  );
}
