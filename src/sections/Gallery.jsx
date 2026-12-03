import { useState } from "react";
import {
  Package,
  Sofa,
  Sparkles,
  Trees,
  Utensils,
} from "lucide-react";

const categories = ["All", "Cleaning", "Catering"];

const galleryItems = [
  {
    id: "cleaning-services",
    category: "Cleaning",
    title: "Cleaning Services",
    icon: Sparkles,
  },
  {
    id: "catering-services",
    category: "Catering",
    title: "Catering Services",
    icon: Utensils,
  },
  {
    id: "upholstery-cleaning",
    category: "Cleaning",
    title: "Fabric and Upholstery Cleaning",
    icon: Sofa,
  },
  {
    id: "buffet-arrangements",
    category: "Catering",
    title: "Buffet Arrangements",
    icon: Utensils,
  },
  {
    id: "expert-gardening",
    category: "Cleaning",
    title: "Expert Gardening",
    icon: Trees,
  },
  {
    id: "packed-meals",
    category: "Catering",
    title: "Packed Meals",
    icon: Package,
  },
];

export default function Gallery() {
  const [active, setActive] = useState("All");

  const visibleItems =
    active === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  return (
    <section id="gallery" className="bg-[#E8EAEE] py-16 lg:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 lg:gap-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-[Manrope] text-[28px] font-bold leading-[34px] tracking-[-0.4px] text-[#20242E] md:text-[34px] md:leading-[42px] lg:text-[38px] lg:leading-[46px] lg:tracking-[-0.75px]">
              Our Work
            </h2>
            <p className="text-base leading-[26px] text-[#5A5E6A]">
              A glimpse of our cleaning and catering services.
            </p>
          </div>

          <div
            role="group"
            aria-label="Gallery categories"
            className="grid grid-cols-3 gap-1.5 sm:flex sm:gap-2"
          >
            {categories.map((category) => {
              const isActive = active === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-11 items-center justify-center rounded-sm px-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06] sm:px-5 sm:text-[15px] ${
                    isActive
                      ? "bg-[#20242E] text-white"
                      : "bg-[#E8EAEE] text-[#5A5E6A] hover:text-[#20242E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 md:gap-4"
        >
          {visibleItems.map(({ id, category, title, icon: Icon }) => (
            <article
              key={id}
              className="flex min-h-32 flex-col justify-between gap-5 rounded-md border border-[#D8DAE0] bg-white p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5E6A]">
                  {category}
                </span>
                <Icon size={19} className="text-[#D1A010]" aria-hidden="true" />
              </div>
              <h3 className="font-[Manrope] text-base font-semibold leading-6 text-[#20242E] sm:text-lg">
                {title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
