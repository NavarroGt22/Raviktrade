"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const assets = ["BTC", "ETH", "SOL", "XRP", "BNB", "DOGE", "SHIB", "BONK", "WIF", "FLOKI", "TRUMP", "ADA"];
const symbols = assets.map(asset => asset + "USDT");
const endpoint = "https://data-api.binance.vision/api/v3/ticker/24hr?symbols=" +
  encodeURIComponent(JSON.stringify(symbols));
const priceFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 8 });
const percentFormat = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero",
});

type Quote = { symbol: string; lastPrice: string; priceChangePercent: string; closeTime: number };

function fresh(quote: Quote) {
  return symbols.includes(quote?.symbol) && Number(quote.lastPrice) > 0 &&
    Number.isFinite(Number(quote.lastPrice)) && !!quote.priceChangePercent &&
    Number.isFinite(Number(quote.priceChangePercent)) && Math.abs(Date.now() - quote.closeTime) < 60000;
}

export function MarketTicker() {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const count = quotes?.length ?? 0;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    let request: AbortController | undefined;
    async function refresh() {
      request?.abort();
      if (document.hidden) return;
      setQuotes(old => old?.filter(fresh) ?? null);
      const controller = new AbortController();
      request = controller;
      try {
        const response = await fetch(endpoint, {
          credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        if (!response.ok) throw new Error("Ticker unavailable");
        const data: Quote[] = await response.json();
        const rows = data.filter(fresh).sort((a, b) => symbols.indexOf(a.symbol) - symbols.indexOf(b.symbol));
        if (!controller.signal.aborted) setQuotes(rows);
      } catch {
        if (!controller.signal.aborted) setQuotes(old => old?.filter(fresh) ?? []);
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      request?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el || !count || paused || hovered) return;
    let frame = 0;
    let previous = performance.now();
    let remainder = 0;
    function advance(now: number) {
      if (!el) return;
      if (drag.current === null && el.scrollWidth > el.clientWidth) {
        remainder += Math.min(now - previous, 50) * 0.042;
        if (remainder >= 1) {
          el.scrollLeft += Math.floor(remainder);
          remainder %= 1;
        }
      }
      previous = now;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused, hovered, count]);

  return (
    <aside aria-label="Cotações de criptoativos" className="flex min-h-16 items-center border-y border-white/10 bg-graphite">
      {quotes?.length ? <>
        <button type="button" className="flex min-h-14 shrink-0 items-center gap-2 border-r border-white/10 px-3 text-gold sm:px-5"
          aria-label={paused ? "Iniciar rolagem das cotações" : "Pausar rolagem das cotações"}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
          <span className="text-left font-mono text-xs text-silver">Binance · 24h<br/>
            <time className="text-gold">{new Date(quotes[0].closeTime).toLocaleTimeString("pt-BR")}</time>
          </span>
        </button>
        <div ref={rail} tabIndex={0} role="group" aria-label="Preços em USDT e variação em 24 horas. Use as setas para navegar."
          className="min-w-0 flex-1 cursor-grab touch-pan-y overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing"
          onPointerEnter={e => setHovered(e.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={e => {
            if (e.button !== 0 || !e.isPrimary) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = e.clientX;
          }}
          onPointerMove={e => {
            if (drag.current === null || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            e.currentTarget.scrollLeft += drag.current - e.clientX;
            drag.current = e.clientX;
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={e => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            setPaused(true);
            e.currentTarget.scrollLeft += e.key === "ArrowRight" ? 280 : -280;
          }}
          onScroll={e => {
            const el = e.currentTarget;
            const width = el.scrollWidth / 3;
            if (width <= el.clientWidth) return;
            if (el.scrollLeft >= 2 * width - 1) el.scrollLeft -= width;
            else if (el.scrollLeft < 1) el.scrollLeft += width;
          }}>
          <div className="flex w-max">
            {[0, 1, 2].map(copy => (
              <ul key={copy} aria-hidden={copy !== 0} className="flex">
                {quotes.map(row => {
                  const asset = row.symbol.slice(0, -4);
                  const change = Number(row.priceChangePercent);
                  return <li key={asset} className="flex h-14 items-center gap-3 px-5 text-sm whitespace-nowrap">
                    <strong className="font-display">{asset}/USDT</strong>
                    <span className="font-mono text-silver">{priceFormat.format(Number(row.lastPrice))}</span>
                    <span className={change > 0 ? "text-emerald-400" : change < 0 ? "text-rose-400" : "text-silver"}>
                      {percentFormat.format(change)}%
                    </span>
                  </li>;
                })}
              </ul>
            ))}
          </div>
        </div>
      </> : <p className="wrap text-sm text-silver" role="status">
        {quotes ? "Cotações da Binance indisponíveis. Nova tentativa em 15 segundos." : "Consultando cotações da Binance…"}
      </p>}
    </aside>
  );
}
