"use client";

import { motion } from "framer-motion";
import HeroImageCycler from "./HeroImageCycler";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      <HeroImageCycler />

      {/* Content */}
      <div className="relative z-10 w-full px-6 pb-12 pt-32 md:px-10 md:pb-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-6 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.4em] text-rose">
              COCINA DE FUSION / BUENOS AIRES
            </p>

            {/* Giant outline + filled text mix */}
            <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3.5rem,10vw,10rem)] font-black leading-[0.85] tracking-tight">
              <span className="text-outline">Run</span>
              <span className="text-cream">fla</span>
            </h1>

            <div className="mt-8 flex flex-col gap-5 md:mt-12 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[36ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream/50">
                Ocho cocinas del mundo convergen en cada plato.
                Una experiencia que no se repite.
              </p>
              <a
                href="#reservar"
                className="inline-flex w-fit items-center justify-center rounded-full bg-rose px-10 py-5 font-[family-name:var(--font-heading)] text-sm font-bold text-white transition-all duration-300 hover:bg-rose-dim active:scale-[0.97] active:-translate-y-[1px]"
              >
                Reservar mesa
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
