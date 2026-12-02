import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { cn } from "../../utils/cn";

export const Container = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>
    {children}
  </div>
);

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const buttonStyles = (
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth?: boolean
) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50",
    size === "sm" && "px-4 py-2 text-xs",
    size === "md" && "px-6 py-3 text-sm",
    size === "lg" && "px-8 py-4 text-sm sm:text-base",
    variant === "primary" &&
      "bg-white text-black hover:bg-zinc-200 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] active:scale-[0.98]",
    variant === "secondary" &&
      "border border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10 active:scale-[0.98]",
    variant === "outline" &&
      "border border-white/20 text-white hover:border-white/50 hover:bg-white/5",
    variant === "ghost" && "text-zinc-300 hover:bg-white/5 hover:text-white",
    variant === "whatsapp" &&
      "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:border-emerald-400/60 hover:bg-emerald-400/20",
    fullWidth && "w-full"
  );

export const Button = ({
  variant = "primary",
  size = "md",
  to,
  href,
  external,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) => {
  const classes = cn(buttonStyles(variant, size, fullWidth), className);
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) => (
  <div
    className={cn(
      "max-w-2xl",
      align === "center" ? "mx-auto text-center" : "text-left",
      className
    )}
  >
    {eyebrow && (
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-zinc-400">{description}</p>
    )}
  </div>
);

export const Reveal = ({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", visible && "is-visible", className)}
    >
      {children}
    </div>
  );
};

export const Badge = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-300",
      className
    )}
  >
    {children}
  </span>
);

export const QuantitySelector = ({
  value,
  onChange,
  min = 1,
  max = 50,
  size = "md",
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}) => (
  <div
    className={cn(
      "inline-flex items-center rounded-full border border-white/12 bg-white/5",
      size === "sm" ? "h-9" : "h-11"
    )}
  >
    <button
      type="button"
      aria-label="Decrease quantity"
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - 1))}
      className="flex h-full w-9 items-center justify-center text-zinc-400 transition hover:text-white disabled:opacity-30"
    >
      <Minus className="h-3.5 w-3.5" />
    </button>
    <span
      className={cn(
        "min-w-8 text-center font-medium text-white",
        size === "sm" ? "text-xs" : "text-sm"
      )}
      aria-live="polite"
    >
      {value}
    </span>
    <button
      type="button"
      aria-label="Increase quantity"
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + 1))}
      className="flex h-full w-9 items-center justify-center text-zinc-400 transition hover:text-white disabled:opacity-30"
    >
      <Plus className="h-3.5 w-3.5" />
    </button>
  </div>
);

export const Breadcrumbs = ({
  items,
}: {
  items: { label: string; to?: string }[];
}) => (
  <nav aria-label="Breadcrumb" className="text-xs text-zinc-500">
    <ol className="flex flex-wrap items-center gap-2">
      {items.map((item, index) => (
        <li key={item.label} className="flex items-center gap-2">
          {index > 0 && <span className="text-zinc-700">/</span>}
          {item.to ? (
            <Link to={item.to} className="transition hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span className="text-zinc-300">{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export const PageHero = ({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) => (
  <section className="relative overflow-hidden border-b border-white/5">
    <div className="grid-backdrop pointer-events-none absolute inset-0" />
    <Container className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl animate-fade-up">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-zinc-500">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </Container>
  </section>
);

export const Accordion = ({
  items,
}: {
  items: { question: string; answer: string }[];
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-white/[0.02]">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span className="text-sm font-medium text-white sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300",
                  open && "rotate-180 text-white"
                )}
              />
            </button>
            <div
              className={cn(
                "grid transition-all duration-300",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const FieldLabel = ({
  label,
  htmlFor,
  required,
  hint,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
}) => (
  <div className="mb-2 flex items-baseline justify-between gap-3">
    <label htmlFor={htmlFor} className="text-sm font-medium text-zinc-200">
      {label}
      {required && <span className="ml-1 text-zinc-500">*</span>}
    </label>
    {hint && <span className="text-xs text-zinc-500">{hint}</span>}
  </div>
);

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition focus:border-white/30 focus:bg-white/[0.05] focus:outline-none";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { error?: string }
>(({ className, error, ...props }, ref) => (
  <div>
    <input
      ref={ref}
      className={cn(inputClasses, error && "border-red-400/50", className)}
      {...props}
    />
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </div>
));
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }
>(({ className, error, ...props }, ref) => (
  <div>
    <textarea
      ref={ref}
      className={cn(inputClasses, "min-h-28 resize-y", error && "border-red-400/50", className)}
      {...props}
    />
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </div>
));
Textarea.displayName = "Textarea";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & { error?: string }
>(({ className, error, children, ...props }, ref) => (
  <div>
    <select
      ref={ref}
      className={cn(inputClasses, "appearance-none", error && "border-red-400/50", className)}
      {...props}
    >
      {children}
    </select>
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </div>
));
Select.displayName = "Select";

export const EmptyState = ({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-16 text-center">
    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">{description}</p>
    {action && <div className="mt-6">{action}</div>}
  </div>
);