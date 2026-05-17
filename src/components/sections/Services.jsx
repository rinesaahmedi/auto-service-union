import { motion } from "framer-motion";
import { services } from "../../data/siteData";
import { sectionReveal, smoothEase } from "../../lib/motion";
import AnimatedSection from "../motion/AnimatedSection";
import SectionHeader from "../ui/SectionHeader";

const serviceReveal = {
  hidden: (align) => ({
    opacity: 0,
    x: align === "right" ? 56 : -56,
    y: 18,
    filter: "blur(12px)",
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.95,
      ease: smoothEase,
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const iconReveal = {
  hidden: { opacity: 0, scale: 0.88, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: smoothEase },
  },
};

const accentReveal = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 0.72,
    transition: { duration: 0.72, ease: smoothEase, delay: 0.24 },
  },
};

export default function Services() {
  return (
    <AnimatedSection
      id="services"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-px blue-line opacity-40" />
      <div className="absolute inset-x-0 top-24 h-72 bg-blue-radial opacity-30 blur-3xl" />

      <div className="section-container">
        <SectionHeader
          title="Shërbimet Profesionale"
          text="Teknologji moderne, eksperiencë dhe precizitet për çdo automjet."
        />

        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="relative mt-12 sm:mt-16 lg:mt-20"
        >
          <motion.div
            initial={{ opacity: 0, scaleY: 0.82 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.2, ease: smoothEase }}
            className="absolute left-1/2 top-0 hidden h-full w-px origin-top -translate-x-1/2 bg-gradient-to-b from-transparent via-union-electric/35 to-transparent md:block"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: smoothEase, delay: 0.15 }}
            className="absolute left-1/2 top-20 hidden h-72 w-16 -translate-x-1/2 rounded-full bg-union-electric/10 blur-3xl md:block"
          />

          <div className="space-y-10 sm:space-y-12 lg:space-y-16">
            {services.map(({ title, description, icon: Icon }, index) => {
              const align = index % 2 === 0 ? "left" : "right";
              const isRight = align === "right";

              return (
                <motion.article
                  key={title}
                  custom={align}
                  variants={serviceReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  className={`relative flex ${
                    isRight ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  <motion.div
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.28, ease: smoothEase },
                    }}
                    className={`group relative w-full max-w-full rounded-[8px] border border-transparent bg-white/[0.012] p-5 transition duration-300 hover:border-union-electric/25 hover:bg-white/[0.035] sm:p-6 md:w-[calc(100%-2rem)] lg:w-[860px] xl:w-[940px] ${
                      isRight
                        ? "md:ml-auto md:text-right"
                        : "md:mr-auto"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-5 sm:gap-7 lg:gap-8 ${
                        isRight ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <motion.div
                        variants={iconReveal}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 4.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.12,
                        }}
                        className="relative grid h-16 w-16 shrink-0 place-items-center rounded-[8px] border border-union-electric/30 bg-union-electric/10 text-union-electric shadow-glow"
                      >
                        <motion.div
                          variants={iconReveal}
                          className="absolute inset-0 rounded-[8px] bg-union-electric/15 blur-xl transition duration-300 group-hover:bg-union-electric/25"
                        />
                        <Icon className="relative z-10" size={28} />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-black uppercase text-union-electric/80">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-3 text-2xl font-black leading-tight text-union-text sm:text-3xl">
                          {title}
                        </h3>
                        <p className="mt-4 max-w-none text-base leading-8 text-union-muted sm:text-lg">
                          {description}
                        </p>
                        <motion.span
                          variants={accentReveal}
                          className={`mt-6 block h-px w-24 origin-left bg-gradient-to-r from-union-electric to-transparent shadow-glow ${
                            isRight ? "md:ml-auto md:bg-gradient-to-l" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
