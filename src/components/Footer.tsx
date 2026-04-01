"use client";

import { motion } from "framer-motion";
import { InstagramLogo, WhatsappLogo } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer>
      {/* Giant CTA */}
      <div className="mesh-gradient py-28 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[1400px] px-6 text-center md:px-10"
        >
          <h3 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.9] text-cream">
            <span className="text-outline">Cada</span> noche
            <br />
            es <em className="text-rose">unica.</em>
          </h3>
          <a
            href="#reservar"
            className="mt-10 inline-flex rounded-full bg-cream px-10 py-5 font-[family-name:var(--font-heading)] text-sm font-bold text-base transition-all duration-300 hover:bg-cream/85 active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </motion.div>
      </div>

      {/* Bottom */}
      <div className="bg-base py-8">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="Runfla" className="h-7 w-auto rounded brightness-150 opacity-50" />
            <span className="font-[family-name:var(--font-body)] text-[11px] text-cream/15">Palermo, Buenos Aires</span>
          </div>
          <div className="flex gap-3">
            <a href="#" className="text-cream/15 transition-colors hover:text-rose" aria-label="Instagram"><InstagramLogo size={16} /></a>
            <a href="#" className="text-cream/15 transition-colors hover:text-rose" aria-label="WhatsApp"><WhatsappLogo size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
