import CountUp from "react-countup";
import { motion } from "framer-motion";
import { stats, whyChooseUs } from "../../data/siteData";
import { staggerContainer } from "../../lib/motion";
import AnimatedSection from "../motion/AnimatedSection";
import MotionCard from "../motion/MotionCard";
import SectionHeader from "../ui/SectionHeader";

export default function WhyChooseUs() {
  return (
    <AnimatedSection id="why" className="relative py-24 sm:py-28 lg:py-32">
      <div className="section-container">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built for Precision, Trust, and Modern Cars"
          text="A focused team, advanced diagnostics, and clear communication create a service experience that feels as modern as the vehicles we work on."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map(({ value, suffix, label }) => (
            <MotionCard
              key={label}
              className="group relative overflow-hidden p-6 text-center"
            >
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-union-electric/80 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <p className="text-5xl font-black text-union-electric sm:text-6xl">
                <CountUp
                  end={value}
                  suffix={suffix}
                  duration={2.2}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </p>
              <p className="mt-4 text-sm font-bold uppercase leading-6 text-union-muted">
                {label}
              </p>
            </MotionCard>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {whyChooseUs.map(({ title, icon: Icon }) => (
            <MotionCard
              key={title}
              className="group flex min-h-28 items-center gap-4 p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[8px] border border-union-electric/30 bg-union-electric/10 text-union-electric shadow-glow transition duration-300 group-hover:scale-110">
                <Icon size={22} />
              </span>
              <span className="text-lg font-bold leading-7 text-union-text">
                {title}
              </span>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
