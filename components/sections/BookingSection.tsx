"use client";

import * as React from "react";
import { format, isBefore, startOfDay } from "date-fns";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CalendarIcon } from "lucide-react";
import { cn } from "cn";
import { useBookingSelection } from "@/components/booking-selection-context";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface FieldErrors {
  name?: string;
  phone?: string;
  date?: string;
  city?: string;
}

interface ConfirmationState {
  firstName: string;
  eventType: string;
  dateLabel: string;
  city: string;
  whatsappUrl: string;
}

function validatePhoneTenDigits(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return true;
  if (digits.length === 12 && digits.startsWith("91")) return true;
  return false;
}

export function BookingSection() {
  const { selectedSuite, selectedService, clearSelection } =
    useBookingSelection();

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [city, setCity] = React.useState("");
  const [eventTypeOverride, setEventTypeOverride] = React.useState<{
    selectionKey: string | null;
    value: string;
  } | null>(null);
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [today, setToday] = React.useState<Date | undefined>(undefined);
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [confirmation, setConfirmation] =
    React.useState<ConfirmationState | null>(null);

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const headingRef = React.useRef<HTMLHeadingElement | null>(null);
  const formRef = React.useRef<HTMLFormElement | null>(null);
  const nameInputRef = React.useRef<HTMLInputElement | null>(null);
  const phoneInputRef = React.useRef<HTMLInputElement | null>(null);
  const dateTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const cityInputRef = React.useRef<HTMLInputElement | null>(null);

  const currentSelectionKey = selectedSuite
    ? `suite:${selectedSuite.numeral}:${selectedSuite.name}`
    : selectedService
      ? `service:${selectedService.numeral}:${selectedService.title}`
      : null;
  const activeSelection = selectedSuite ?? selectedService;
  const activeLabel = selectedSuite
    ? selectedSuite.name
    : selectedService
      ? selectedService.title
      : null;
  const eventType =
    eventTypeOverride && eventTypeOverride.selectionKey === currentSelectionKey
      ? eventTypeOverride.value
      : (activeSelection?.functionValue ?? "Bridal");
  const displayedMessage =
    message !== ""
      ? message
      : selectedSuite
        ? `Selected suite: ${selectedSuite.numeral} ${selectedSuite.name} (From ${selectedSuite.samplePrice})`
        : selectedService
          ? `Selected service: ${selectedService.numeral}. ${selectedService.title} (${selectedService.duration})`
          : "";

  const formattedDate = date ? format(date, "EEEE, d MMMM yyyy") : null;
  const liveDateSummary =
    activeLabel && formattedDate
      ? `${activeLabel} · ${formattedDate}`
      : activeLabel
        ? `${activeLabel} · Choose a date`
        : (formattedDate ?? "Choose a date");

  // Line-by-line heading mask reveal + 0.06s staggered form fields (none under reduced motion)
  React.useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      split = SplitText.create(heading, {
        type: "lines",
        mask: "lines",
      });

      gsap.from(split.lines, {
        yPercent: 105,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        onComplete: () => {
          if (split?.isSplit) split.revert();
        },
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      const fields = section.querySelectorAll<HTMLElement>("[data-book-field]");
      if (fields.length > 0) {
        gsap.from(fields, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      if (split?.isSplit) split.revert();
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const today = startOfDay(new Date());

    if (!name.trim()) {
      nextErrors.name = "Please share your name so we know who to greet.";
    }
    if (!validatePhoneTenDigits(phone)) {
      nextErrors.phone =
        "Please enter a 10-digit mobile number (with or without +91).";
    }
    if (!date) {
      nextErrors.date = "Please choose your ceremony or event date.";
    } else if (isBefore(startOfDay(date), today)) {
      nextErrors.date = "Please choose today or an upcoming date.";
    }
    if (!city.trim()) {
      nextErrors.city = "Please add your event city or venue.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameInputRef.current?.focus();
      else if (nextErrors.phone) phoneInputRef.current?.focus();
      else if (nextErrors.date) dateTriggerRef.current?.focus();
      else if (nextErrors.city) cityInputRef.current?.focus();
      return;
    }

    setErrors({});
    const cleanName = name.trim();
    const firstName = cleanName.split(/\s+/)[0] || cleanName;
    const cleanCity = city.trim();
    const dateLine = format(date!, "EEEE, d MMMM yyyy");

    const lines = [
      `Hello ${siteConfig.brand.name} ${siteConfig.brand.tagline},`,
      `I would like to enquire for bridal makeup.`,
      ``,
      ...(activeLabel ? [`Preferred Option: ${activeLabel}`] : []),
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
      `Event Date: ${dateLine}`,
      `Event City / Venue: ${cleanCity}`,
      `Event Type: ${eventType}`,
      ...(displayedMessage.trim()
        ? [`Notes: ${displayedMessage.trim()}`]
        : []),
    ];

    const whatsappUrl = `https://wa.me/${siteConfig.booking.whatsappNumberE164}?text=${encodeURIComponent(lines.join("\n"))}`;

    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setConfirmation({
      firstName,
      eventType,
      dateLabel: dateLine,
      city: cleanCity,
      whatsappUrl,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setName("");
    setPhone("");
    setCity("");
    setDate(undefined);
    setMessage("");
    setErrors({});
  };

  return (
    <section
      ref={sectionRef}
      id="book"
      aria-labelledby="book-heading"
      className="surface-aubergine neha-section relative overflow-hidden"
    >
      <div className="neha-container relative z-10 space-y-12">
        {/* Section label only */}
        <div className="border-b border-champagne/30 pb-4">
          <p className="type-detail text-champagne">
            {siteConfig.booking.numeral} · {siteConfig.booking.label}
          </p>
        </div>

        {/* Balanced split columns: aligned top and bottom on desktop */}
        <div className="neha-grid gap-y-12 lg:items-stretch">
          {/* Left column: heading + intro + contact block + live selected date at bottom */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2
                  ref={headingRef}
                  id="book-heading"
                  className="type-h2 text-ivory"
                >
                  {siteConfig.booking.headingLead}{" "}
                  <em className="italic text-champagne">
                    {siteConfig.booking.headingItalic}
                  </em>
                </h2>
                <p className="type-body measure-editorial text-ivory/85">
                  {siteConfig.booking.intro}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-5 border-t border-champagne/30 pt-6 text-sm sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <dt className="type-detail text-champagne">
                    WhatsApp / Phone
                  </dt>
                  <dd className="mt-1 text-ivory/90">
                    <a
                      href={`tel:+${siteConfig.booking.whatsappNumberE164}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {siteConfig.booking.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-detail text-champagne">Email</dt>
                  <dd className="mt-1 text-ivory/90">
                    <a
                      href={`mailto:${siteConfig.booking.emailDisplay}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {siteConfig.booking.emailDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-detail text-champagne">Studio</dt>
                  <dd className="mt-1 text-ivory/90">
                    {siteConfig.booking.studioAddress}
                  </dd>
                </div>
                <div>
                  <dt className="type-detail text-champagne">Hours</dt>
                  <dd className="mt-1 text-ivory/90">
                    {siteConfig.booking.hours}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-b border-champagne/35 py-5">
              <p className="type-detail text-champagne">Selected Event Date</p>
              <p
                data-testid="live-date-display"
                className="font-bodoni mt-2 text-[clamp(1.55rem,2.5vw,2.3rem)] leading-[1.14] italic text-ivory"
                aria-live="polite"
              >
                {liveDateSummary}
              </p>
            </div>
          </div>

          {/* Right column: hairline form card or quiet inline confirmation */}
          <div className="flex flex-col border border-champagne/35 p-6 sm:p-8 lg:col-start-7 lg:col-span-6">
            {confirmation ? (
              <div
                data-testid="booking-confirmation"
                aria-live="polite"
                className="flex flex-1 flex-col justify-between gap-8 py-2"
              >
                <div className="space-y-4">
                  <p className="type-detail text-champagne">Enquiry Opened</p>
                  <h3 className="font-bodoni text-2xl leading-snug italic text-ivory sm:text-3xl">
                    Thank you, {confirmation.firstName}. WhatsApp is open with
                    your details. We reply within a day.
                  </h3>
                  <p className="type-detail border-t border-champagne/30 pt-4 text-ivory/80">
                    {confirmation.eventType} · {confirmation.dateLabel} ·{" "}
                    {confirmation.city}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 border-t border-champagne/30 pt-6">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="type-detail border border-champagne/70 px-5 py-3 text-ivory transition-colors hover:border-champagne hover:bg-champagne/10"
                  >
                    Send another enquiry
                  </button>
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-detail text-champagne underline decoration-champagne/70 underline-offset-4 hover:text-ivory"
                  >
                    Open WhatsApp again →
                  </a>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-1 flex-col justify-between gap-6"
              >
                <div className="space-y-6">
                  {(selectedSuite || selectedService) && (
                    <div
                      data-testid={
                        selectedSuite
                          ? "selected-suite-banner"
                          : "selected-service-banner"
                      }
                      aria-live="polite"
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-champagne/35 pb-3 text-xs text-ivory/90"
                    >
                      <span>
                        {selectedSuite ? (
                          <>
                            Pre-selected suite:{" "}
                            <strong className="font-medium text-champagne">
                              {selectedSuite.numeral} · {selectedSuite.name}
                            </strong>{" "}
                            (From {selectedSuite.samplePrice})
                          </>
                        ) : selectedService ? (
                          <>
                            Pre-selected service:{" "}
                            <strong className="font-medium text-champagne">
                              {selectedService.numeral}. {selectedService.title}
                            </strong>{" "}
                            ({selectedService.duration})
                          </>
                        ) : null}
                      </span>
                      <button
                        type="button"
                        onClick={clearSelection}
                        className="type-detail text-ivory/65 transition-colors hover:text-ivory"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div data-book-field className="space-y-2">
                      <Label htmlFor="book-name" className="text-ivory">
                        {siteConfig.booking.fields.name.label}
                      </Label>
                      <Input
                        ref={nameInputRef}
                        id="book-name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "book-name-error" : undefined
                        }
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name)
                            setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder={siteConfig.booking.fields.name.placeholder}
                        className="text-base text-ivory placeholder:text-ivory/45 aria-[invalid=true]:border-champagne"
                      />
                      {errors.name && (
                        <p
                          id="book-name-error"
                          role="alert"
                          className="mt-1.5 inline-block border-l-2 border-kumkum bg-ivory/95 px-2.5 py-0.5 text-xs leading-snug text-kumkum"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div data-book-field className="space-y-2">
                      <Label htmlFor="book-phone" className="text-ivory">
                        {siteConfig.booking.fields.phone.label}
                      </Label>
                      <Input
                        ref={phoneInputRef}
                        id="book-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "book-phone-error" : undefined
                        }
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder={
                          siteConfig.booking.fields.phone.placeholder
                        }
                        className="text-base text-ivory placeholder:text-ivory/45 aria-[invalid=true]:border-champagne"
                      />
                      {errors.phone && (
                        <p
                          id="book-phone-error"
                          role="alert"
                          className="mt-1.5 inline-block border-l-2 border-kumkum bg-ivory/95 px-2.5 py-0.5 text-xs leading-snug text-kumkum"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div data-book-field className="space-y-2">
                      <Label htmlFor="book-date" className="text-ivory">
                        {siteConfig.booking.fields.date.label}
                      </Label>
                      <Popover
                        open={calendarOpen}
                        onOpenChange={(open) => {
                          setCalendarOpen(open);
                          if (open) setToday(startOfDay(new Date()));
                        }}
                      >
                        <PopoverTrigger
                          render={
                            <Button
                              ref={dateTriggerRef}
                              id="book-date"
                              type="button"
                              variant="outline"
                              aria-invalid={Boolean(errors.date)}
                              aria-describedby={
                                errors.date ? "book-date-error" : undefined
                              }
                              className="w-full justify-between border-input px-3.5 text-left text-base font-normal tracking-normal normal-case text-ivory hover:border-champagne hover:text-ivory aria-[invalid=true]:border-champagne"
                            />
                          }
                        >
                          <span className="truncate">
                            {date
                              ? format(date, "dd MMM yyyy")
                              : siteConfig.booking.fields.date.placeholder}
                          </span>
                          <CalendarIcon className="size-4 shrink-0 text-champagne" />
                        </PopoverTrigger>
                        <PopoverContent
                          align="start"
                          className="w-auto border border-champagne/60 bg-aubergine p-3 text-ivory"
                        >
                          <Calendar
                            mode="single"
                            selected={date}
                            disabled={today ? { before: today } : undefined}
                            className="bg-aubergine text-ivory"
                            classNames={{
                              weekday:
                                "flex-1 text-[11px] font-medium uppercase tracking-[0.15em] text-champagne/80 select-none",
                              button_previous:
                                "size-(--cell-size) p-0 text-ivory hover:bg-ivory/10 hover:text-champagne",
                              button_next:
                                "size-(--cell-size) p-0 text-ivory hover:bg-ivory/10 hover:text-champagne",
                              month_caption:
                                "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size) text-ivory",
                            }}
                            onSelect={(selectedDay) => {
                              setDate(selectedDay);
                              if (errors.date)
                                setErrors((p) => ({ ...p, date: undefined }));
                              if (selectedDay) {
                                setCalendarOpen(false);
                                requestAnimationFrame(() => {
                                  dateTriggerRef.current?.focus();
                                });
                              }
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      {errors.date && (
                        <p
                          id="book-date-error"
                          role="alert"
                          className="mt-1.5 inline-block border-l-2 border-kumkum bg-ivory/95 px-2.5 py-0.5 text-xs leading-snug text-kumkum"
                        >
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div data-book-field className="space-y-2">
                      <Label htmlFor="book-city" className="text-ivory">
                        {siteConfig.booking.fields.city.label}
                      </Label>
                      <Input
                        ref={cityInputRef}
                        id="book-city"
                        name="city"
                        autoComplete="address-level2"
                        value={city}
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={
                          errors.city ? "book-city-error" : undefined
                        }
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city)
                            setErrors((p) => ({ ...p, city: undefined }));
                        }}
                        placeholder={siteConfig.booking.fields.city.placeholder}
                        className="text-base text-ivory placeholder:text-ivory/45 aria-[invalid=true]:border-champagne"
                      />
                      {errors.city && (
                        <p
                          id="book-city-error"
                          role="alert"
                          className="mt-1.5 inline-block border-l-2 border-kumkum bg-ivory/95 px-2.5 py-0.5 text-xs leading-snug text-kumkum"
                        >
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div data-book-field className="space-y-2">
                    <Label htmlFor="book-event-type" className="text-ivory">
                      {siteConfig.booking.fields.functionType.label}
                    </Label>
                    <Select
                      value={eventType}
                      onValueChange={(value) => {
                        if (value) {
                          setEventTypeOverride({
                            selectionKey: currentSelectionKey,
                            value,
                          });
                        }
                      }}
                    >
                      <SelectTrigger
                        id="book-event-type"
                        className="text-base text-ivory [&_svg]:text-champagne"
                      >
                        <SelectValue
                          placeholder={
                            siteConfig.booking.fields.functionType.placeholder
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {siteConfig.booking.fields.functionType.options.map(
                          (opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div data-book-field className="space-y-2">
                    <Label htmlFor="book-notes" className="text-ivory">
                      {siteConfig.booking.fields.message.label}
                    </Label>
                    <Textarea
                      id="book-notes"
                      name="message"
                      value={displayedMessage}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        siteConfig.booking.fields.message.placeholder
                      }
                      className="text-base text-ivory placeholder:text-ivory/45"
                    />
                  </div>
                </div>

                <div data-book-field className="space-y-3 pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className={cn("book-submit-shine w-full")}
                  >
                    {siteConfig.booking.submitLabel}
                  </Button>
                  <p className="text-xs leading-relaxed text-ivory/75">
                    {siteConfig.booking.privacyNote}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
