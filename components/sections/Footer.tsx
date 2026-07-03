import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import { EVENT, FOOTER } from "@/lib/event-data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-10 pt-16 sm:pt-20">
      <div
        className="dot-cluster pointer-events-none absolute inset-x-0 bottom-0 z-decor h-64 text-white/[0.04]"
        aria-hidden="true"
      />

      <div className="container-content relative z-content flex flex-col items-center gap-6 text-center">
        <Image
          src="/images/mbsb-logo.png"
          alt="Mainland Business Strategy Bootcamp"
          width={140}
          height={46}
          className="h-9 w-auto"
        />

        <p className="text-sm text-white/60">{FOOTER.organisedBy}</p>

        <MagneticButton
          href={EVENT.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-azure px-6 py-2.5 text-sm font-semibold text-ink"
        >
          Get Your Ticket
        </MagneticButton>

        <p className="mt-4 text-xs text-white/40">{FOOTER.copyright}</p>
      </div>
    </footer>
  );
}
