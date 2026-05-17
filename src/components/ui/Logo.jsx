import logoHorizontal from "../../assets/brand/logo-horizontal.png";
import logoSquare from "../../assets/brand/logo-square.png";

export default function Logo({ compact = false, variant = "horizontal", className = "" }) {
  if (compact || variant === "square") {
    return (
      <a
        href="#hero"
        className={`group relative grid place-items-center rounded-[8px] border border-union-electric/35 bg-white/[0.04] shadow-glow transition duration-300 hover:border-union-electric ${className}`}
        aria-label="Auto Service Union home"
      >
        <span className="absolute inset-1 rounded-[6px] bg-union-electric/10 blur-sm transition group-hover:bg-union-electric/20" />
        <img
          src={logoSquare}
          alt="Auto Service Union"
          className="relative h-full w-full object-contain p-1.5"
        />
      </a>
    );
  }

  return (
    <a
      href="#hero"
      className={`group flex items-center ${className}`}
      aria-label="Auto Service Union home"
    >
      <img
        src={logoHorizontal}
        alt="Auto Service Union"
        className="h-12 w-auto max-w-[200px] object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.22)] transition duration-300 group-hover:drop-shadow-[0_0_24px_rgba(56,189,248,0.42)] sm:h-14 sm:max-w-[245px]"
      />
    </a>
  );
}
