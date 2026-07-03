import RevealHeading from "@/components/ui/RevealHeading";
import { FAQS } from "@/lib/event-data";

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-white py-24 sm:py-32">
      <div className="container-content mx-auto max-w-3xl">
        <RevealHeading className="text-balance text-center font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink">
          Questions, answered.
        </RevealHeading>

        <div className="mt-12 divide-y divide-ink/10 border-t border-ink/10">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold tracking-tight text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                {faq.question}
                <svg
                  className="h-5 w-5 shrink-0 text-royal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-ink/65">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
