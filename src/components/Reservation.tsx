"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];
const TIMES = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"];
const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];
const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

function getDays(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function getFirst(y: number, m: number) { const d = new Date(y, m, 1).getDay(); return d === 0 ? 6 : d - 1; }

export default function Reservation() {
  const now = new Date();
  const [mo, setMo] = useState(now.getMonth());
  const [yr, setYr] = useState(now.getFullYear());
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const prev = () => { if (mo === 0) { setMo(11); setYr(yr - 1); } else setMo(mo - 1); setDay(null); };
  const next = () => { if (mo === 11) { setMo(0); setYr(yr + 1); } else setMo(mo + 1); setDay(null); };
  const isPast = (d: number) => new Date(yr, mo, d) < new Date(new Date().setHours(0,0,0,0));
  const isSun = (d: number) => new Date(yr, mo, d).getDay() === 0;

  return (
    <section id="reservar" className="relative min-h-[100dvh] flex items-center py-24 md:py-32">
      {/* Ambient background image */}
      <div className="absolute inset-0 -z-10">
        <img src="/images/dish-10.jpg" alt="" className="h-full w-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-base/85" />
      </div>

      <div className="mx-auto w-full max-w-lg px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="mb-4 font-[family-name:var(--font-body)] text-[11px] tracking-[0.3em] text-rose">RESERVAS</p>
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-medium text-cream md:text-5xl">
            Tu noche <em>empieza aca.</em>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12"
        >
          {/* Calendar */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <button onClick={prev} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-cream/30 hover:text-cream"><CaretLeft size={14} /></button>
              <span className="font-[family-name:var(--font-serif)] text-sm text-cream">{MONTHS[mo]} {yr}</span>
              <button onClick={next} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-cream/30 hover:text-cream"><CaretRight size={14} /></button>
            </div>
            <div className="mb-1 grid grid-cols-7 gap-1">
              {DAYS.map((d) => <div key={d} className="py-1.5 text-center font-[family-name:var(--font-body)] text-[10px] text-cream/15">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: getFirst(yr, mo) }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: getDays(yr, mo) }).map((_, i) => {
                const d = i + 1; const off = isPast(d) || isSun(d); const on = day === d;
                return (
                  <button key={d} disabled={off} onClick={() => setDay(d)}
                    className={`flex h-10 items-center justify-center rounded-full text-sm transition-all duration-300 ${on ? "bg-rose text-white" : off ? "cursor-not-allowed text-cream/8" : "text-cream/40 hover:bg-surface hover:text-cream"}`}
                  >{d}</button>
                );
              })}
            </div>
          </div>

          {/* Time */}
          <div className="mb-6">
            <p className="mb-2 font-[family-name:var(--font-body)] text-[10px] tracking-[0.2em] text-cream/20">HORARIO</p>
            <div className="flex flex-wrap gap-1.5">
              {TIMES.map((t) => (
                <button key={t} onClick={() => setTime(t)}
                  className={`rounded-full px-3.5 py-2 text-xs transition-all duration-300 ${time === t ? "bg-rose text-white" : "border border-border text-cream/30 hover:text-cream"}`}
                >{t}</button>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div className="mb-8">
            <p className="mb-2 font-[family-name:var(--font-body)] text-[10px] tracking-[0.2em] text-cream/20">COMENSALES</p>
            <div className="flex flex-wrap gap-1.5">
              {GUESTS.map((g) => (
                <button key={g} onClick={() => setGuests(g)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs transition-all duration-300 ${guests === g ? "bg-rose text-white" : "border border-border text-cream/30 hover:text-cream"}`}
                >{g}</button>
              ))}
            </div>
          </div>

          <div className="mb-8 h-px bg-border" />

          {/* Form */}
          <div className="mb-6 space-y-3">
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre"
              className="w-full rounded-2xl border border-border bg-transparent px-5 py-4 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-cream/15 outline-none focus:border-rose/40" />
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefono"
              className="w-full rounded-2xl border border-border bg-transparent px-5 py-4 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-cream/15 outline-none focus:border-rose/40" />
          </div>

          <button disabled={!day || !time || !name}
            className="w-full rounded-full bg-rose py-5 font-[family-name:var(--font-heading)] text-sm font-bold text-white transition-all duration-300 hover:bg-rose-dim active:scale-[0.98] disabled:opacity-15 disabled:cursor-not-allowed"
          >
            Confirmar reserva
          </button>
          <p className="mt-3 text-center font-[family-name:var(--font-body)] text-[10px] text-cream/15">
            Confirmacion inmediata por WhatsApp
          </p>
        </motion.div>
      </div>
    </section>
  );
}
