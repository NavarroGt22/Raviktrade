import { AlertTriangle } from "lucide-react";
import { SectionHeading } from "./section-heading";

const canHappen = [
  "Perda total do valor comprometido em uma única operação.",
  "Prazos curtos aumentam o peso do ruído de preço.",
  "Em muitos modelos, o operador é a contraparte do cliente. Esse conflito precisa estar no documento da empresa.",
  "A autorização do intermediário deve ser verificada na jurisdição aplicável.",
];


export function Risks() {
  return (
    <section id="riscos" className="section">
      <div className="wrap">
        <SectionHeading eyebrow="Riscos" title="Riscos das opções binárias">
          Opções binárias podem consumir o valor inteiro de uma entrada. A regra do seu país pode impedir até a oferta do produto.
        </SectionHeading>
        <div className="mt-10" data-stagger-group>
          <article data-stagger className="panel p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-xl text-ice">O que pode acontecer</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {canHappen.map((item) => (
                <li key={item} className="border-t border-white/10 pt-3 text-sm leading-relaxed text-silver">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <p className="mt-8" data-reveal>
          <a href="/riscos" data-track="risks" className="btn btn-ghost">
            Ler o aviso de risco
          </a>
        </p>
      </div>
    </section>
  );
}
