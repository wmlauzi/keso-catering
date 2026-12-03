import kesoTeamImage from "../assets/Keso-team.png";

const coreValues = [
  "Professionalism",
  "Time Management",
  "Respect and Oneness",
  "Creativity and Innovation",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:gap-10 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:items-center lg:gap-10">
          <div className="md:col-span-7">
            <img
              src={kesoTeamImage}
              alt="KESO team in uniform with cleaning equipment"
              className="h-auto w-full rounded-lg object-contain"
            />
          </div>

          <div className="max-w-3xl md:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
              Established 2023 · Blantyre, Malawi
            </p>
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              About KESO
            </h2>
            <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E] lg:text-[22px] lg:leading-[30px]">
              The People Behind KESO
            </h3>
            <p className="text-base leading-[26px] text-[#5A5E6A] lg:text-lg lg:leading-7">
              KESO CLEANERS &amp; CATERING SERVICES is a Malawian-owned company
              established in 2023. We provide professional cleaning and
              catering services in Blantyre, Malawi. As a team-focused company,
              we work to understand customers&apos; needs and meet their
              requirements through satisfactory service.
            </p>
          </div>
          </div>
        </div>

        <div className="grid gap-6 border-t border-[#E0E2E6] pt-6 lg:grid-cols-3 lg:gap-8 lg:pt-8">
          <article className="flex flex-col gap-2">
            <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E] lg:text-[22px] lg:leading-[30px]">
              Our Mission
            </h3>
            <p className="text-sm leading-[22px] text-[#5A5E6A] lg:text-base lg:leading-[26px]">
              To understand customers&apos; needs, meet their requirements and
              build long-lasting relationships through satisfactory service.
            </p>
          </article>

          <article className="flex flex-col gap-2">
            <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E] lg:text-[22px] lg:leading-[30px]">
              Our Vision
            </h3>
            <p className="text-sm leading-[22px] text-[#5A5E6A] lg:text-base lg:leading-[26px]">
              To become a trusted provider of quality cleaning and catering
              services, creating lasting value for customers and communities.
            </p>
          </article>

          <article className="flex flex-col gap-3">
            <h3 className="font-[Manrope] text-lg font-semibold leading-[26px] tracking-[-0.2px] text-[#20242E] lg:text-[22px] lg:leading-[30px]">
              Core Values
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-1">
              {coreValues.map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-2 text-sm leading-[22px] text-[#5A5E6A] lg:text-base lg:leading-[26px]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F9BC06]"
                  />
                  {value}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
