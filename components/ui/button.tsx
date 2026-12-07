import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-none border border-transparent bg-clip-padding font-sans text-xs font-medium uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-kumkum active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-kumkum bg-kumkum text-ivory hover:bg-aubergine hover:border-aubergine hover:text-ivory",
        outline:
          "border-champagne/80 bg-transparent text-current hover:border-kumkum hover:text-kumkum",
        secondary:
          "border-blush bg-blush text-aubergine hover:border-champagne hover:bg-ivory",
        ghost:
          "border-transparent bg-transparent text-current hover:bg-blush/50 hover:text-aubergine",
        destructive:
          "border-destructive bg-destructive text-ivory hover:bg-aubergine hover:border-aubergine",
        link: "border-transparent bg-transparent px-0 text-kumkum underline-offset-8 hover:underline",
      },
      size: {
        default: "min-h-11 px-6 py-3",
        xs: "min-h-9 px-3 py-1.5 text-[11px]",
        sm: "min-h-10 px-4 py-2 text-[11px]",
        lg: "min-h-12 px-8 py-3.5",
        icon: "size-11",
        "icon-xs": "size-9",
        "icon-sm": "size-10",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
