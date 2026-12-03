
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#20242E] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-6">
          <p className="border-l-2 border-[#F9BC06] pl-3 text-[13px] font-semibold uppercase leading-[18px] tracking-[0.08em] text-[#F9BC06]">
            Services Beyond Your Expectations.
          </p>

          <h1 className="max-w-[18ch] text-balance font-[Manrope] text-[32px] font-bold leading-[38px] tracking-[-0.5px] md:text-[40px] md:leading-[48px] lg:text-[52px] lg:leading-[60px] lg:tracking-[-1px]">
            Quality service. Every occasion.
          </h1>

          <p className="max-w-[55ch] text-base leading-[26px] text-[#C9CCD3] md:text-lg md:leading-7">
            Professional cleaning and catering services designed around your
            needs. Serving homes, businesses and events in Blantyre, Malawi.
          </p>

          <div className="flex w-full flex-col gap-2 pt-1 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href="#quote"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#F9BC06] px-6 py-3 text-[15px] font-semibold text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20242E] sm:w-auto"
            >
              Request a Quote <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href="https://wa.me/265885706875"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#1FAD53] px-6 py-3 text-[15px] font-semibold text-[#002109] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1FAD53] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20242E] sm:w-auto"
            >
              <MessageCircle size={20} aria-hidden="true" /> WhatsApp Us
            </a>
          </div>

          <div className="hidden w-full items-center gap-8 border-t border-[#2C303B] pt-4 lg:flex">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-[#F9BC06]">
                Established 2023
              </span>
              <span className="text-sm text-[#C9CCD3]">Blantyre, Malawi</span>
            </div>
            <span aria-hidden="true" className="h-8 w-px bg-[#2C303B]" />
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-semibold">Two Core Divisions</span>
              <span className="text-sm text-[#C9CCD3]">Cleaning &amp; Catering</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
