import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-dark";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Electric blue: main conversion action
  primary:
    "bg-gradient-to-r from-electric-500 to-violet-500 text-white shadow-[0_8px_24px_-8px_rgba(59,100,255,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] hover:from-electric-600 hover:to-violet-600 hover:shadow-[0_10px_30px_-8px_rgba(124,77,255,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] focus-visible:ring-electric-400/40",
  // Outline on dark backgrounds
  secondary:
    "border border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:border-white/40 hover:bg-white/[0.12] focus-visible:ring-white/20",
  ghost: "text-electric-300 hover:text-white focus-visible:ring-electric-400/30",
  // Solid white on dark backgrounds
  light: "bg-white text-navy-900 hover:bg-mist-100 focus-visible:ring-white/30",
  // Outline on light backgrounds
  "outline-dark":
    "border border-navy-200/80 bg-white/70 text-navy-900 backdrop-blur-md hover:border-electric-400 hover:bg-white focus-visible:ring-electric-500/20",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px] tracking-[-0.005em]",
};

export function buttonClasses(variant: Variant = "primary", size: keyof typeof sizes = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const external = /^https?:\/\//.test(href);
  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          name={external ? "arrow-up-right" : "arrow-right"}
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}
