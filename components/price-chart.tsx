"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, RotateCcw } from "lucide-react";

const pairs = ["BTC", "ETH", "SOL", "BNB"];
const price = new Intl.NumberFormat("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:4});
const time = new Intl.DateTimeFormat("pt-BR", {hour:"2-digit",minute:"2-digit"});
type Point = {at:number; value:number};

export function PriceChart({replay = false}:{replay?:boolean}) {
  const [pair,setPair] = useState("BTC");
  const [points,setPoints] = useState<Point[]>([]);
  const [failed,setFailed] = useState(false);
  const [cursor,setCursor] = useState<number>();
  const [round,setRound] = useState(0);
  const [choice,setChoice] = useState<number>();

  useEffect(() => {
    let active = true;
    let timer: number;
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch(
          "https://data-api.binance.vision/api/v3/klines?symbol="+pair+"USDT&interval=1m&limit=181",
          {credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",
           signal:AbortSignal.any([controller.signal,AbortSignal.timeout(8000)])}
        );
        if (!response.ok) throw new Error();
        const rows: number[][] = await response.json();
        const data = rows.map(row => ({at:Number(row[6]),value:Number(row[4])}));
        const now = Date.now();
        if (data.length < 122 || Math.abs(data.at(-1)!.at-now)>90000 ||
          data.some((p,i)=>!Number.isFinite(p.value)||p.value<=0||!Number.isFinite(p.at)||(i>0 && p.at-data[i-1].at!==60000))) throw new Error();
        if (!active) return;
        if (replay) data.pop();
        else data[data.length-1].at = now;
        setPoints(data);
        setFailed(false);
        if (replay) return;
      } catch {
        if (!active) return;
        setPoints([]);
        setFailed(true);
      }
      timer = window.setTimeout(refresh,15000);
    }
    void refresh();
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
    };
  },[pair,replay]);

  const end = replay ? 60 + round % Math.max(1,points.length-60) : points.length;
  const visible = points.slice(end-60,end+(choice === undefined ? 0 : 1));
  const last = visible.length-1;
  const index = Math.min(cursor ?? last,last);
  const current = visible[index];
  const prices = visible.map(p=>p.value);
  const low = Math.min(...prices);
  const range = Math.max(...prices)-low || 1;
  const x = (i:number) => 10+980*i/last;
  const y = (value:number) => 176-150*(value-low)/range;
  const line = prices.map((p,i)=>(i?"L":"M")+x(i)+" "+y(p)).join(" ");
  const gradient = replay ? "history-fill":"live-fill";
  const delta = current ? 100*(current.value/prices[0]-1) : 0;
  const direction = Math.sign(prices[last]-prices[last-1]);

  return (
    <div className={replay ? "quotes panel":"quotes"}>
      <div className="quote-head">
        <div>
          <p className="font-mono text-xs text-silver">{pair}/USDT · {replay?"Histórico":"Última hora"} · Binance</p>
          <div className="mt-1 flex items-baseline gap-3">
            <strong className="font-display text-2xl">{current ? price.format(current.value) : "—"}</strong>
            {current && <span className={delta<0?"text-rose-400":"text-emerald-400"}>{delta>0?"+":""}{delta.toFixed(2)}%</span>}
          </div>
        </div>
        <div className="pairs" role="group" aria-label="Escolher criptoativo">
          {pairs.map(symbol=><button key={symbol} aria-pressed={symbol===pair} onClick={()=>{
            if(symbol===pair)return;
            setPair(symbol);
            setPoints([]);
            setFailed(false);
            setChoice(undefined);
            setCursor(undefined);
          }}>{symbol}</button>)}
        </div>
      </div>
      {current ? <>
        <svg className="trend" viewBox="0 0 1000 200" preserveAspectRatio="none" role="img"
          aria-label={pair+" em USDT, de "+price.format(prices[0])+" até "+price.format(prices[last])}
          onPointerMove={e=>{
            const rect=e.currentTarget.getBoundingClientRect();
            setCursor(Math.max(0,Math.min(last,Math.round(((e.clientX-rect.left)/rect.width*1000-10)*last/980))));
          }} onPointerLeave={()=>setCursor(undefined)}>
          <defs><linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#ffc247" stopOpacity=".35"/><stop offset="1" stopColor="#ffc247" stopOpacity="0"/>
          </linearGradient></defs>
          <path d={line+" L990 200 H10 Z"} fill={"url(#"+gradient+")"}/>
          <path d={line} stroke="#ffca60" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeWidth="2.5" fill="none"/>
          <path d={"M"+x(index)+" 0V200"} stroke="#ffffff66" strokeDasharray="4 4"/>
          <path d={"M"+x(index)+" "+y(current.value)+"h.01"} stroke="#ffe6a3" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinecap="round"/>
        </svg>
        <div className="flex justify-between font-mono text-xs text-silver">
          <span>{time.format(visible[0].at)}</span><span className="text-lumen">{cursor!==undefined && time.format(current.at)}</span><span>{time.format(visible[last].at)}</span>
        </div>
      </> : <div className="trend grid place-items-center text-sm text-silver">{failed?"Cotação indisponível. Tentando novamente…":"Carregando preços…"}</div>}
      {replay && current && <div aria-live="polite" className="mt-6">
        {choice===undefined ? <div className="grid grid-cols-2 gap-3">
          <button className="btn btn-ghost gap-2" onClick={()=>setChoice(1)}><TrendingUp className="text-emerald-400"/>Acima</button>
          <button className="btn btn-ghost gap-2" onClick={()=>setChoice(-1)}><TrendingDown className="text-rose-400"/>Abaixo</button>
        </div> : <>
          <p className="text-sm">Sua escolha foi {choice>0?"acima":"abaixo"}. O preço {direction===0?"ficou igual":direction>0?"subiu":"caiu"} de {price.format(prices[last-1])} para {price.format(prices[last])} USDT.</p>
          <button className="btn btn-ghost mt-3 gap-2" onClick={()=>{setRound(round+17);setChoice(undefined);}}><RotateCcw size={16}/>Outro trecho</button>
        </>}
      </div>}
    </div>
  );
}
