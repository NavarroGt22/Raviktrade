"use client";
import {useEffect} from "react";

export function HeroReveal(){
 useEffect(()=>{
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  if(motion.matches)return;
  const title=document.querySelector<HTMLElement>("[data-generate-title]");
  const image=document.querySelector<HTMLImageElement>("[data-generate-image]");
  if(!title||!image)return;
  let active=true;
  const runs:{cancel:()=>void}[]=[];
  const cancel=()=>{active=false;runs.forEach(run=>run.cancel());};
  async function play(){
   if(!title||!image)return;
   await Promise.all([document.fonts.ready,image.decode().catch(()=>{})]);
   if(!active||window.scrollY>80)return;
   const {generate}=await import("../app/vendor/ui-generation.js");
   if(!active||window.scrollY>80)return;
   runs.push(generate(title,{variant:"text",duration:2000,fadeBy:"word",fadeStagger:40,particles:false}));
   runs.push(generate(image,{variant:"image",duration:2100,particles:false}));
  }
  void play();
  motion.addEventListener("change",cancel);
  return ()=>{cancel();motion.removeEventListener("change",cancel);};
 },[]);
 return null;
}
