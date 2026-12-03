
import { ArrowRight, Building2, Home, KeyRound, Sofa, Trees } from "lucide-react";
import cleaningServicesImage from "../assets/cleaning_services.png";

const cleaningServices = [
  { icon: Home, title: "Housekeeping", text: "Reliable cleaning support to keep your home fresh, neat and comfortable." },
  { icon: Building2, title: "Office Cleaning", text: "Clean and presentable workspaces for businesses and organisations." },
  { icon: Trees, title: "Expert Gardening", text: "Care and maintenance to keep outdoor spaces tidy and welcoming." },
  { icon: Sofa, title: "Fabric and Upholstery Cleaning", text: "Cleaning for mattresses, sofas, rugs and other household fabrics." },
  { icon: KeyRound, title: "End-of-Tenancy Cleaning", text: "Thorough property cleaning when moving out or preparing a space for new occupants." },
];

export default function Cleaning() {
  return (
    <section id="cleaning" className="bg-white px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
              Division 01
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              Cleaning Services
            </h2>
            <p className="mt-1 max-w-[55ch] text-base leading-[26px] text-[#5A5E6A]">
              Reliable cleaning solutions that help create clean, comfortable
              and welcoming spaces.
            </p>
          </div>

          <div className="w-full md:max-w-md md:self-center lg:max-w-none lg:self-start">
            <img
              src={cleaningServicesImage}
              alt="KESO cleaning team providing professional office cleaning"
              className="aspect-[7/8] w-full rounded-md object-cover"
            />
          </div>

          <a
            href="#quote"
            className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[#F9BC06] pb-1 text-[15px] font-semibold text-[#20242E] transition-colors hover:text-[#8A6800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]"
          >
            Request a Cleaning Quote <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <ul className="divide-y divide-[#E0E2E6] border-t border-[#C9CCD3] lg:col-span-7">
          {cleaningServices.map(({ icon: Icon, title, text }) => (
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
      </div>
    </section>
  );
}
