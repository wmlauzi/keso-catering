import { useEffect, useState } from "react";
import { ArrowRight, Menu, MessageCircle, Phone, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About KESO", "#about"],
  ["Why Choose Us", "#why"],
  ["Standards", "#standards"],
  ["Contact", "#contact"],
];

const whatsappMessage =
  "Hello KESO Cleaning & Catering, I found your website and would like to make an enquiry. Please share more information about your services.";

const whatsappUrl = `https://wa.me/265885706875?text=${encodeURIComponent(whatsappMessage)}`;
const headerActionClass =
  "min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-3 py-2 text-[13px] font-semibold leading-[18px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 xl:min-h-11 xl:px-4 xl:text-sm";
const callActionClass =
  "inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-sm bg-[#20242E] px-2 text-[13px] font-semibold leading-[18px] text-white transition-colors hover:bg-[#3B3F48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2 sm:min-h-10 sm:px-3 xl:min-h-11 xl:px-4 xl:text-sm";
const mobileQuoteClass =
  "inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-sm bg-[#F9BC06] px-2 py-3 text-[13px] font-semibold leading-4 text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2";
const mobileWhatsappClass =
  "inline-flex min-h-12 w-full items-center justify-center gap-1.5 rounded-sm bg-[#1FAD53] px-2 py-3 text-[13px] font-semibold leading-4 text-[#002109] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1FAD53] focus-visible:ring-offset-2";

function RequestQuoteLink({ className, onClick }) {
  return (
    <a href="#contact" onClick={onClick} className={className}>
      Contact Us <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

function WhatsAppLink({ className, onClick }) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      <MessageCircle size={18} aria-hidden="true" />
      WhatsApp Us
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E0E2E6] bg-white/95 text-[#20242E]">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-5 max-[360px]:gap-1 max-[360px]:px-3 lg:h-20 lg:gap-4 lg:px-12 xl:gap-6"
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] lg:gap-3"
          >
            <img
              src="/assets/brand/logos/keso-horizontal-primary.svg"
              alt="KESO Cleaning & Catering"
              className="h-auto w-[140px] max-[360px]:w-[120px] lg:w-[190px]"
            />
          </a>

          <div className="hidden items-center gap-4 xl:flex 2xl:gap-6">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="whitespace-nowrap text-[14px] font-semibold text-[#5A5E6A] transition-colors hover:text-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] 2xl:text-[15px]"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
            <a
              href="tel:+265885706875"
              aria-label="Call KESO at +265 885 706 875"
              className={callActionClass}
            >
              <Phone size={18} aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Call Us</span>
            </a>
            <a
              href="#contact"
              className={`${headerActionClass} hidden bg-[#F9BC06] text-[#20242E] hover:bg-[#D1A010] focus-visible:ring-[#20242E] sm:inline-flex`}
            >
              Contact Us <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${headerActionClass} hidden bg-[#1FAD53] text-[#002109] hover:opacity-90 focus-visible:ring-[#1FAD53] sm:inline-flex`}
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp Us
            </a>

            <button
              type="button"
              onClick={() => setOpen((isOpen) => !isOpen)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#E0E2E6] bg-white text-[#20242E] transition-colors hover:bg-[#EFF1F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] xl:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
            >
              {open ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          aria-hidden={!open}
          className={`${open ? "flex" : "hidden"} flex-col gap-4 overflow-y-auto border-t border-[#E0E2E6] bg-white px-5 py-6 xl:hidden`}
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={closeMenu}
              className="border-b border-[#E0E2E6] py-1.5 text-[15px] font-semibold text-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
            >
              {label}
            </a>
          ))}
          <div
            role="group"
            aria-label="Contact actions"
            className="grid grid-cols-2 gap-2 border-t border-[#E0E2E6] pt-4"
          >
            <RequestQuoteLink onClick={closeMenu} className={mobileQuoteClass} />
            <WhatsAppLink onClick={closeMenu} className={mobileWhatsappClass} />
          </div>
        </nav>
      </header>

      {!open && (
        <div
          role="group"
          aria-label="Quick contact actions"
          className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-[#E0E2E6] bg-white/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_rgba(32,36,46,0.14)] sm:hidden"
        >
          <WhatsAppLink className={mobileWhatsappClass} />
          <a href="tel:+265885706875" className={mobileQuoteClass}>
            <Phone size={18} aria-hidden="true" /> Call Us
          </a>
        </div>
      )}
    </>
  );
}
