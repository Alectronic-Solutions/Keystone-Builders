// Reveal: a plain wrapper. Content is simply there, so nothing waits for a scroll to be readable.
import type { ReactNode } from "react";

export default function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  return <Tag className={className}>{children}</Tag>;
}
