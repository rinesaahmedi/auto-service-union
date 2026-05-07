import { motion } from "framer-motion";
import { sectionReveal } from "../../lib/motion";

export default function SectionHeader({
  eyebrow,
  title,
  text,
  align = "center",
  className = "",
}) {
  const alignment =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <motion.div
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={`mx-auto flex max-w-3xl flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <p className="rounded-[8px] border border-union-electric/25 bg-union-electric/10 px-4 py-2 text-xs font-black uppercase text-union-electric shadow-glow">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-5 text-balance text-4xl font-black leading-tight text-union-text sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {text && (
        <p className="mt-5 text-base leading-8 text-union-muted sm:text-lg">
          {text}
        </p>
      )}
    </motion.div>
  );
}
