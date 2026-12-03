
import {
  ArrowRight,
  Briefcase,
  Heart,
  Package,
  PartyPopper,
  Utensils,
} from "lucide-react";
import cateringServicesImage from "../assets/catering_services.png";

const cateringServices = [
  {
    icon: Utensils,
    title: "Buffet Arrangements",
    text: "Well-presented buffet stations for conferences and gatherings.",
  },
  {
    icon: Package,
    title: "Packed Meals",
    text: "Prepared individual meal boxes for workshops, field teams and groups.",
  },
  {
    icon: Briefcase,
    title: "Office Meal Deliveries",
    text: "Workplace lunch and meeting catering delivered to offices.",
  },
  {
    icon: PartyPopper,
    title: "Party Meal Catering",
    text: "Meal catering for birthdays, family celebrations and private functions.",
  },
  {
    icon: Heart,
    title: "Wedding Meal Catering",
    text: "Meal catering for wedding celebrations and receptions.",
  },
];

export default function Catering() {
  return (
    <section id="catering" className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-8">
        <ul className="order-2 divide-y divide-[#C9CCD3] border-t border-[#C9CCD3] lg:order-1 lg:col-span-7">
          {cateringServices.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex items-start justify-between gap-4 py-4 lg:gap-8 lg:py-6"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E] lg:text-[22px] lg:leading-[30px]">
                  {title}
                </h3>
                <p className="text-sm leading-[22px] text-[#5A5E6A] lg:text-base lg:leading-[26px]">
                  {text}
                </p>
              </div>
              <Icon
                size={20}
                aria-hidden="true"
                className="mt-1 shrink-0 text-[#D1A010]"
              />
            </li>
          ))}
        </ul>

        <div className="order-1 flex flex-col items-start gap-6 lg:order-2 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
              Division 02
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              Catering Services
            </h2>
            <p className="mt-1 max-w-[55ch] text-base leading-[26px] text-[#5A5E6A]">
              Thoughtfully prepared catering solutions for professional
              gatherings and memorable occasions.
            </p>
          </div>

          <div className="w-full md:max-w-md md:self-center lg:max-w-none lg:self-start">
            <img
              src={cateringServicesImage}
              alt="KESO catering team serving food at an event"
              className="aspect-[7/8] w-full rounded-md object-cover"
            />
          </div>

          <a
            href="#quote"
            className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[#F9BC06] pb-1 text-[15px] font-semibold text-[#20242E] transition-colors hover:text-[#8A6800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
          >
            Request a Catering Quote <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
