import { ArrowRight } from "lucide-react";

const variants = {
  primary:
    "border-transparent bg-union-blue text-white shadow-glow hover:bg-union-electric hover:text-[#07111d]",
  secondary:
    "border-blue-400/35 bg-white/[0.04] text-union-text hover:border-union-electric hover:bg-white/[0.08]",
};

export default function Button({
  children,
  href,
  variant = "primary",
  icon = true,
  className = "",
}) {
  const classes = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-[8px] border px-5 py-3 text-sm font-bold uppercase transition duration-300 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href}>
        <span>{children}</span>
        {icon && (
          <ArrowRight
            size={18}
            className="transition duration-300 group-hover:translate-x-1"
          />
        )}
      </a>
    );
  }

  return (
    <button className={classes} type="button">
      <span>{children}</span>
      {icon && (
        <ArrowRight
          size={18}
          className="transition duration-300 group-hover:translate-x-1"
        />
      )}
    </button>
  );
}
