"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Marquee from "./Marquee";

const dishes = [
  { image: "/images/dish-1.jpg", name: "Croqueta criolla", origin: "Argentina / Francia", color: "#C8873A" },
  { image: "/images/dish-6.jpg", name: "Vitello tonnato reimaginado", origin: "Italia / Argentina", color: "#8BA562" },
  { image: "/images/dish-2.jpg", name: "Torta de chocolate Runfla", origin: "Francia / Argentina", color: "#3D2319" },
  { image: "/images/dish-5.jpg", name: "Profiteroles pistacho", origin: "Francia / Turquia", color: "#8BA562" },
  { image: "/images/dish-3.jpg", name: "Churros trufados", origin: "Espana / Asia", color: "#D94F9A" },
  { image: "/images/dish-4.jpg", name: "Tartare nikkei", origin: "Japon / Peru", color: "#C8873A" },
];

function DishSlide({ dish, index }: { dish: typeof dishes[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      className="relative flex min-h-[90vh] items-end overflow-hidden rounded-[2rem] md:rounded-[3rem]"
    >
      {/* Color wash behind image */}
      <div className="absolute inset-0" style={{ backgroundColor: dish.color, opacity: 0.15 }} />

      <motion.img
        style={{ scale: imgScale }}
        src={dish.image}
        alt={dish.name}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-base via-base/20 to-transparent" />

      <div className="relative z-10 w-full p-8 md:p-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.3em]" style={{ color: dish.color }}>
              {dish.origin.toUpperCase()}
            </p>
            <h3 className="font-[family-name:var(--font-serif)] text-3xl font-medium text-cream md:text-5xl">
              {dish.name}
            </h3>
          </div>
          <span className="font-[family-name:var(--font-heading)] text-[10px] tracking-[0.3em] text-cream/20">
            {String(index + 1).padStart(2, "0")} / {String(dishes.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Dishes() {
  return (
    <section id="platos">
      <Marquee />

      <div className="mx-auto max-w-[1400px] px-4 md:px-6">
        {/* Section header */}
        <div className="mb-16 px-2 md:mb-24 md:px-4">
          <p className="mb-4 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-amber">
            LA CARTA
          </p>
          <h2 className="max-w-3xl font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.05] text-cream md:text-6xl">
            Cada plato nace del
            <em className="text-cream/30"> cruce improbable entre dos tradiciones.</em>
          </h2>
        </div>

        {/* Full-bleed dish reveals */}
        <div className="space-y-6 md:space-y-8">
          {dishes.map((dish, i) => (
            <DishSlide key={dish.name} dish={dish} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center md:mt-24">
          <a
            href="#reservar"
            className="inline-flex rounded-full border border-rose/30 px-10 py-5 font-[family-name:var(--font-heading)] text-sm font-semibold text-rose transition-all duration-300 hover:bg-rose hover:text-white active:scale-[0.97]"
          >
            Reservar para probar la carta completa
          </a>
        </div>
      </div>
    </section>
  );
}
