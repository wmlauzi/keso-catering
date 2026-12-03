
import { ArrowRight, Sparkles, Utensils } from "lucide-react";

const services = [
  {
    title: "Cleaning Services",
    description:
      "Professional cleaning solutions for homes, offices and properties.",
    icon: Sparkles,
    href: "#cleaning",
  },
  {
    title: "Catering Services",
    description:
      "Quality catering solutions for meetings, celebrations and special occasions.",
    icon: Utensils,
    href: "#catering",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
            Our Divisions
          </p>
          <h2 className="mt-2 font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
            Professional Services. One Trusted Company.
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-[26px] text-[#5A5E6A]">
            KESO brings together professional cleaning and catering services
            for homes, businesses and special occasions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map(({ title, description, icon: Icon, href }) => (
            <article
              key={title}
              className="flex h-full flex-col rounded-md border border-[#E0E2E6] bg-white p-6 shadow-sm lg:p-8"
            >
              <Icon size={24} className="mb-5 text-[#D1A010]" aria-hidden="true" />
              <h3 className="font-[Manrope] text-[22px] font-semibold leading-7 tracking-[-0.35px] text-[#20242E]">
                KESO {title}
              </h3>
              <p className="mt-2 flex-1 text-base leading-[26px] text-[#5A5E6A]">
                {description}
              </p>
              <div className="mt-6 border-t border-[#E0E2E6] pt-4">
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[#20242E] transition-colors hover:text-[#8A6800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
                >
                  Explore Services <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
