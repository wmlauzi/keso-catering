import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

const inputClass =
  "min-h-12 w-full rounded-sm border border-[#C9CCD3] bg-white px-4 py-3 text-sm text-[#20242E] placeholder:text-[#70747D] focus-visible:border-[#20242E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9BC06]";

const labelClass = "flex flex-col gap-2 text-sm font-semibold text-[#20242E]";

function getWhatsAppMessage(details, service) {
  const clean = (value) => String(value ?? "").trim();
  const lines = [
    "Hello KESO, I would like to request a quotation.",
    "",
    "*Quotation Enquiry*",
    `Name: ${clean(details.name)}`,
    `Phone: ${clean(details.phone)}`,
    `Service: ${service}`,
    `Location: ${clean(details.location)}`,
  ];

  if (clean(details.date)) {
    lines.push(`Preferred date: ${clean(details.date)}`);
  }

  if (service === "Cleaning") {
    if (clean(details.propertyType)) {
      lines.push(`Property type: ${clean(details.propertyType)}`);
    }
    if (clean(details.propertySize)) {
      lines.push(`Approximate property size: ${clean(details.propertySize)}`);
    }
  } else {
    if (clean(details.eventType)) {
      lines.push(`Event type: ${clean(details.eventType)}`);
    }
    if (clean(details.guests)) {
      lines.push(`Estimated number of guests: ${clean(details.guests)}`);
    }
  }

  lines.push("", `Project description: ${clean(details.description)}`);
  return lines.join("\n");
}

