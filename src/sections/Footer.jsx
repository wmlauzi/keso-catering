import { Mail, MapPin, Phone } from "lucide-react";

const whatsappMessage = "Hello KESO Cleaning & Catering, I found your website and would like to make an enquiry. Please share more information about your services.";\nconst whatsappUrl = `https://wa.me/265885706875?text=${encodeURIComponent(whatsappMessage)}`;\n\nconst footerLinks = [
  ["Home", "#home"],
  ["Our Services", "#services"],
  ["About KESO", "#about"],
  ["Why Choose Us", "#why"],
  ["Service Standards", "#standards"],
  ["Contact Us", "#contact"],
];

const footerLinkClass =
  "text-sm leading-6 text-[#C9CCD3] transition-colors hover:text-[#F9BC06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]";

export default function Footer() {
  return (
    <footer className="bg-[#20242E] px-5 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] pt-14 text-white sm:pb-8 lg:px-12 lg:pb-10 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-[#3B3F48] pb-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-10">
          <div className="flex flex-col gap-3 md:col-span-2 lg:col-span-5 lg:pr-8">
            <a
              href="#home"
              className="inline-flex w-fit items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
            >
              <img
                src="/assets/brand/logos/keso-horizontal-white.svg"
                alt="KESO Cleaners & Catering Services"
                className="h-auto w-[210px]"
              />
            </a>
            <p className="text-sm font-semibold text-[#F9BC06]">
              Services Beyond Your Expectations.
            </p>
            <p className="max-w-[42ch] text-sm leading-[22px] text-[#C9CCD3]">
              A Malawian-owned company established in 2023, providing
              professional cleaning and catering services in Blantyre.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-3 lg:col-span-3"
          >
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Explore
            </h2>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-1">
              {footerLinks.map(([label, href]) => (
                <li key={href}>
                  <a className={footerLinkClass} href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Contact KESO
            </h2>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="tel:+265885706875"
                  className={`inline-flex items-center gap-2 ${footerLinkClass}`}
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>+265 885 706 875</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:Solomonmagawat6@gmail.com"
                  className={`inline-flex items-start gap-2 break-all ${footerLinkClass}`}
                >
                  <Mail className="mt-1 shrink-0" size={16} aria-hidden="true" />
                  <span>Solomonmagawat6@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${footerLinkClass}`}
                >
                  <img
                    src="/assets/brand/social/keso-social-avatar.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 rounded"
                  />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-sm leading-6 text-[#C9CCD3]">
                <MapPin size={16} aria-hidden="true" />
                <span>Blantyre, Malawi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-[#C9CCD3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} KESO CLEANERS &amp; CATERING
            SERVICES. All rights reserved.
          </p>
          <p>Blantyre, Malawi</p>
        </div>
      </div>
    </footer>
  );
}
