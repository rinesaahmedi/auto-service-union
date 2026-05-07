import { motion } from "framer-motion";
import { services } from "../../data/siteData";
import { staggerContainer } from "../../lib/motion";
import AnimatedSection from "../motion/AnimatedSection";
import MotionCard from "../motion/MotionCard";
import SectionHeader from "../ui/SectionHeader";

export default function Services() {
  return (
    <AnimatedSection id="services" className="relative py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px blue-line opacity-40" />
      <div className="section-container">
        <SectionHeader
          eyebrow="Services"
          title="Precision Service for Modern Vehicles"
          text="From electronic fault tracing to complete mechanical repairs, every service is handled with clean process, modern tools, and a diagnostics-first mindset."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map(({ title, description, icon: Icon }, index) => (
            <MotionCard
              key={title}
              className="group relative min-h-[260px] overflow-hidden p-6"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-union-electric/80 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-union-blue/10 blur-3xl transition duration-300 group-hover:bg-union-electric/20" />
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-5">
                  <div className="grid h-14 w-14 place-items-center rounded-[8px] border border-union-electric/30 bg-union-electric/10 text-union-electric shadow-glow transition duration-300 group-hover:scale-110">
                    <Icon size={25} />
                  </div>
                  <span className="text-sm font-black text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-black text-union-text">
                  {title}
                </h3>
                <p className="mt-4 leading-7 text-union-muted">{description}</p>
                <div className="mt-auto pt-7">
                  <span className="inline-flex h-1 w-16 rounded-full bg-gradient-to-r from-union-blue to-union-electric shadow-glow" />
                </div>
              </div>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
