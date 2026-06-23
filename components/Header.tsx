"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FennecMark } from "@/components/FennecMark";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/anatomie", label: "Anatomie" },
  { href: "/comportement", label: "Comportement" },
  { href: "/regions", label: "Régions" },
  { href: "/conservation", label: "Conservation" },
  { href: "/culture", label: "Culture" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-sand-200/70 bg-cream/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Fennec d'Algérie — accueil"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-night-900 text-sand-300 shadow-sm transition-transform duration-300 group-hover:-rotate-6">
              <FennecMark className="h-6 w-6" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight text-sand-900">
                Fennec
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-sand-500">
                Algérie
              </span>
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-terracotta-600"
                      : "text-sand-700 hover:text-sand-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-terracotta-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/regions"
              className="hidden rounded-full bg-night-900 px-5 py-2 text-sm font-medium text-cream transition hover:bg-night-800 lg:inline-flex"
            >
              Explorer le Sahara
            </Link>

            {/* Bouton menu mobile */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-sand-300 bg-cream/60 text-sand-800 lg:hidden"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu plein écran mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-900 to-sand-900" />
            <div className="grain absolute inset-0 opacity-10" />
            <nav className="relative flex h-full flex-col justify-center px-8">
              {NAV.map((item, i) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className={`block py-2 font-display text-4xl tracking-tight transition-colors ${
                        active ? "text-gold" : "text-cream/80 hover:text-cream"
                      }`}
                    >
                      <span className="mr-3 text-xs align-middle text-sand-500/70">
                        0{i + 1}
                      </span>
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 text-sm text-cream/40"
              >
                Le renard du désert algérien
              </motion.p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
