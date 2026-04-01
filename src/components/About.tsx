"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="cocina" className="relative py-32 md:py-48">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-[1fr_1.2fr] md:items-center md:gap-24">
          {/* Left - stacked images */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img src="/images/dish-9.jpg" alt="Compartir en Runfla" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 aspect-square w-[45%] overflow-hidden rounded-2xl border-4 border-base md:-right-12 md:-bottom-12">
              <img src="/images/dish-8.jpg" alt="Pan y mejillones" className="h-full w-full object-cover" />
            </div>
          </motion.div>

          {/* Right - philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-5 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-amber">
              NUESTRA FILOSOFIA
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl font-medium leading-[1.15] text-cream md:text-5xl">
              No cocinamos fusion.
              <br />
              <em className="text-cream/35">Cocinamos encuentros.</em>
            </h2>

            <p className="mt-8 max-w-[44ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-cream/50">
              Cada noche, ocho tradiciones culinarias convergen en nuestra
              cocina. Especias de Medio Oriente sobre productos patagonicos.
              Tecnica japonesa con ingredientes de la pampa. No hay reglas,
              hay criterio.
            </p>

            <div className="mt-12 flex gap-12">
              {[
                { v: "8+", l: "Cocinas" },
                { v: "2024", l: "Desde" },
                { v: "Palermo", l: "BA" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-[family-name:var(--font-serif)] text-2xl text-amber md:text-3xl">{s.v}</p>
                  <p className="mt-1 font-[family-name:var(--font-body)] text-[10px] tracking-widest text-cream/25">{s.l}</p>
                </div>
              ))}
            </div>

            <a
              href="#reservar"
              className="mt-12 inline-flex rounded-full bg-cream px-8 py-4 font-[family-name:var(--font-heading)] text-sm font-bold text-base transition-all duration-300 hover:bg-cream/85 active:scale-[0.97]"
            >
              Reservar mesa
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
