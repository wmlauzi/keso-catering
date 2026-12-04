import { ArrowRight, MessageCircle } from "lucide-react";
import cateringImage from "../assets/catering_services.png";
import cleaningImage from "../assets/keso-cleaning-hero.png";

const whatsappMessage = "Hello KESO Cleaning & Catering, I found your website and would like to make an enquiry. Please share more information about your services.";\nconst whatsappUrl = `https://wa.me/265885706875?text=${encodeURIComponent(whatsappMessage)}`;\n\nexport default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#20242E] text-white"
      style={{
        "--hero-cleaning-image": `url("${cleaningImage}")`,
        "--hero-catering-image": `url("${cateringImage}")`,
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="hero-photo-cleaning" />
        <div className="hero-photo-catering" />
        <div className="hero-photo-overlay" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex min-h-[620px] flex-col items-center justify-center gap-8 py-14 text-center lg:min-h-[680px] lg:gap-7 lg:py-20">
          <div className="flex w-full max-w-[920px] flex-col items-center gap-4">
            <h1
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              className="max-w-[920px] text-balance text-[38px] font-semibold leading-[1.04] sm:text-[48px] md:text-[56px] lg:text-[64px]"
            >
              Book Exceptional Cleaning &amp; Catering Services in Blantyre
              Today.
            </h1>

            <h2 className="max-w-[700px] text-balance font-[Manrope] text-lg font-medium leading-7 text-white sm:text-xl md:text-2xl">
              Services Beyond Your Expectations.
            </h2>

            <p className="max-w-[52ch] text-center text-base leading-[26px] text-white md:text-lg md:leading-7">
              Reliable cleaning and catering services tailored to your needs.
              Serving homes, businesses and events across Blantyre, Malawi.
            </p>

            <div className="flex w-full max-w-[420px] flex-col gap-2 pt-1 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#F9BC06] px-6 py-3 text-[15px] font-semibold text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20242E] sm:w-auto"
              >
                Request a Quote <ArrowRight size={18} aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#1FAD53] px-6 py-3 text-[15px] font-semibold text-[#002109] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1FAD53] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20242E] sm:w-auto"
              >
                <MessageCircle size={20} aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="mx-auto hidden w-full max-w-[560px] items-center justify-center gap-8 border-t border-white/35 pt-4 text-center lg:flex">
            <div className="flex flex-col items-center gap-1">
              <span className="text-[13px] font-semibold text-[#F9BC06]">
                Established 2023
              </span>
              <span className="text-sm text-white">Blantyre, Malawi</span>
            </div>
            <span aria-hidden="true" className="h-8 w-px bg-white/35" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-[13px] font-semibold text-white">
                Two Core Divisions
              </span>
              <span className="text-sm text-white">
                Cleaning &amp; Catering
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
