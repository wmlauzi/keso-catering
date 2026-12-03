const standards = [
  {
    title: "Professionalism",
    description:
      "A respectful, considered approach to every cleaning and catering enquiry.",
  },
  {
    title: "Hygiene and Cleanliness",
    description:
      "Clean, hygienic practices are central to the services KESO provides.",
  },
  {
    title: "Attention to Detail",
    description:
      "Careful attention to the details that shape clean spaces and well-presented meals.",
  },
  {
    title: "Reliability",
    description:
      "Clear communication about your requirements, timing and service arrangements.",
  },
  {
    title: "Quality Service Delivery",
    description:
      "Understanding customer needs and working toward satisfactory results.",
  },
];

export default function ServiceStandards() {
  return (
    <section
      id="standards"
      className="bg-white px-5 py-16 lg:px-12 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
            The KESO Standard
          </p>
          <h2 className="mt-2 font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
            Our Service Standards
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-[26px] text-[#5A5E6A]">
            The principles that guide KESO&apos;s cleaning and catering
            services.
          </p>
        </div>

        <ol className="grid gap-0 border-t border-[#C9CCD3] sm:grid-cols-2 lg:grid-cols-5">
          {standards.map(({ title, description }, index) => (
            <li
              key={title}
              className="flex flex-col gap-3 border-b border-[#C9CCD3] py-5 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className="font-[Manrope] text-sm font-semibold text-[#8A6800]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E]">
                {title}
              </h3>
              <p className="text-sm leading-[22px] text-[#5A5E6A]">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
