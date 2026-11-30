import Spinner from "./Spinner.jsx";

const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-chroma text-white hover:bg-chroma-deep",
  ink: "bg-ink text-white hover:bg-ink-2",
  light: "bg-white text-ink shadow-sm hover:bg-white/90",
  outline: "border border-ink/15 bg-white/60 text-ink hover:border-ink/40 hover:bg-white",
  outlineLight: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  ghost: "text-ink hover:bg-ink/6",
  danger: "bg-danger text-white hover:bg-[#a52a19]",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

// Use on <Link> or <a> so links look exactly like buttons
export const buttonClasses = ({ variant = "primary", size = "md", className = "" } = {}) =>
  `${base} ${variants[variant]} ${sizes[size]} ${className}`;

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  disabled,
  children,
  type = "button",
  ...props
}) {
  return (
    <button type={type} disabled={disabled || loading} className={buttonClasses({ variant, size, className })} {...props}>
      {loading && <Spinner />}
      {children}
    </button>
  );
}
