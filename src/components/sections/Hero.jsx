import { motion } from "framer-motion";
import { Activity, Car, Cpu, Gauge, ScanLine, ShieldCheck, Wrench } from "lucide-react";
import { diagnosticSignals, heroBadges, heroMetrics } from "../../data/siteData";
import { heroContainer, heroItem, heroVisual, staggerContainer } from "../../lib/motion";
import MotionCard from "../motion/MotionCard";
import Button from "../ui/Button";

function DiagnosticsVisual() {
  return (
    <motion.div
      variants={heroVisual}
      className="relative mx-auto aspect-square w-full max-w-[520px] lg:ml-auto"
    >
      <motion.div
        className="hero-orbit absolute inset-0 rounded-full opacity-70 blur-[1px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[7%] rounded-full border border-union-electric/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[15%] rounded-full border border-dashed border-blue-400/35"
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      />

      <div className="glass-panel absolute inset-[18%] overflow-hidden rounded-[8px] p-5 sm:p-7">
        <motion.div
          className="scanline absolute left-0 right-0 top-0 h-16"
          animate={{ y: ["-5rem", "23rem"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase text-union-electric">
                Union Scan
              </p>
              <h3 className="mt-3 text-2xl font-black uppercase text-union-text sm:text-3xl">
                ECU Core
              </h3>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-[8px] border border-union-electric/35 bg-union-electric/10 text-union-electric shadow-glow">
              <Cpu size={24} />
            </div>
          </div>

          <div className="relative mx-auto grid h-32 w-52 place-items-center sm:h-40 sm:w-64">
            <motion.div
              className="absolute inset-x-4 top-1/2 h-14 -translate-y-1/2 rounded-full border border-union-electric/35 bg-blue-500/10 shadow-glow"
              animate={{ boxShadow: ["0 0 20px rgba(56,189,248,0.2)", "0 0 46px rgba(56,189,248,0.42)", "0 0 20px rgba(56,189,248,0.2)"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <Car className="relative z-10 h-20 w-20 text-union-electric sm:h-24 sm:w-24" />
            <motion.div
              className="absolute bottom-3 h-px w-full blue-line"
              animate={{ scaleX: [0.28, 1, 0.28], opacity: [0.25, 0.9, 0.25] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {diagnosticSignals.map(({ label, icon: Icon, value }) => (
              <div
                key={label}
                className="rounded-[8px] border border-blue-400/20 bg-black/20 p-3"
              >
                <div className="flex items-center gap-2 text-union-electric">
                  <Icon size={15} />
                  <span className="text-[10px] font-bold uppercase">
                    {label}
                  </span>
                </div>
                <p className="mt-2 text-lg font-black text-union-text">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FloatingBadge className="left-0 top-[16%]" icon={Activity} label="Live Data" />
      <FloatingBadge className="right-0 top-[8%]" icon={Gauge} label="Precision" delay={0.3} />
      <FloatingBadge className="bottom-[14%] left-[2%]" icon={Wrench} label="Repair Lab" delay={0.6} />
      <FloatingBadge className="bottom-[6%] right-[4%]" icon={ScanLine} label="Deep Scan" delay={0.9} />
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
              Premium garage and diagnostics lab
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="mt-7 text-balance text-5xl font-black leading-[0.96] text-union-text sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Modern Auto Service & Diagnostics in Kosovo
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-7 max-w-2xl text-lg leading-8 text-union-muted sm:text-xl"
            >
              Three young specialists united by experience, precision, and
              passion for modern vehicles.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="#contact">Book Appointment</Button>
              <Button href="#services" variant="secondary">
                View Services
              </Button>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="mt-9 grid gap-3 sm:grid-cols-2"
            >
              {heroBadges.map(({ label, icon: Icon }) => (
                <MotionCard
                  key={label}
                  className="group flex items-center gap-3 p-3"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-union-electric/10 text-union-electric transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={19} />
                  </span>
                  <span className="text-sm font-bold text-union-text">{label}</span>
                </MotionCard>
              ))}
            </motion.div>
          </motion.div>

          <DiagnosticsVisual />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-12 grid gap-3 sm:grid-cols-3 lg:max-w-2xl"
        >
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[8px] border border-white/10 bg-white/[0.035] p-4"
            >
              <p className="text-3xl font-black text-union-electric">{metric.value}</p>
              <p className="mt-1 text-xs font-bold uppercase text-union-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
