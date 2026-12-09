import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  external?: boolean;
  className?: string;
};

const styles = {
  primary: "bg-espresso text-cream hover:bg-gold",
  outline: "border border-espresso/30 text-espresso hover:border-gold hover:text-gold",
  light: "bg-cream text-espresso hover:bg-gold hover:text-white",
};

export default function Button({ href, children, variant = "primary", external, className = "" }: Props) {
  const cls = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}