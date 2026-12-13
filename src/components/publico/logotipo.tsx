import Link from "next/link";
import { cn } from "cn";

export const Logotipo = ({ className }: { className?: string }) => (
  <Link
    href="/"
    aria-label="King Boxing, inicio"
    className={cn("flex items-center gap-2.5", className)}
  >
    <span className="grid size-9 place-items-center rounded-lg bg-primary font-heading text-xl font-bold leading-none text-primary-foreground">
      KB
    </span>
    <span className="font-heading text-2xl font-semibold uppercase leading-none tracking-wide">
      King Boxing
    </span>
  </Link>
);
