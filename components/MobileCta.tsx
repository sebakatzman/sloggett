import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { Icon } from "./Icon";

// Barra fija solo en mobile, para no obligar a scrollear hasta el header para reservar o escribir.
export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,.08)] md:hidden">
      <a
        href={whatsappLink("Hola! Quería consultar por disponibilidad en la hostería.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline flex-1"
      >
        <Icon name="chat" /> WhatsApp
      </a>
      <Link href="/reservar" className="btn btn-gold flex-1">
        Reservar
      </Link>
    </div>
  );
}
