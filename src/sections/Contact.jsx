import { Mail, MessageCircle, Phone } from "lucide-react";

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
    href: "https://wa.me/265885706875?text=Hello%20KESO%20Cleaning%20%26%20Catering%2C%20I%20found%20your%20website%20and%20would%20like%20to%20enquire%20about%20your%20services.",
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
            let&apos;s discuss how we can help.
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
                  className="group flex min-h-16 items-center gap-4 py-5 first:pt-0 last:pb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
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
          </div>

          <aside className="flex flex-col justify-center border-t border-[#C9CCD3] pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
              Our Location
            </p>
            <h3 className="mt-3 font-[Manrope] text-2xl font-bold text-[#20242E]">
              Blantyre, Malawi
            </h3>
            <p className="mt-3 max-w-[42ch] text-sm leading-6 text-[#5A5E6A]">
              Contact our team by phone, WhatsApp or email to discuss your
              cleaning or catering requirements and arrange service details.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
