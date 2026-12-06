import { ArrowRight } from "lucide-react";
import cleaning1 from "../assets/cleaning-1.jpg";
import cleaning2 from "../assets/cleaning-2.jpg";
import cleaning3 from "../assets/cleaning-3.jpg";

const serviceDivisions = [
  {
    id: "cleaning",
    number: "01",
    name: "Cleaning Services",
    description:
      "Reliable cleaning solutions that help create clean, comfortable and welcoming spaces.",
    images: [
      {
        src: cleaning1,
        width: 1536,
        height: 2048,
        alt: "Professional cleaner carrying out housekeeping duties",
        label: "Housekeeping",
      },
      {
        src: cleaning2,
        width: 2048,
        height: 1536,
        alt: "Cleaning equipment prepared for a professional cleaning job",
        label: "Cleaning Equipment",
      },
      {
        src: cleaning3,
        width: 1536,
        height: 2048,
        alt: "Professional cleaning of an indoor space",
        label: "Deep Cleaning",
      },
    ],
    services: [
      {
        title: "Housekeeping",
        description:
          "Consistent, thorough home care tailored to your household routine and living standards.",
      },
      {
        title: "Office Cleaning",
        description:
          "Dependable workspace, reception, and boardroom upkeep for businesses in Blantyre.",
      },
      {
        title: "Expert Gardening",
        description:
          "Lawn care, hedge trimming, and outdoor compound maintenance that keeps grounds welcoming.",
      },
      {
        title: "Fabric and Upholstery Cleaning",
        description:
          "Deep cleaning for mattresses, sofas and rugs to restore freshness and hygiene.",
      },
      {
        title: "End-of-Tenancy Cleaning",
        description:
          "Detailed move-in and move-out property preparation for landlords, tenants, and property managers.",
      },
    ],
  },
  {
    id: "catering",
    number: "02",
    name: "Catering Services",
    description:
      "Thoughtfully prepared catering solutions for professional gatherings and memorable occasions.",
    services: [
      {
        title: "Buffet Arrangements",
        description:
          "Well-presented buffet stations designed for smooth guest flow at conferences and gatherings.",
      },
      {
        title: "Packed Meals",
        description:
          "Hygienically portioned individual meal boxes for workshops, field teams, and training days.",
      },
      {
        title: "Office Meal Deliveries",
        description:
          "Workplace lunch and meeting catering delivered to offices across Blantyre.",
      },
      {
        title: "Party Meal Catering",
        description:
          "Thoughtfully prepared menus for birthdays, family celebrations, and private functions.",
      },
      {
        title: "Wedding Meal Catering",
        description:
          "Reception dining and attentive service for wedding celebrations.",
      },
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
            Cleaning and Catering
          </p>
          <h2 className="mt-2 font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
            Our Services
          </h2>
          <p className="mt-3 max-w-[62ch] text-base leading-[26px] text-[#5A5E6A]">
            Professional cleaning and catering services for homes, businesses
            and events in Blantyre.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {serviceDivisions.map((division) => (
            <article
              key={division.id}
              id={division.id}
              aria-labelledby={`${division.id}-heading`}
              className="scroll-mt-24 flex flex-col border border-[#D8DAE0] bg-white p-5 shadow-sm sm:p-7 lg:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E0E2E6] pb-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8A6800]">
                    Division {division.number}
                  </p>
                  <h3
                    id={`${division.id}-heading`}
                    className="mt-2 font-[Manrope] text-[22px] font-bold leading-7 tracking-[-0.35px] text-[#20242E] md:text-[26px] md:leading-8"
                  >
                    {division.name}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-[22px] text-[#5A5E6A] sm:text-base sm:leading-[26px]">
                    {division.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="font-[Manrope] text-3xl font-semibold leading-none text-[#D1A010]/70"
                >
                  {division.number}
                </span>
              </div>

              {division.images && (
                <div className="my-6 grid grid-cols-3 gap-2 sm:gap-3">
                  {division.images.map((image) => (
                    <figure key={image.label} className="min-w-0">
                      <div className="service-image-frame aspect-[4/3] overflow-hidden bg-[#E8EAEE]">
                        <img
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      <figcaption className="mt-2 text-[11px] font-medium leading-4 text-[#5A5E6A] sm:text-xs">
                        {image.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <ul className="flex-1 divide-y divide-[#E0E2E6]">
                {division.services.map((service) => (
                  <li key={service.title} className="py-4">
                    <h4 className="font-[Manrope] text-base font-semibold leading-6 text-[#20242E]">
                      {service.title}
                    </h4>
                    <p className="mt-1 text-sm leading-[22px] text-[#5A5E6A]">
                      {service.description}
                    </p>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/265885706875?text=${encodeURIComponent(`Hello KESO Cleaning & Catering, I am interested in your ${division.name.toLowerCase()}. Please share more information and a quotation.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 w-fit items-center gap-2 border-b-2 border-[#F9BC06] pb-1 text-[15px] font-semibold text-[#20242E] transition-colors hover:text-[#8A6800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
              >
                Enquire about {division.name.replace(" Services", "")}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
