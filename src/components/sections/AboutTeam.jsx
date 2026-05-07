import { motion } from "framer-motion";
import { teamMembers } from "../../data/siteData";
import { staggerContainer } from "../../lib/motion";
import AnimatedSection from "../motion/AnimatedSection";
import MotionCard from "../motion/MotionCard";
import SectionHeader from "../ui/SectionHeader";

export default function AboutTeam() {
  return (
    <AnimatedSection
      id="team"
      className="relative overflow-hidden bg-union-panel/55 py-24 sm:py-28 lg:py-32"
    >
      <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-union-blue/10 blur-3xl" />
      <div className="absolute right-0 top-14 h-64 w-64 rounded-full bg-union-electric/10 blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeader
            align="left"
            eyebrow="About the Team"
            title="Three Specialists. One Union."
            text="Auto Service Union was built by three young professionals with different career paths, united by one mission: to provide honest, modern, and reliable auto service in Kosovo."
            className="mx-0"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="grid gap-4 md:grid-cols-3 lg:grid-cols-1"
          >
            {teamMembers.map(({ name, specialty, description, experience, icon: Icon }) => (
              <MotionCard
                key={specialty}
                className="group relative overflow-hidden p-5"
              >
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-union-electric to-transparent" />
                  <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-union-electric/15 blur-2xl" />
                </div>
                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-[8px] border border-blue-400/30 bg-black/25">
                    <div className="absolute inset-2 rounded-[6px] bg-union-electric/10 blur-md" />
                    <Icon className="relative text-union-electric" size={30} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-sm font-bold uppercase text-union-muted">
                        {name}
                      </p>
                      <span className="rounded-[8px] border border-union-electric/25 bg-union-electric/10 px-3 py-1 text-xs font-bold text-union-electric">
                        {experience}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-black text-union-text">
                      {specialty}
                    </h3>
                    <p className="mt-3 leading-7 text-union-muted">{description}</p>
                  </div>
                </div>
              </MotionCard>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
