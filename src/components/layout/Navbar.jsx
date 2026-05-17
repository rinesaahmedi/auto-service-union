import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "../../data/siteData";
import Button from "../ui/Button";
import Logo from "../ui/Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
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

  useEffect(() => {
    const sectionIds = ["hero", ...navLinks.map((link) => link.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.12, 0.24, 0.4],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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
          className={`flex items-center justify-between rounded-[8px] border px-5 py-3 transition duration-300 md:px-7 ${
            scrolled
              ? "border-blue-400/30 bg-[#070B10]/92 shadow-[0_18px_70px_rgba(0,0,0,0.46)] backdrop-blur-2xl"
              : "border-white/10 bg-[#0B0F14]/52 backdrop-blur-lg"
          }`}
        >
          <Logo className="mr-6" />

          <div className="hidden items-center gap-9 lg:flex xl:gap-11">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);

              return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-2 text-sm font-black uppercase transition duration-300 ${
                  isActive
                    ? "text-union-text drop-shadow-[0_0_14px_rgba(56,189,248,0.38)]"
                    : "text-union-muted hover:text-union-text"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-px origin-center rounded-full bg-union-electric shadow-glow transition duration-300 ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-80"
                  }`}
                />
              </a>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <Button
              href="#contact"
              className="min-h-12 px-6 py-3 text-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-glow-strong"
            >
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
                    className={`rounded-[8px] px-4 py-3 text-sm font-black uppercase transition ${
                      activeSection === link.href.slice(1)
                        ? "bg-union-electric/10 text-union-electric shadow-glow"
                        : "text-union-muted hover:bg-white/[0.06] hover:text-union-electric"
                    }`}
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
