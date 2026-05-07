import { AnimatePresence, motion } from "framer-motion";
import Logo from "../ui/Logo";

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-union-bg"
        >
          <motion.div
            className="absolute inset-0 grid-mask opacity-30"
            animate={{ y: [0, 28, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute h-[34rem] w-[34rem] rounded-full bg-union-blue/20 blur-3xl"
            animate={{ scale: [0.88, 1.08, 0.88], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative min-w-[280px] px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center gap-5"
            >
              <Logo variant="square" className="h-32 w-32 sm:h-36 sm:w-36" />
              <div>
                <p className="text-2xl font-black uppercase text-union-text sm:text-3xl">
                  Auto Service Union
                </p>
                <p className="mt-2 text-xs font-bold uppercase text-union-electric">
                  Kosovo diagnostics lab
                </p>
              </div>
            </motion.div>

            <div className="mx-auto mt-9 h-px w-72 max-w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full blue-line"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            <div className="mx-auto mt-5 h-1 w-72 max-w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-union-blue to-union-electric shadow-glow"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-5 text-xs font-bold uppercase text-union-muted"
            >
              Diagnostics initializing
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
