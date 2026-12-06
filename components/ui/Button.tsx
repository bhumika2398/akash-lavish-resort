import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

const variants = {
  star: "border-star bg-star text-ink hover:bg-night hover:border-night hover:text-mist",
  ink: "border-wine bg-wine text-mist hover:bg-night hover:border-night",
  outline: "border-current hover:bg-lake hover:border-lake hover:text-white",
};
export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "outline", className?: string) =>
  cn("label group inline-flex min-h-12 items-center justify-center gap-4 rounded-full border px-6 font-medium transition-colors duration-300 disabled:opacity-50", variants[variant], className);

export function ButtonBody({ children }: { children: ReactNode }) {
  return <><span>{children}</span><ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.4} /></>;
}

export function ButtonLink({ variant, className, wrapClassName, children, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant; wrapClassName?: string }) {
  return <Magnetic className={wrapClassName}><Link className={buttonClass(variant, className)} {...props}><ButtonBody>{children}</ButtonBody></Link></Magnetic>;
}
