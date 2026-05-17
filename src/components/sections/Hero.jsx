import { motion } from "framer-motion";
import { Activity, Car, Cpu, Gauge, Phone, ShieldCheck, Wrench } from "lucide-react";
import { diagnosticSignals } from "../../data/siteData";
import { heroContainer, heroItem, heroVisual } from "../../lib/motion";
import Button from "../ui/Button";

const phoneNumbers = ["049-555-241", "049-798-085", "049-684-811"];

function DiagnosticsVisual() {
  return (
    <motion.div
      variants={heroVisual}
      className="relative mx-auto aspect-square w-full max-w-[430px] opacity-90 lg:ml-auto"
    >
      <motion.div
        className="hero-orbit absolute inset-0 rounded-full opacity-45 blur-[1px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[8%] rounded-full border border-union-electric/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <div className="glass-panel absolute inset-[17%] overflow-hidden rounded-[8px] p-5 sm:p-6">
        <motion.div
          className="scanline absolute left-0 right-0 top-0 h-12 opacity-55"
          animate={{ y: ["-4rem", "20rem"] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase text-union-electric">
                Auto Service Union
              </p>
              <h3 className="mt-3 text-2xl font-black text-union-text sm:text-3xl">
                ECU Scan
              </h3>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-[8px] border border-union-electric/35 bg-union-electric/10 text-union-electric shadow-glow">
              <Cpu size={24} />
            </div>
          </div>

          <div className="relative mx-auto grid h-32 w-52 place-items-center sm:h-40 sm:w-64">
            <motion.div
              className="absolute inset-x-6 top-1/2 h-12 -translate-y-1/2 rounded-full border border-union-electric/25 bg-blue-500/10 shadow-glow"
              animate={{ boxShadow: ["0 0 18px rgba(56,189,248,0.18)", "0 0 34px rgba(56,189,248,0.32)", "0 0 18px rgba(56,189,248,0.18)"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <Car className="relative z-10 h-16 w-16 text-union-electric sm:h-20 sm:w-20" />
            <motion.div
              className="absolute bottom-4 h-px w-4/5 blue-line"
              animate={{ scaleX: [0.36, 1, 0.36], opacity: [0.22, 0.72, 0.22] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {diagnosticSignals.slice(0, 3).map(({ label, icon: Icon, value }) => (
              <div
                key={label}
                className="rounded-[8px] border border-blue-400/15 bg-black/15 p-2.5"
              >
                <div className="flex items-center gap-2 text-union-electric">
                  <Icon size={14} />
                  <span className="text-[10px] font-bold uppercase">
                    {label}
                  </span>
                </div>
                <p className="mt-2 text-base font-black text-union-text">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FloatingBadge className="left-0 top-[18%]" icon={Activity} label="Live Data" />
      <FloatingBadge className="right-0 top-[10%]" icon={Gauge} label="Precizion" delay={0.3} />
      <FloatingBadge className="bottom-[10%] left-[5%]" icon={Wrench} label="Servis" delay={0.6} />
    </motion.div>
  );
}

function FloatingBadge({ className, icon: Icon, label, delay = 0 }) {
  return (
    <motion.div
      className={`glass-panel absolute hidden items-center gap-2 rounded-[8px] px-3 py-2 text-xs font-bold uppercase text-union-text shadow-glow sm:flex ${className}`}
      animate={{ y: [0, -12, 0], opacity: [0.74, 1, 0.74] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <Icon size={15} className="text-union-electric" />
      {label}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-24"
    >
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-union-bg to-transparent" />
      <div className="section-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-3 rounded-[8px] border border-union-electric/30 bg-white/[0.05] px-4 py-2 text-xs font-black uppercase text-union-electric shadow-glow"
            >
              <ShieldCheck size={16} />
              SERVIS MODERN I AUTOMJETEVE NË KOSOVË
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="mt-7 text-balance text-5xl font-black leading-[1.02] text-union-text sm:text-6xl lg:text-7xl"
            >
              Auto Service Union
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-7 max-w-2xl text-lg leading-8 text-union-muted sm:text-xl"
            >
              Servis profesional për diagnostifikim, riparime mekanike dhe
              mirëmbajtje të plotë të automjetit tuaj.
            </motion.p>

            <motion.p
              variants={heroItem}
              className="mt-4 max-w-2xl text-base leading-7 text-union-muted"
            >
              Eksperiencë, precizitet dhe pajisje moderne për çdo lloj problemi
              të automjetit.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="#contact">Rezervo Termin</Button>
              <Button href="#services" variant="secondary">
                Shiko Shërbimet
              </Button>
            </motion.div>

            <motion.div
              variants={heroContainer}
              className="mt-8 grid gap-3 sm:grid-cols-3"
            >
              {phoneNumbers.map((number) => (
                <motion.a
                  key={number}
                  variants={heroItem}
                  href={`tel:${number.replaceAll("-", "")}`}
                  className="glass-panel group flex items-center gap-3 rounded-[8px] px-4 py-3 text-sm font-black text-union-text transition duration-300 hover:border-union-electric/60 hover:bg-white/[0.08]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-union-electric/10 text-union-electric transition duration-300 group-hover:scale-105">
                    <Phone size={17} />
                  </span>
                  <span>{number}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <DiagnosticsVisual />
        </div>
      </div>
    </section>
  );
}
