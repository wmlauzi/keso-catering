
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About Us", "#about"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E0E2E6] bg-white/95 text-[#20242E]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-5 max-[360px]:gap-1 max-[360px]:px-3 lg:h-20 lg:gap-8 lg:px-12"
      >
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] lg:gap-3"
        >
          <img
            src="/assets/brand/logos/keso-horizontal-primary.svg"
            alt="KESO Cleaners & Catering Services"
            className="h-auto w-[140px] max-[360px]:w-[120px] lg:w-[190px]"
          />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="whitespace-nowrap text-[15px] font-semibold text-[#5A5E6A] transition-colors hover:text-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
            >
              {label}
            </a>
          ))}
          <a
            href="#quote"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-sm bg-[#F9BC06] px-6 py-3 text-[15px] font-semibold text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2"
          >
            Request a Quote
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href="#quote"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-sm bg-[#F9BC06] px-3 py-2 text-[13px] font-semibold leading-[18px] text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2 max-[360px]:px-2"
          >
            Request a Quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#E0E2E6] bg-white text-[#20242E] transition-colors hover:bg-[#EFF1F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E]"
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
        className={`${open ? "flex" : "hidden"} flex-col gap-4 border-t border-[#E0E2E6] bg-white px-5 py-6 lg:hidden`}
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
        <a
          href="#quote"
          onClick={closeMenu}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-[#F9BC06] px-4 py-3 text-[15px] font-semibold text-[#20242E] transition-colors hover:bg-[#D1A010] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2"
        >
          Request a Quote
        </a>
      </nav>
    </header>
  );
}
