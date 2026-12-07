"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-kumkum" />,
        info: <InfoIcon className="size-4 text-aubergine" />,
        warning: <TriangleAlertIcon className="size-4 text-kumkum" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin text-kumkum" />,
      }}
      style={
        {
          "--normal-bg": "var(--ivory)",
          "--normal-text": "var(--aubergine)",
          "--normal-border": "var(--champagne)",
          "--border-radius": "0rem",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "rounded-none border border-champagne bg-ivory text-aubergine shadow-none font-sans",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
