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
      <div className="absolute inset-x-0 top-0 h-px blue-line opacity-35" />

      <div className="section-container relative z-10">
        <SectionHeader
          title="Ekipi Pas Auto Service Union"
          text="Tre profesionistë të rinj, me eksperiencë dhe pasion për automjetet moderne."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {teamMembers.map(({ name, role, description, specialty, icon: Icon, photo }) => (
            <MotionCard
              key={name}
              className="group relative min-h-[540px] overflow-hidden p-0"
            >
              <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-union-electric to-transparent" />
                <div className="absolute -bottom-16 right-0 h-44 w-44 rounded-full bg-union-electric/15 blur-3xl" />
              </div>

              <div className="relative h-72 overflow-hidden rounded-t-[8px] border-b border-union-electric/20 bg-gradient-to-br from-union-blue/20 via-white/[0.04] to-black/30">
                <div className="absolute inset-0 grid-mask opacity-35" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-union-panel to-transparent" />
                <div className="absolute left-6 top-6 rounded-[8px] border border-union-electric/25 bg-union-electric/10 px-3 py-1 text-xs font-black uppercase text-union-electric shadow-glow">
                  {photo}
                </div>
                <div className="absolute inset-0 grid place-items-center">
                  <div className="relative grid h-28 w-28 place-items-center rounded-[8px] border border-union-electric/30 bg-black/30 text-union-electric shadow-glow">
                    <div className="absolute inset-4 rounded-[8px] bg-union-electric/15 blur-xl" />
                    <Icon className="relative z-10" size={42} />
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex min-h-[268px] flex-col p-6 sm:p-7">
                <span className="w-fit rounded-[8px] border border-union-electric/25 bg-union-electric/10 px-3 py-1 text-xs font-black uppercase text-union-electric">
                  {specialty}
                </span>
                <h3 className="mt-5 text-2xl font-black text-union-text">
                  {name}
                </h3>
                <p className="mt-2 text-sm font-bold uppercase text-union-muted">
                  {role}
                </p>
                <p className="mt-5 leading-7 text-union-muted">
                  {description}
                </p>
              </div>
            </MotionCard>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
