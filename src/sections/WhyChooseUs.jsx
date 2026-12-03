import {
  Award,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Sparkles,
  UsersRound,
} from "lucide-react";

const reasons = [
  {
    icon: UsersRound,
    title: "Skilled and Talented Personnel",
    text: "Skilled and talented personnel serving KESO's cleaning and catering divisions.",
  },
  {
    icon: CheckCircle2,
    title: "Quality Service Delivery",
    text: "Our mission is to meet customers' requirements through satisfactory service.",
  },
  {
    icon: CircleDollarSign,
    title: "Affordable, Competitive Pricing",
    text: "Affordable and competitive pricing for KESO's services.",
  },
  {
    icon: Award,
    title: "Professionalism and Experience",
    text: "A professional and experienced team.",
  },
  {
    icon: Sparkles,
    title: "Creativity and Attention to Detail",
    text: "Creative service with attention to detail.",
  },
  {
    icon: Building2,
    title: "Two Services, One Company",
    text: "Convenient access to KESO's cleaning and catering services through one company.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#20242E] py-16 text-white lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:gap-10 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-[#2C303B] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:pb-8">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F9BC06]">
              The KESO Standard
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-white md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              Why Choose KESO?
            </h2>
          </div>
          <p className="max-w-md text-base leading-[26px] text-[#C9CCD3]">
            Cleaning and catering services from one company, backed by skilled
            personnel, professional service and competitive pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-8">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="flex flex-col gap-2 border-t border-[#F9BC06]/60 pt-4 lg:gap-1 lg:pt-5"
            >
              <Icon size={21} className="mb-1 text-[#F9BC06]" aria-hidden="true" />
              <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-white">
                {title}
              </h3>
              <p className="hidden text-sm leading-[22px] text-[#C9CCD3] lg:block">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
