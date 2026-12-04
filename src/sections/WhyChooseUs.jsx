const reasons = [
  {
    number: "01",
    title: "Malawian-owned",
    text: "KESO is a local company established in 2023 and based in Blantyre.",
  },
  {
    number: "02",
    title: "Two Service Divisions",
    text: "Cleaning and catering services are available through one KESO business.",
  },
  {
    number: "03",
    title: "For Homes, Businesses and Events",
    text: "Cleaning for homes and offices, with catering for meetings and occasions.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="bg-[#20242E] px-5 py-16 text-white lg:px-12 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="flex flex-col gap-3 border-b border-[#3B3F48] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:pb-8">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F9BC06]">
              The KESO Difference
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-white md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              Why Choose Us
            </h2>
          </div>
          <p className="max-w-[52ch] text-sm leading-[22px] text-[#C9CCD3] sm:text-base sm:leading-[26px]">
            A Malawian-owned company providing cleaning and catering services
            in Blantyre.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {reasons.map(({ number, title, text }) => (
            <article
              key={number}
              className="flex flex-col gap-3 border-t border-[#F9BC06]/70 pt-4 lg:pt-5"
            >
              <span className="font-[Manrope] text-sm font-semibold text-[#F9BC06]">
                {number}
              </span>
              <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-white lg:text-[20px] lg:leading-7">
                {title}
              </h3>
              <p className="max-w-[42ch] text-sm leading-[22px] text-[#C9CCD3]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
