import Image from "next/image";
import { cn } from "cn";
import type { EditorialImage } from "@/content/images";

interface EditorialPlateProps {
  image: EditorialImage;
  aspectClass?: string;
  showCaption?: boolean;
  captionClassName?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Editorial image frame driven by /content/images.ts.
 * Renders a designed editorial placeholder plate while `isPlaceholder` is true,
 * and swaps seamlessly to a Next.js <Image> when final photography is supplied.
 */
export function EditorialPlate({
  image,
  aspectClass,
  showCaption = true,
  captionClassName,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: EditorialPlateProps) {
  const toneClasses =
    image.placeholderTone === "aubergine"
      ? "bg-aubergine text-ivory"
      : image.placeholderTone === "charcoal"
        ? "bg-charcoal text-ivory"
        : image.placeholderTone === "kumkum"
          ? "bg-[radial-gradient(ellipse_at_30%_25%,#A3243B_0%,#4B1626_55%,#24101A_100%)] text-ivory"
          : "bg-blush text-aubergine";

  const isDark = image.placeholderTone !== "blush";

  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className={cn(
          "hairline-all relative w-full overflow-hidden",
          toneClasses
        )}
        style={
          aspectClass
            ? undefined
            : { aspectRatio: `${image.width} / ${image.height}` }
        }
      >
        <div
          className={cn(
            "relative h-full w-full",
            aspectClass
          )}
        >
          {!image.isPlaceholder ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover"
              style={{ objectPosition: image.focalPoint }}
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-3 sm:p-6">
              {/* Hairline architectural arch motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 300"
                className="pointer-events-none absolute inset-0 m-auto h-[68%] w-auto opacity-20"
              >
                <path
                  d="M30,270V125C30,80 80,50 110,14.0C140,50 190,80 190,125V270Z"
                  fill="none"
                  stroke={isDark ? "#C6A56A" : "#24101A"}
                  strokeWidth="1.1"
                />
                <path
                  d="M42,258V126C42,86 82,58 110,28C138,58 178,86 178,126V258Z"
                  fill="none"
                  stroke={isDark ? "#F6F1EC" : "#A3243B"}
                  strokeWidth="0.7"
                />
                <circle
                  cx="110"
                  cy="108"
                  r="4"
                  fill={isDark ? "#C6A56A" : "#A3243B"}
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "type-detail",
                    isDark ? "text-champagne" : "text-kumkum"
                  )}
                >
                  {image.plateNumber}
                </span>
                <span className="type-detail hidden opacity-55 sm:inline">Study</span>
              </div>

              <div className="relative z-10 mt-auto border-t border-champagne/35 pt-2 sm:pt-3">
                <p className="line-clamp-2 text-[11px] leading-snug opacity-85 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                  {image.alt}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showCaption && (
        <figcaption
          className={cn(
            "type-detail mt-2.5 text-aubergine/75",
            captionClassName
          )}
        >
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
