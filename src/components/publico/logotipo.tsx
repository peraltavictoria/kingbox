import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

export const Logotipo = ({ className }: { className?: string }) => (
  <Link
    href="/"
    aria-label="King Boxing, inicio"
    className={cn("flex items-center gap-3", className)}
  >
    <Image
      src="/logo-kingbox.jpg"
      alt=""
      width={56}
      height={56}
      className="size-12 rounded-full object-cover ring-1 ring-white/15"
      priority
    />
    <span className="font-heading text-2xl font-semibold uppercase leading-none tracking-wide">
      King Boxing
    </span>
  </Link>
);
