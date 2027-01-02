"use client";

// Lightbox: full-screen image viewer with prev/next navigation and keyboard support.
import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useModal } from "@/components/useModal";

type LightboxImage = { src: string; alt: string };

type Props = {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export default function Lightbox({ images, index, onClose, onPrev, onNext }: Props) {
  const isOpen = index !== null;
  const image = index !== null ? images[index] : null;

  const box = useRef<HTMLDivElement>(null);
  useModal(box, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          ref={box}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${(index ?? 0) + 1} of ${images.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9000] flex items-center justify-center bg-primary/95 px-4"
          onClick={onClose}
        >
          {/* Image container. Click inside stops propagation so the image doesn't close. */}
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative max-h-[88vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 90vw, 100vw"
                className="object-contain"
              />
            </div>
            <p aria-hidden="true" className="mt-3 text-center text-base text-background/85">{image.alt}</p>
          </motion.div>

          {/* Close button. */}
          <button
            type="button"
            aria-label="Close photo"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-accent hover:text-primary"
          >
            <CloseIcon />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-accent hover:text-primary lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-accent hover:text-primary lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
              >
                <ChevronRight />
              </button>
              <span aria-live="polite" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-base text-background/85">
                {(index ?? 0) + 1} / {images.length}
              </span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
