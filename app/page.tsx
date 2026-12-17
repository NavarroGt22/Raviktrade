import { MarketTicker } from "@/components/market-ticker";
import type { Metadata } from "next";
import { Close } from "@/components/close";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HomeMotion } from "@/components/home-motion";
import { Institution } from "@/components/institution";
import { Markets } from "@/components/markets";
import { Method } from "@/components/method";
import { Platform } from "@/components/platform";
import { Risks } from "@/components/risks";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "RAVIK TRADE | Plataforma de Negociação Digital",
  ogTitle: "RAVIK TRADE | Tecnologia e Precisão",
  description:
    "Conheça a RAVIK TRADE, sua tecnologia, características das operações digitais e informações sobre riscos.",
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return (
    <HomeMotion>
      <Hero />
      <MarketTicker />
      <Platform />
      <Markets />
      <Institution />
      <Method />
      <Risks />
      <Faq />
      <Close />
    </HomeMotion>
  );
}

