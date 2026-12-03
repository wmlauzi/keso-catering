import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About Us", "#about"],
  ["Gallery", "#gallery"],
  ["FAQs", "#faq"],
  ["Contact", "#contact"],
  ["Request a Quote", "#quote"],
];

const cleaningLinks = [
  "Housekeeping",
  "Office Cleaning",
  "Expert Gardening",
  "Fabric and Upholstery Cleaning",
  "End-of-Tenancy Cleaning",
];

const cateringLinks = [
  "Buffet Arrangements",
  "Packed Meals",
  "Office Meal Deliveries",
  "Party Meal Catering",
  "Wedding Meal Catering",
];

const footerLinkClass =
  "text-sm leading-6 text-[#C9CCD3] transition-colors hover:text-[#F9BC06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]";

export default function Footer() {
  return (
    <footer className="bg-[#20242E] px-5 pb-8 pt-12 text-white lg:px-12 lg:pb-10 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-[#2C303B] pb-8 sm:grid-cols-6 lg:grid-cols-12 lg:gap-8 lg:pb-10">
          <div className="col-span-2 flex flex-col gap-3 sm:col-span-6 lg:col-span-4 lg:pr-4">
            <a
              href="#home"
              className="inline-flex w-fit items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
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
            className="col-span-1 flex flex-col gap-3 sm:col-span-2 lg:col-span-2"
          >
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Navigation
            </h2>
            <ul className="flex flex-col gap-1">
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <a className={footerLinkClass} href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-label="Cleaning services"
            className="col-span-1 flex flex-col gap-3 sm:col-span-2 lg:col-span-2"
          >
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Cleaning Services
            </h2>
            <ul className="flex flex-col gap-1">
              {cleaningLinks.map((service) => (
                <li key={service}>
                  <a className={footerLinkClass} href="#cleaning">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-label="Catering services"
            className="col-span-1 flex flex-col gap-3 sm:col-span-2 lg:col-span-2"
          >
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Catering Services
            </h2>
            <ul className="flex flex-col gap-1">
              {cateringLinks.map((service) => (
                <li key={service}>
                  <a className={footerLinkClass} href="#catering">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 flex flex-col gap-3 sm:col-span-3 lg:col-span-2">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
              Contact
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
                  href="https://wa.me/265885706875"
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
          <a
            href="#home"
            className="w-fit rounded-sm hover:text-[#F9BC06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
