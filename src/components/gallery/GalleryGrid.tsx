"use client";

import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GALLERY_ITEMS } from "@/constants/gallery";

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) => current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) => current === null ? null : (current + 1) % GALLERY_ITEMS.length);
      } else if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!controls?.length) return;

        const firstControl = controls[0];
        const lastControl = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === firstControl) {
          event.preventDefault();
          lastControl.focus();
        } else if (!event.shiftKey && document.activeElement === lastControl) {
          event.preventDefault();
          firstControl.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function openPreview(index: number, button: HTMLButtonElement) {
    openerRef.current = button;
    setActiveIndex(index);
  }

  function showPrevious() {
    setActiveIndex((current) => current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  }

  function showNext() {
    setActiveIndex((current) => current === null ? null : (current + 1) % GALLERY_ITEMS.length);
  }

  const activeItem = activeIndex === null ? null : GALLERY_ITEMS[activeIndex];

  return (
    <section id="gallery-collection" className="scroll-mt-28 bg-surface-secondary py-16 md:py-20 lg:py-24">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">Nail Art Designs</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            A closer look at the details.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Tap any style for a closer view, then bring your favorite inspiration to your next Shining Nails & Lash appointment.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:grid-rows-2">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={(event) => openPreview(index, event.currentTarget)}
              aria-label={`Open image preview: ${item.alt}`}
              className={`group flex w-full flex-col overflow-hidden rounded-sm border border-primary/30 bg-surface text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${index === 0 ? "lg:row-span-2" : ""}`}
            >
              <span className={`relative block w-full overflow-hidden ${index === 0 ? "aspect-[4/5] lg:aspect-auto lg:flex-1" : "aspect-[5/4]"}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={index === 0 ? "(max-width: 1023px) 92vw, 55vw" : "(max-width: 1023px) 92vw, 43vw"}
                  className="object-cover transition duration-300 ease-out group-hover:scale-[1.025]"
                  style={{ objectPosition: item.thumbnailPosition }}
                />
              </span>
              <span className="flex w-full items-center justify-between gap-4 border-t border-border px-4 py-3 sm:px-5">
                <span className="text-lg font-semibold text-ink">{item.label}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-surface-secondary text-primary-hover transition group-hover:bg-accent-soft">
                  <ZoomIn size={17} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeItem.label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-footer p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image preview"
            className="absolute right-3 top-3 z-20 grid size-12 place-items-center rounded-full border border-white/35 bg-footer/70 text-white transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:right-6 sm:top-6"
          >
            <X size={22} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="absolute bottom-4 left-[calc(50%_-_4rem)] z-20 grid size-12 place-items-center rounded-full border border-white/35 bg-footer/70 text-white transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>

          <div className="relative h-[80vh] w-[94vw] max-w-6xl">
            <Image
              key={activeItem.id}
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              priority
              sizes="94vw"
              className="object-contain"
            />
          </div>

          <div className="pointer-events-none absolute inset-x-20 bottom-5 z-10 text-center text-sm font-medium text-white sm:bottom-7">
            <span>{activeItem.label}</span>
            <span className="ml-3 text-white/60">{(activeIndex ?? 0) + 1} / {GALLERY_ITEMS.length}</span>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute bottom-4 right-[calc(50%_-_4rem)] z-20 grid size-12 place-items-center rounded-full border border-white/35 bg-footer/70 text-white transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
