// Button: link styled as a button, in brand variants.
import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-primary text-white hover:bg-rust",
  accent: "bg-accent text-primary hover:bg-white",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  "outline-light": "border-2 border-white text-white hover:bg-white hover:text-primary",
};

export default function Button({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: keyof typeof variants; className?: string }) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded px-6 text-base font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
  if (href.startsWith("tel:") || href.startsWith("mailto:")) return <a href={href} className={cls}>{children}</a>;
  return <Link href={href} className={cls}>{children}</Link>;
}
