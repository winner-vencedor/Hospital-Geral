"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/shared/lib/utils";

export interface CarouselProps
  extends React.HTMLAttributes<HTMLDivElement> {
  // embla API is passed to the parent; we type as any to avoid
  // dependency on library-specific types.
  setApi?: (api: any) => void;
  opts?: any;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ setApi, opts = {}, className, children, ...props }, ref) => {
    const [emblaRef, emblaApi] = useEmblaCarousel(opts);

    React.useEffect(() => {
      if (setApi) {
        setApi(emblaApi || null);
      }
    }, [emblaApi, setApi]);

    // combine refs
    const setRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        emblaRef(node);
        if (ref) {
          if (typeof ref === "function") ref(node);
          else (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      },
      [emblaRef, ref]
    );

    return (
      <div ref={setRef} className={cn("overflow-hidden", className)} {...props}>
        {children}
      </div>
    );
  }
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex", className)}
    {...props}
  >
    {children}
  </div>
));
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("shrink-0", className)}
    {...props}
  >
    {children}
  </div>
));
CarouselItem.displayName = "CarouselItem";

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={cn("embla__button embla__button--next", className)}
    {...props}
  />
));
CarouselNext.displayName = "CarouselNext";

const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={cn("embla__button embla__button--prev", className)}
    {...props}
  />
));
CarouselPrevious.displayName = "CarouselPrevious";

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
};
