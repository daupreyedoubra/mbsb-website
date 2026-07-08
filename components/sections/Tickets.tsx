// PENDING CAST CONFIRMATION, pricing per client workplan, awaiting explicit sign-off.
import MagneticButton from "@/components/ui/MagneticButton";
import RevealHeading from "@/components/ui/RevealHeading";
import { TICKET_URL, TICKETS } from "@/lib/event-data";

export default function Tickets() {
  return (
    <section id="tickets" className="relative bg-mist/25 py-24 sm:py-32">
      <div className="container-content">
        <div className="mx-auto max-w-2xl text-center">
          <RevealHeading className="text-balance font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
            Secure your seat.
          </RevealHeading>
          <p className="mt-4 text-pretty leading-relaxed text-ink/60">
            Tickets are sold and processed securely via the official MBSB Selar page. Register
            early to lock in the lower rate.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {TICKETS.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-[28px] border border-[rgba(0,168,255,0.2)] p-8 ${
                tier.featured
                  ? "bg-royal text-white shadow-[0_32px_70px_-28px_rgba(13,31,110,0.5)]"
                  : "bg-white text-ink"
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-3 left-8 rounded-full bg-azure px-3.5 py-1 text-xs font-semibold text-ink">
                  {tier.badge}
                </span>
              )}

              <h3 className="font-display text-2xl font-bold tracking-tight">{tier.name}</h3>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className={`text-sm font-medium ${tier.featured ? "text-white/60" : "text-ink/50"}`}>
                  NGN
                </span>
                <span className="font-display text-4xl font-bold tracking-tight">{tier.price}</span>
              </div>

              <ul className="mt-7 flex flex-1 flex-col gap-3.5">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed">
                    <svg
                      className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? "text-sky" : "text-royal"}`}
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M4 10.5l3.5 3.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={tier.featured ? "text-white/85" : "text-ink/70"}>{benefit}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton
                href={TICKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold ${
                  tier.featured ? "bg-azure text-ink" : "bg-ink text-white"
                }`}
              >
                {tier.ctaLabel}
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
