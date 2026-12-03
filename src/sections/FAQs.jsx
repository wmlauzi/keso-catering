
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What cleaning services does KESO offer?",
    answer:
      "KESO offers housekeeping, office cleaning, expert gardening, fabric and upholstery cleaning, and end-of-tenancy cleaning.",
  },
  {
    question: "What catering services does KESO offer?",
    answer:
      "KESO offers buffet arrangements, packed meals, office meal deliveries, party meal catering, and wedding meal catering.",
  },
  {
    question: "Where does KESO operate?",
    answer:
      "KESO operates in Blantyre, Malawi. The head office is along Chirimba Road, opposite Mlombwa CCAP, and the branch is in Chilobwe, next to Anglican Church.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Complete the Request a Quote form to prepare an enquiry in WhatsApp. Review the message and send it to contact KESO. You can also call or email the team directly.",
  },
  {
    question: "How far in advance should I book?",
    answer: "We recommend booking at least one week in advance.",
  },
  {
    question: "Does KESO accept urgent requests?",
    answer: "Urgent enquiries are accepted, subject to availability.",
  },
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="bg-white px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
        <div className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5A5E6A]">
            Common Questions
          </p>
          <h2 className="font-[Manrope] text-[28px] font-bold leading-[1.2] tracking-[-0.4px] text-[#20242E] md:text-[38px] md:leading-[46px]">
            Frequently Asked Questions
          </h2>
          <p className="text-base leading-[26px] text-[#5A5E6A]">
            Clear answers on cleaning and catering services, service coverage,
            bookings, and quotations in Blantyre.
          </p>
        </div>

        <div className="divide-y divide-[#E0E2E6] border-y border-[#E0E2E6]">
          {questions.map((item, index) => (
            <article key={item.question}>
              <button
                id={`faq-question-${index}`}
                type="button"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? -1 : index)
                }
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-[Manrope] text-base font-semibold leading-[26px] text-[#20242E] transition-colors hover:text-[#5A5E6A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F9BC06] md:text-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`shrink-0 text-[#5A5E6A] transition-transform duration-150 motion-reduce:transition-none ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                  size={20}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                hidden={activeIndex !== index}
                className="pb-4 pr-8"
              >
                <p className="text-sm leading-[22px] text-[#5A5E6A] md:text-base md:leading-[26px]">
                  {item.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
