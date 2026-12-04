import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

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

const contactMethods = [
  {
    label: "Call us",
    detail: "+265 885 706 875",
    href: "tel:+265885706875",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    detail: "Chat with our team",
    href: "https://wa.me/265885706875?text=Hello%20KESO%20Cleaning%20%26%20Catering%2C%0A%0AI%20found%20your%20website%20and%20I'm%20interested%20in%20your%20services.%20I%20would%20like%20to%20make%20an%20enquiry%20and%20get%20more%20information.%0A%0APlease%20assist%20me.%0A%0AThank%20you.",
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Email",
    detail: "Solomonmagawat6@gmail.com",
    href: "mailto:Solomonmagawat6@gmail.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5A5E6A]">
            Blantyre, Malawi
          </p>
          <h2 className="font-[Manrope] text-[30px] font-bold leading-tight tracking-[-0.6px] text-[#20242E] md:text-[42px]">
            Contact Us
          </h2>
          <p className="mt-4 max-w-[58ch] text-sm leading-6 text-[#5A5E6A] sm:text-base sm:leading-7">
            Have a cleaning or catering requirement? Get in touch with KESO and
            let’s discuss how we can help.
          </p>
        </div>

        <div className="grid gap-12 border-t border-[#C9CCD3] pt-8 md:grid-cols-[1.05fr_0.95fr] md:gap-16 lg:gap-24">
          <div>
            <h3 className="mb-6 font-[Manrope] text-xl font-semibold text-[#20242E]">
              Get in touch
            </h3>

            <div className="divide-y divide-[#C9CCD3]">
              {contactMethods.map(({ label, detail, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-5 first:pt-0 last:pb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#20242E] transition-colors group-hover:bg-[#F9BC06]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#737783]">
                      {label}
                    </span>
                    <span className="mt-1 block break-words text-sm font-semibold text-[#20242E] transition-colors group-hover:text-[#8A6500] sm:text-base">
                      {detail}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 border-t border-[#C9CCD3] pt-6">
              <h3 className="font-[Manrope] text-lg font-semibold text-[#20242E]">
                Business Hours
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm leading-6 text-[#5A5E6A]">
                <p><span className="font-medium text-[#20242E]">Monday–Friday:</span> 8:00 AM–5:00 PM</p>
                <p><span className="font-medium text-[#20242E]">Saturday–Sunday:</span> Closed</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-[Manrope] text-xl font-semibold text-[#20242E]">
              Visit our offices
            </h3>

            <div className="divide-y divide-[#C9CCD3]">
              {locations.map((location) => (
                <article key={location.name} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#737783]">
                    <MapPin size={15} aria-hidden="true" />
                    {location.name}
                  </div>
                  <h4 className="mt-3 font-[Manrope] text-xl font-semibold text-[#20242E]">
                    {location.area}
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#5A5E6A]">
                    {location.address}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
