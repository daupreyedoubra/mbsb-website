"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TICKET_URL } from "@/lib/event-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-nav transition-[background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? "bg-royal-deep/95 py-2.5 shadow-[0_12px_40px_-16px_rgba(10,10,18,0.55)] backdrop-blur-md"
          : "bg-gradient-to-b from-ink/50 to-transparent py-5"
      }`}
    >
      <div className="container-content flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="MBSB home">
          <Image
            src="/images/mbsb-logo.png"
            alt="Mainland Business Strategy Bootcamp"
            width={132}
            height={44}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </a>

        <a
          href={TICKET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/40 hover:bg-white/20"
        >
          Get Tickets
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            <path d="M4 10L10 4M5 4H10V9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </header>
  );
}
