"use client";

/**
 * TEMPORARY PHASE 1 COMPONENT — DELETE IN PHASE 7 ALONG WITH /app/style-guide/page.tsx
 */
import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon, MenuIcon } from "lucide-react";
import { toast } from "sonner";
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
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/content/site";

interface TypeMetrics {
  width: number;
  heroPx: string;
  h2Px: string;
  h3Px: string;
  bodyPx: string;
  detailPx: string;
}

export function FluidTypeReadout() {
  const heroRef = React.useRef<HTMLParagraphElement>(null);
  const h2Ref = React.useRef<HTMLHeadingElement>(null);
  const h3Ref = React.useRef<HTMLHeadingElement>(null);
  const bodyRef = React.useRef<HTMLParagraphElement>(null);
  const detailRef = React.useRef<HTMLParagraphElement>(null);

  const [metrics, setMetrics] = React.useState<TypeMetrics | null>(null);

  React.useEffect(() => {
    const measure = () => {
      const px = (el: HTMLElement | null) =>
        el ? `${parseFloat(getComputedStyle(el).fontSize).toFixed(1)}px` : "—";
      setMetrics({
        width: window.innerWidth,
        heroPx: px(heroRef.current),
        h2Px: px(h2Ref.current),
        h3Px: px(h3Ref.current),
        bodyPx: px(bodyRef.current),
        detailPx: px(detailRef.current),
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div className="space-y-8">
      <div className="hairline-all bg-blush/40 px-4 py-3">
        <p className="type-detail text-kumkum">
          Live Viewport Check ·{" "}
          <span data-testid="viewport-width">
            {metrics ? `${metrics.width}px` : "Measuring…"}
          </span>
        </p>
        <div className="mt-2 grid grid-cols-2 gap-3 text-xs sm:grid-cols-5">
          <div>
            <span className="text-muted-foreground">Hero</span>
            <p className="font-medium" data-testid="hero-size">
              {metrics?.heroPx ?? "—"}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">H2</span>
            <p className="font-medium" data-testid="h2-size">
              {metrics?.h2Px ?? "—"}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">H3</span>
            <p className="font-medium" data-testid="h3-size">
              {metrics?.h3Px ?? "—"}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Body</span>
            <p className="font-medium" data-testid="body-size">
              {metrics?.bodyPx ?? "—"}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Detail</span>
            <p className="font-medium" data-testid="detail-size">
              {metrics?.detailPx ?? "—"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="hairline-b pb-6">
          <p className="type-detail mb-2 text-kumkum">
            Display Hero · clamp(3.1rem, 8.2vw, 7.25rem)
          </p>
          <p ref={heroRef} className="type-hero text-aubergine">
            Becoming <em className="italic">a Bride</em>
          </p>
        </div>

        <div className="hairline-b pb-6">
          <p className="type-detail mb-2 text-kumkum">
            Section H2 · clamp(2.4rem, 5.6vw, 5.15rem)
          </p>
          <h2 ref={h2Ref} className="type-h2 text-aubergine">
            {siteConfig.hero.headlineLead}{" "}
            <em className="italic">{siteConfig.hero.headlineItalic}</em>
          </h2>
        </div>

        <div className="hairline-b pb-6">
          <p className="type-detail mb-2 text-kumkum">
            Editorial H3 · clamp(1.6rem, 2.5vw, 2.35rem)
          </p>
          <h3 ref={h3Ref} className="type-h3 text-aubergine">
            {siteConfig.artist.pullQuote}
          </h3>
        </div>

        <div className="hairline-b pb-6">
          <p className="type-detail mb-2 text-kumkum">
            Body Prose · Manrope 16–17px / 1.65 · Max 55ch measure
          </p>
          <p ref={bodyRef} className="type-body measure-editorial text-charcoal">
            {siteConfig.artist.bioParagraphs[0]}
          </p>
        </div>

        <div>
          <p className="type-detail mb-2 text-kumkum">
            Editorial Label · Manrope · 0.2em tracking
          </p>
          <p ref={detailRef} className="type-detail text-charcoal">
            Plate 03 · Bridal Study · Placeholder
          </p>
        </div>
      </div>
    </div>
  );
}

export function InteractivePrimitivesPreview() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 11, 18)
  );
  const [ceremony, setCeremony] = React.useState<string>("Bridal");

  return (
    <div className="space-y-12">
      {/* Buttons */}
      <div className="space-y-4">
        <p className="type-detail text-kumkum">
          Buttons · Zero radius, zero shadow, 44px min touch target
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="button">Send on WhatsApp</Button>
          <Button type="button" variant="outline">
            Book your date
          </Button>
          <Button type="button" variant="secondary">
            Most booked
          </Button>
          <Button type="button" variant="ghost">
            Skip intro
          </Button>
          <Button type="button" variant="link">
            Enquire →
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              toast("Sample toast feedback", {
                description:
                  "Styled with NEHA ivory ground, champagne hairline, and 0px radius.",
              })
            }
          >
            Trigger Sonner Toast
          </Button>
        </div>
      </div>

      <Separator />

      {/* Form Controls on Ivory */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <p className="type-detail text-kumkum">
            Form Controls · Ivory Surface (Hairlines + Kumkum Focus)
          </p>

          <div className="space-y-2">
            <Label htmlFor="sg-name">{siteConfig.booking.fields.name.label}</Label>
            <Input
              id="sg-name"
              placeholder={siteConfig.booking.fields.name.placeholder}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="sg-function">
                {siteConfig.booking.fields.functionType.label}
              </Label>
              <Select
                value={ceremony}
                onValueChange={(value) => {
                  if (value) setCeremony(value);
                }}
              >
                <SelectTrigger id="sg-function">
                  <SelectValue
                    placeholder={
                      siteConfig.booking.fields.functionType.placeholder
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {siteConfig.booking.fields.functionType.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sg-date">
                {siteConfig.booking.fields.date.label}
              </Label>
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      id="sg-date"
                      type="button"
                      variant="outline"
                      className="w-full justify-between border-input px-3.5 text-left font-normal tracking-normal normal-case text-base"
                    />
                  }
                >
                  <span>
                    {date
                      ? format(date, "dd MMM yyyy")
                      : siteConfig.booking.fields.date.placeholder}
                  </span>
                  <CalendarIcon className="size-4 text-kumkum" />
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-2">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sg-notes">
              {siteConfig.booking.fields.message.label}
            </Label>
            <Textarea
              id="sg-notes"
              placeholder={siteConfig.booking.fields.message.placeholder}
            />
          </div>
        </div>

        {/* Form Controls on Aubergine + Sheet Preview */}
        <div className="surface-aubergine space-y-6 p-6 sm:p-8 lg:col-span-6">
          <p className="type-detail text-champagne">
            Dark Section Preview · Aubergine Surface (#24101A)
          </p>

          <div className="space-y-2">
            <Label htmlFor="sg-dark-city" className="text-ivory">
              {siteConfig.booking.fields.city.label}
            </Label>
            <Input
              id="sg-dark-city"
              placeholder={siteConfig.booking.fields.city.placeholder}
              className="text-ivory placeholder:text-ivory/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button type="button">Send on WhatsApp</Button>

            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="border-champagne/70 text-ivory hover:border-ivory hover:text-ivory"
                  />
                }
              >
                <MenuIcon className="size-4" />
                Open Menu Sheet
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader className="hairline-b border-champagne/30">
                  <p className="type-detail text-champagne">Navigation</p>
                  <SheetTitle>NEHA Bridal Studio</SheetTitle>
                  <SheetDescription>
                    7-section magazine index preview
                  </SheetDescription>
                </SheetHeader>
                <nav aria-label="Style guide sheet navigation" className="px-6">
                  <ul className="divide-y divide-champagne/25">
                    {siteConfig.nav.links.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="flex min-h-12 items-center justify-between py-3 font-display text-2xl text-ivory transition-colors hover:text-champagne"
                        >
                          <span>{item.label}</span>
                          <span className="type-detail text-champagne">
                            {item.numeral}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
}
