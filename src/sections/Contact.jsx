import { Mail, MessageCircle, Phone } from "lucide-react";

const locations = [
  {
    name: "Head Office",
    area: "Chirimba Road",
    address: "Blantyre, along Chirimba Road, opposite Mlombwa CCAP.",
  },
  {
    name: "Branch Office",
    area: "Chilobwe",
    address: "Blantyre, Chilobwe, next to Anglican Church.",
  },
];

const actionLinks = [
  {
    label: "Call +265 885 706 875",
    href: "tel:+265885706875",
    icon: Phone,
    mobileOrder: "order-1 sm:order-none",
    className: "bg-[#20242E] text-white hover:bg-[#2C303B]",
  },
  {
    label: "Email Us",
    mobileLabel: "Solomonmagawat6@gmail.com",
    href: "mailto:Solomonmagawat6@gmail.com",
    icon: Mail,
    mobileOrder: "order-3 sm:order-none",
    className:
      "border border-[#C9CCD3] bg-white text-[#20242E] hover:border-[#20242E]",
  },
  {
    label: "WhatsApp",
    mobileLabel: "WhatsApp +265 885 706 875",
    href: "https://wa.me/265885706875",
    icon: MessageCircle,
    mobileOrder: "order-2 sm:order-none",
    className: "bg-[#1FAD53] text-[#002109] hover:bg-[#25C76A]",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5A5E6A]">
              Blantyre, Malawi
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[1.2] tracking-[-0.4px] text-[#20242E] md:text-[38px] md:leading-[46px]">
              Contact Us
            </h2>
            <p className="max-w-[58ch] text-sm leading-[22px] text-[#5A5E6A] sm:text-base sm:leading-[26px]">
              Contact KESO about cleaning or catering services in Blantyre.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:shrink-0">
            {actionLinks.map(({ label, mobileLabel, href, icon: Icon, className, external, mobileOrder }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] focus-visible:ring-offset-2 ${mobileOrder} ${className}`}
              >
                <Icon size={17} aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{mobileLabel || label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article className="order-3 flex flex-col gap-4 rounded-md border border-[#E0E2E6] bg-white p-5 shadow-sm sm:p-6 lg:order-1">
            <h3 className="hidden font-[Manrope] text-[20px] font-semibold leading-7 text-[#20242E] lg:block">
              Direct Contact &amp; Hours
            </h3>

            <div className="hidden lg:block">
              <h4 className="text-sm font-semibold text-[#20242E]">
                Phone &amp; WhatsApp
              </h4>
              <a
                href="tel:+265885706875"
                className="mt-1 inline-block text-sm leading-6 text-[#5A5E6A] hover:text-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
              >
                +265 885 706 875
              </a>
              <a
                href="https://wa.me/265885706875"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#136F34] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
              >
                <MessageCircle size={15} aria-hidden="true" />
                Message on WhatsApp
              </a>
            </div>

            <div className="hidden lg:block">
              <h4 className="text-sm font-semibold text-[#20242E]">Email</h4>
              <a
                href="mailto:Solomonmagawat6@gmail.com"
                className="mt-1 inline-block break-all text-sm leading-6 text-[#5A5E6A] hover:text-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
              >
                Solomonmagawat6@gmail.com
              </a>
            </div>

            <div className="border-t border-[#E0E2E6] pt-4">
              <h4 className="text-sm font-semibold text-[#20242E]">
                Business Hours
              </h4>
              <p className="mt-1 text-sm leading-[22px] text-[#5A5E6A]">
                Monday–Friday: 8:00 AM–5:00 PM
              </p>
              <p className="text-sm leading-[22px] text-[#5A5E6A]">
                Saturday–Sunday: Closed
              </p>
            </div>
          </article>

          {locations.map((location, index) => (
            <article
              key={location.name}
              className={`${index === 0 ? "order-1 lg:order-2" : "order-2 lg:order-3"} flex min-h-full flex-col justify-between gap-6 rounded-md border border-[#E0E2E6] bg-white p-5 shadow-sm sm:p-6`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
                  {location.name}
                </div>
                <h3 className="font-[Manrope] text-[22px] font-semibold leading-[30px] tracking-[-0.2px] text-[#20242E]">
                  {location.area}
                </h3>
                <p className="text-sm leading-6 text-[#5A5E6A]">
                  {location.address}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
