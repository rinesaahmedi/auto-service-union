import { motion } from "framer-motion";

const floatingLights = [
  "left-[8%] top-[10%] h-72 w-72 bg-union-blue/20",
  "right-[5%] top-[28%] h-96 w-96 bg-union-electric/12",
  "bottom-[8%] left-[24%] h-80 w-80 bg-blue-500/10",
];

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.13),transparent_34rem)]" />
      <motion.div
        className="grid-mask absolute inset-0 opacity-[0.32]"
        animate={{ x: [0, -28, 0], y: [0, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />
      {floatingLights.map((item) => (
        <motion.div
          key={item}
          className={`absolute rounded-full blur-3xl ${item}`}
          animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="absolute left-[-20%] top-[34%] h-px w-[70%] rotate-[-12deg] blue-line opacity-40"
        animate={{ x: ["-20%", "180%"], opacity: [0, 0.55, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-30%] top-[68%] h-px w-[62%] rotate-[10deg] blue-line opacity-30"
        animate={{ x: ["20%", "-190%"], opacity: [0, 0.42, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}
