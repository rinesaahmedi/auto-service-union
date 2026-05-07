import { motion } from "framer-motion";
import { cardReveal, hoverLift } from "../../lib/motion";

export default function MotionCard({ children, className = "", as = "div" }) {
  const Component = motion[as];

  return (
    <Component
      variants={cardReveal}
      whileHover={hoverLift}
      className={`glass-panel rounded-[8px] ${className}`}
    >
      {children}
    </Component>
  );
}