export default function QuoteForm() {
  const [service, setService] = useState("Cleaning");
  const [formFeedback, setFormFeedback] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const requiredFields = [
      ["name", "Please enter your name."],
      ["phone", "Please enter your phone number."],
      ["location", "Please enter the service location."],
      ["description", "Please describe the project."],
    ];

    requiredFields.forEach(([name, message]) => {
      const field = form.elements.namedItem(name);
      field.setCustomValidity(field.value.trim() ? "" : message);
    });

    if (!form.reportValidity()) {
      setFormFeedback("Please complete the required fields before continuing.");
      return;
    }

    const details = Object.fromEntries(new FormData(form).entries());
    const message = getWhatsAppMessage(details, service);
    const whatsappUrl = `https://wa.me/265885706875?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleFormChange(event) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      event.target.setCustomValidity("");
    }
    setFormFeedback("");
  }

  return (
    <section id="quote" className="bg-[#E8EAEE] px-5 py-16 lg:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="flex flex-col gap-4 lg:pr-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5A5E6A]">
            Enquiries &amp; Quotations
          </p>
          <h2 className="font-[Manrope] text-[32px] font-bold leading-[1.15] tracking-[-0.7px] text-[#20242E] md:text-[40px]">
            Let&apos;s Discuss Your Next Project.
          </h2>
          <p className="max-w-[52ch] text-base leading-7 text-[#5A5E6A]">
            Tell us what you need, and our team will get back to you with a
            quotation.
          </p>

          <ul className="mt-2 flex flex-col gap-4 border-t border-[#C9CCD3] pt-5 text-sm leading-6 text-[#20242E]">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-[#D1A010]" size={17} aria-hidden="true" />
              Cleaning and catering enquiries in one form
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-[#D1A010]" size={17} aria-hidden="true" />
              Share your location, timing and service details
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-[#D1A010]" size={17} aria-hidden="true" />
              Review your prepared message before sending it
            </li>
          </ul>

          <div className="mt-2">
            <p className="text-sm font-semibold text-[#20242E]">
              Prefer to start with a chat?
            </p>
            <a
              href="https://wa.me/265885706875"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#1FAD53] px-5 py-3 text-sm font-semibold text-[#002109] transition-colors hover:bg-[#25C76A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat with KESO
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          onInvalid={() =>
            setFormFeedback("Please complete the required fields before continuing.")
          }
          onChange={handleFormChange}
          className="flex flex-col gap-5 rounded-md border border-[#D8DAE0] bg-white p-5 shadow-sm sm:p-7 lg:p-8"
        >
          <p className="text-xs leading-5 text-[#5A5E6A]">
            <span className="font-semibold text-[#A03B32]">*</span> Required
            fields. Service-specific details are optional.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <label className={labelClass} htmlFor="quote-name">
              Customer Name <span className="text-[#A03B32]">*</span>
              <input
                id="quote-name"
                name="name"
                autoComplete="name"
                required
                className={inputClass}
                placeholder="Your full name"
              />
            </label>

            <label className={labelClass} htmlFor="quote-phone">
              Phone Number <span className="text-[#A03B32]">*</span>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                className={inputClass}
                placeholder="+265 885 706 875"
              />
            </label>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-[#20242E]">
              Service Required <span className="text-[#A03B32]">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {["Cleaning", "Catering"].map((option) => (
                <label
                  key={option}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-[#F9BC06] ${
                    service === option
                      ? "border-[#20242E] bg-[#F5F5F2]"
                      : "border-[#C9CCD3] bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="service"
                    value={option}
                    checked={service === option}
                    onChange={() => setService(option)}
                    required
                    className="h-4 w-4 accent-[#20242E]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          {service === "Cleaning" ? (
            <div className="grid gap-4 md:grid-cols-2">
              <label className={labelClass} htmlFor="quote-property-type">
                Property Type
                <select
                  id="quote-property-type"
                  name="propertyType"
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="">Select property type</option>
                  <option>Residential Home</option>
                  <option>Office / Commercial</option>
                  <option>Apartment / Tenancy</option>
                  <option>Garden / Compound</option>
                </select>
              </label>

              <label className={labelClass} htmlFor="quote-property-size">
                Approximate Property Size
                <input
                  id="quote-property-size"
                  name="propertySize"
                  className={inputClass}
                  placeholder="e.g. 3-bedroom house"
                />
              </label>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <label className={labelClass} htmlFor="quote-event-type">
                Event Type
                <select
                  id="quote-event-type"
                  name="eventType"
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="">Select event type</option>
                  <option>Office Meeting / Workshop</option>
                  <option>Party / Celebration</option>
                  <option>Wedding Reception</option>
                  <option>Packed Meal Order</option>
                  <option>Other</option>
                </select>
              </label>

              <label className={labelClass} htmlFor="quote-guests">
                Estimated Number of Guests
                <input
                  id="quote-guests"
                  name="guests"
                  type="number"
                  min="1"
                  className={inputClass}
                  placeholder="e.g. 50"
                />
              </label>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <label className={labelClass} htmlFor="quote-location">
              Service Location <span className="text-[#A03B32]">*</span>
              <input
                id="quote-location"
                name="location"
                autoComplete="address-level2"
                required
                className={inputClass}
                placeholder="Area in Blantyre"
              />
            </label>

            <label className={labelClass} htmlFor="quote-date">
              Preferred Date <span className="font-normal text-[#5A5E6A]">(optional)</span>
              <input
                id="quote-date"
                name="date"
                type="date"
                className={inputClass}
              />
            </label>
          </div>

          <label className={labelClass} htmlFor="quote-description">
            Project Description <span className="text-[#A03B32]">*</span>
            <textarea
              id="quote-description"
              name="description"
              rows="4"
              required
              className={`${inputClass} min-h-28 resize-y`}
              placeholder="Tell us about your cleaning or catering requirements..."
            />
          </label>

          <div className="flex flex-col gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#1FAD53] px-4 py-3 text-center text-sm font-semibold text-[#002109] transition-colors hover:bg-[#25C76A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20242E] focus-visible:ring-offset-2"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Review &amp; Send via WhatsApp
            </button>
            <p className="text-center text-xs leading-5 text-[#5A5E6A]">
              This prepares an enquiry in WhatsApp. Review the message there
              and tap Send to contact KESO.
            </p>
            {formFeedback && (
              <p className="text-sm font-medium text-[#A03B32]" role="alert">
                {formFeedback}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
