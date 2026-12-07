import * as React from "react";
import { cn } from "cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 w-full rounded-none border border-input bg-transparent px-3.5 py-3 text-base text-foreground transition-colors duration-200 outline-none placeholder:text-muted-foreground/80 focus-visible:border-kumkum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kumkum disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
