"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setVisible(v > 100));

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-40 bg-base/80 backdrop-blur-2xl"
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        <img src="/images/logo.jpg" alt="Runfla" className="h-8 w-auto rounded" />
        <div className="hidden items-center gap-10 md:flex">
          {[["Carta", "#platos"], ["Historia", "#cocina"], ["Reservar", "#reservar"]].map(([l, h]) => (
            <a key={h} href={h} className="font-[family-name:var(--font-body)] text-xs tracking-widest text-cream/40 transition-colors hover:text-cream">{l}</a>
          ))}
          <a href="#reservar" className="rounded-full bg-rose px-5 py-2 font-[family-name:var(--font-heading)] text-xs font-semibold text-white transition-all hover:bg-rose-dim active:scale-[0.97]">
            Reservar
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="text-cream md:hidden" aria-label="Menu">
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden bg-base/95 md:hidden">
            <div className="flex flex-col gap-4 px-6 py-8">
              {[["Carta", "#platos"], ["Historia", "#cocina"], ["Reservar", "#reservar"]].map(([l, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="font-[family-name:var(--font-serif)] text-2xl text-cream">{l}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
