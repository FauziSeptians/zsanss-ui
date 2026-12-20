import * as React from "react";
import { cn } from "@/utils/cn";
import { Button } from "../Button";

/** Props for {@link Carousel}. */
export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Slides to display horizontally with CSS scroll-snap. */
  items: React.ReactNode[];
  /** Shows prev/next navigation buttons. @default true */
  showControls?: boolean;
}

/**
 * Lightweight native CSS scroll-snap Carousel reusing {@link Button} controls.
 *
 * @example
 * ```tsx
 * <Carousel items={[<div>Slide 1</div>, <div>Slide 2</div>]} />
 * ```
 */
export function Carousel({
  className,
  items,
  showControls = true,
  ...props
}: CarouselProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);

  const scrollBySlide = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy?.({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      data-slot="carousel"
      role="region"
      aria-roledescription="carousel"
      className={cn("relative w-full space-y-3", className)}
      {...props}
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((slide, idx) => (
          <div
            key={idx}
            role="group"
            aria-roledescription="slide"
            className="w-full shrink-0 snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      {showControls && items.length > 1 && (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous slide"
            onClick={() => scrollBySlide(-1)}
          >
            ‹
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next slide"
            onClick={() => scrollBySlide(1)}
          >
            ›
          </Button>
        </div>
      )}
    </div>
  );
}
Carousel.displayName = "Carousel";

export default Carousel;
