import Image from "next/image";
import { bridalSequenceConfig } from "@/content/images";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-champagne/45 bg-[#1B0C14] py-12 text-ivory sm:py-14">
      <div className="neha-container flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        {/* Brand logo (~140px wide) + credit on desktop */}
        <div className="space-y-4">
          <a
            href="#hero"
            aria-label={`${siteConfig.brand.name} — back to top`}
            className="inline-flex min-h-11 items-center"
          >
            <Image
              src={bridalSequenceConfig.openingEmblemSrc}
              alt={`${siteConfig.brand.name} ${siteConfig.brand.tagline}`}
              width={1024}
              height={682}
              loading="eager"
              className="h-auto w-[140px] object-contain"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 82% at 50% 50%, #000 66%, transparent 100%)",
                maskImage:
                  "radial-gradient(ellipse 84% 82% at 50% 50%, #000 66%, transparent 100%)",
              }}
            />
          </a>
          <p className="hidden max-w-md text-sm text-ivory/75 sm:block">
            {siteConfig.brand.conceptFooterLine}
          </p>
        </div>

        {/* Navigation: 2 columns on mobile, flex row on sm+ */}
        <div className="flex flex-col gap-5 sm:items-end">
          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="type-detail inline-flex min-h-11 items-center text-ivory/85 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile credit comes after logo + 2-column nav */}
          <p className="text-sm text-ivory/75 sm:hidden">
            {siteConfig.brand.conceptFooterLine}
          </p>

          <p className="type-detail text-champagne/85">
            © {siteConfig.brand.foundedYear} {siteConfig.brand.name}{" "}
            {siteConfig.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
