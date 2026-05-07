import { motion } from "framer-motion";
import { sectionReveal } from "../../lib/motion";

export default function AnimatedSection({
  children,
  className = "",
  id,
  variants = sectionReveal,
}) {
  return (
    <motion.section
      id={id}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.section>
  );
}
