"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { RiskNotice } from "./risk-notice";

import { LOGIN_URL, REGISTER_URL } from "@/lib/auth";

const links = [
  { href: "/#plataforma", label: "Simulador" },
  { href: "/#mercados", label: "Mercados" },
  { href: "/#operacao", label: "Como começar" },
  { href: "/#riscos", label: "Riscos" },
  { href: "/#perguntas", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("ravik-scroll-lock", { detail: open }));
    return () => {
      window.dispatchEvent(new CustomEvent("ravik-scroll-lock", { detail: false }));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <div className="border-b border-gold/25 bg-graphite/95">
        <div className="px-4 py-2 text-center text-[12.5px] leading-5 text-silver sm:text-[13px]">
          Opções binárias envolvem risco de perda total.{" "}
          <RiskNotice />
        </div>
      </div>
      <div className="px-3 pt-2 sm:px-4">
        <div className="relative mx-auto max-w-[1120px]">
          <header className="glass flex items-center justify-between gap-3 rounded-2xl py-1.5 pl-3 pr-1.5 sm:pl-4">
            <a href="/" className="flex items-center gap-2.5 text-ice" aria-label="RAVIK, início">
              <img src="/favicon.png" width="38" height="38" alt="" />
              <span className="hidden font-display text-sm tracking-[0.18em] sm:inline">RAVIK</span>
            </a>
            <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="Seções">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="link text-[13px] text-silver">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-0">
              <a href={LOGIN_URL} data-track="login" className="btn btn-ghost auth-button">
                Entrar
              </a>
              <a href={REGISTER_URL} data-track="register" className="btn btn-gold auth-button">
                Criar conta
              </a>
            </div>
            <button
              type="button"
              className="nav-toggle h-11 w-11 place-items-center rounded-full text-ice"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            </button>
          </header>
          <div
            id="menu-mobile"
            inert={!open}
            aria-hidden={!open}
            data-open={open ? "true" : "false"}
            className="mobile-nav glass absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-3xl p-3"
          >
            <nav className="flex flex-col" aria-label="Seções">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-3 text-ice"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href={LOGIN_URL} data-track="login" className="btn btn-ghost mt-2 w-full" onClick={() => setOpen(false)}>
                Entrar
              </a>
              <a href={REGISTER_URL} data-track="register" className="btn btn-gold mt-2 w-full" onClick={() => setOpen(false)}>
                Criar conta
              </a>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}


