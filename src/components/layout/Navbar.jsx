import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "../../data/siteData";
import Button from "../ui/Button";
import Logo from "../ui/Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 80], [0.55, 0.92]);

  useEffect(() => {
    return scrollY.on("change", (latest) => setScrolled(latest > 34));
  }, [scrollY]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <motion.header
      style={{ "--nav-opacity": navOpacity }}
      className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="section-container">
        <nav
          className={`flex items-center justify-between rounded-[8px] border px-4 py-3 transition duration-300 md:px-5 ${
            scrolled
              ? "border-blue-400/25 bg-[#0B0F14]/90 shadow-[0_18px_60px_rgba(0,0,0,0.38)] backdrop-blur-xl"
              : "border-white/10 bg-[#0B0F14]/45 backdrop-blur-md"
          }`}
        >
          <Logo />

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-bold uppercase text-union-muted transition hover:text-union-electric"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button href="#contact" className="min-h-10 px-4 py-2 text-[11px]">
              Book
            </Button>
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-[8px] border border-blue-400/25 bg-white/[0.04] text-union-text transition hover:border-union-electric hover:text-union-electric lg:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="section-container mt-3 lg:hidden"
          >
            <div className="glass-panel rounded-[8px] p-3">
              <div className="grid gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="rounded-[8px] px-4 py-3 text-sm font-bold uppercase text-union-muted transition hover:bg-white/[0.06] hover:text-union-electric"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="mt-2 rounded-[8px] bg-union-blue px-4 py-3 text-center text-sm font-black uppercase text-white shadow-glow"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
