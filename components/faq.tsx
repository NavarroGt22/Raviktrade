"use client";

import { useState } from "react";

const items = [
  { q: "Posso testar sem criar uma conta?", a: "Sim. No simulador desta página, escolha um par e indique se o preço fechará acima ou abaixo. A comparação usa um trecho histórico e não movimenta dinheiro." },
  { q: "De onde vêm as cotações?", a: "O gráfico de abertura e a faixa consultam o mercado à vista da Binance a cada 15 segundos. Os preços podem sofrer atrasos e diferir dos valores usados em um contrato." },
  { q: "Por que as porcentagens são diferentes?", a: "O gráfico compara o ponto selecionado com o início do trecho. A faixa mostra a variação das últimas 24 horas." },
  { q: "Como entrar pelo celular?", a: "Toque em Entrar no topo da página para acessar a área de login da RAVIK TRADE." },
  {
    q: "O que é uma opção binária?",
    a: "Na estrutura clássica, é um contrato com dois desfechos. Um valor é definido antes da entrada. No vencimento, a condição combinada se confirma ou não. Não há resultado parcial nessa estrutura.",
  },
  {
    q: "Dá para perder o valor inteiro?",
    a: "Sim. Se a condição não se confirma, o valor comprometido pode ser perdido por completo, em uma única operação.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="perguntas" className="section">
      <div className="wrap">
        <div className="max-w-2xl" data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">Perguntas</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-ice">Perguntas frequentes</h2>
        </div>
        <div className="mt-10 max-w-3xl">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={item.q} className="t-acc" data-open={isOpen ? "true" : "false"}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="t-acc-head"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {item.q}
                    <span className="t-acc-chevron">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M4 6.5L8 10.5L12 6.5" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={panelId} className="t-acc-panel" role="region" aria-labelledby={buttonId} inert={!isOpen}>
                  <div className="t-acc-panel-inner">
                    <p className="max-w-[68ch]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
