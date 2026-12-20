import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type HeadlineProps = ComponentPropsWithoutRef<"h1"> & {
  as?: "h1" | "h2" | "h3";
};

export function Headline({ as: Heading = "h1", className, ...props }: HeadlineProps) {
  return (
    <Heading
      className={cn("font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl", className)}
      {...props}
    />
  );
}

export function Standfirst({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("font-sans text-lg leading-relaxed text-muted-foreground md:text-xl", className)} {...props} />;
}

export function Body({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("font-sans text-base leading-relaxed text-foreground", className)} {...props} />;
}

export function Caption({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn("font-sans text-sm text-muted-foreground", className)} {...props} />;
}

export function Tag({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn("inline-block rounded-button border border-border bg-muted px-2 font-sans text-sm font-medium text-foreground", className)}
      {...props}
    />
  );
}
