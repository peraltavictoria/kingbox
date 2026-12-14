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
      width={40}
      height={40}
      className="size-10 rounded-full object-cover"
      priority
    />
    <span className="font-heading text-2xl font-semibold uppercase leading-none tracking-wide">
      King Boxing
    </span>
  </Link>
);
