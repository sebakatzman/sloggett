import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${site.name}, inicio`}>
      <Image
        src="/images/logo-sloggett-blanco.png"
        alt={site.name}
        width={640}
        height={389}
        preload
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}
