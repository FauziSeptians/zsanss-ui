import * as React from "react";
import { cn } from "@/utils/cn";
import { Portal, useEscapeKey, useScrollLock } from "@/primitives";

/** Props for {@link ImageLightbox}. */
export interface ImageLightboxProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Image source URL. */
  src: string;
  /** Accessible description for the image. */
  alt: string;
  /** Optional caption shown inside the fullscreen viewer. */
  caption?: React.ReactNode;
}

/**
 * Click-to-preview fullscreen ImageLightbox with Escape/overlay dismiss.
 */
export function ImageLightbox({
  className,
  src,
  alt,
  caption,
  ...props
}: ImageLightboxProps) {
  const [open, setOpen] = React.useState(false);

  useEscapeKey(() => setOpen(false), open);
  useScrollLock(open);

  return (
    <>
      <img
        src={src}
        alt={alt}
        role="button"
        tabIndex={0}
        data-slot="image-lightbox-trigger"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "cursor-zoom-in rounded-[var(--radius-md)] object-cover transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        {...props}
      />

      {open && (
        <Portal>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            data-slot="image-lightbox"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/80 p-6 backdrop-blur-xs zs-animate-fade-in"
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              ✕
            </button>
            <img
              src={src}
              alt={alt}
              className="max-h-[82vh] max-w-[92vw] rounded-[var(--radius-md)] object-contain shadow-2xl zs-animate-zoom-in"
            />
            {caption && (
              <p className="text-center text-sm text-white/85">{caption}</p>
            )}
          </div>
        </Portal>
      )}
    </>
  );
}
ImageLightbox.displayName = "ImageLightbox";

export default ImageLightbox;
