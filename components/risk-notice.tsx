"use client";
import {useEffect,useRef} from "react";
import {X,ArrowUpRight} from "lucide-react";

export function RiskNotice(){
 const dialog=useRef<HTMLDialogElement>(null);
 const surface=useRef<HTMLDivElement>(null);
 const timer=useRef(0);
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 function open(){
  if(!dialog.current||!surface.current||dialog.current.open)return;
  dialog.current.showModal();
  void surface.current.offsetWidth;
  surface.current.classList.add("is-open");
 }
 function close(){
  const card=surface.current;
  if(!card?.classList.contains("is-open"))return;
  card.classList.replace("is-open","is-closing");
  const delay=matchMedia("(prefers-reduced-motion: reduce)").matches?0:parseFloat(getComputedStyle(card).getPropertyValue("--modal-close-dur"))||150;
  timer.current=window.setTimeout(()=>{dialog.current?.close();card.classList.remove("is-closing");},delay);
 }
 return <>
  <button type="button" className="link whitespace-nowrap text-ice" onClick={open}>Ler o aviso</button>
  <dialog ref={dialog} className="risk-dialog" aria-labelledby="risk-dialog-title" onClick={e=>{if(e.target===e.currentTarget)close();}} onCancel={e=>{e.preventDefault();close();}}>
   <div ref={surface} className="t-modal glass relative rounded-2xl p-7 sm:p-9">
    <button type="button" className="absolute right-2 top-2 grid size-11 place-items-center rounded-full" aria-label="Fechar aviso" onClick={close}><X size={20}/></button>
    <h2 id="risk-dialog-title" className="pr-9 text-3xl text-ice">Aviso de risco</h2>
    <p className="mt-4 text-silver">Você pode perder o valor inteiro em uma única operação. Esta página não é oferta. Confirme a regra do seu país antes de qualquer contratação.</p>
    <a href="/riscos" className="btn btn-ghost mt-5">Ler detalhes dos riscos <ArrowUpRight size={16}/></a>
   </div>
  </dialog>
 </>;
}
