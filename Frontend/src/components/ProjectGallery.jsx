import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export default function ProjectGallery({ images = [], domain = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  if (!images.length) return null;

  const activeImage = images[activeIndex];

  const previousImage = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const arrowClass = `
    absolute top-1/2 z-10
    flex h-11 w-11 -translate-y-1/2
    items-center justify-center rounded-full
    border border-white/15 bg-black/45 text-white
    backdrop-blur-md transition hover:bg-black/65
  `;

  return (
    <div className="mx-auto w-full max-w-[820px]">
      <div className="overflow-hidden rounded-[22px] bg-[#151515] p-3">
        <div className="overflow-hidden rounded-[18px] bg-[#202020]">
          <div className="relative flex h-10 items-center border-b border-white/10 px-4">
            <div className="flex gap-2">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-neutral-500"
                />
              ))}
            </div>

            <span className="absolute left-1/2 -translate-x-1/2 text-sm text-white/90">
              {domain}
            </span>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand screenshot"
              className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-neutral-300 transition hover:bg-neutral-800"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          <div className="relative flex w-full items-center justify-center bg-[#1a1a1a] p-2 sm:p-3">
            <img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.label}
              loading="lazy"
              className="block h-auto w-full rounded-md object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Previous screenshot"
                  className={`${arrowClass} left-3`}
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next screenshot"
                  className={`${arrowClass} right-3`}
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 py-4">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${image.label}`}
                aria-pressed={activeIndex === index}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-8 bg-white/90"
                    : "w-2.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              className={`rounded-xl border px-4 py-3 text-sm transition ${
                activeIndex === index
                  ? "border-white/25 bg-[#1b1b1b] text-white"
                  : "border-white/10 bg-transparent text-neutral-300 hover:bg-[#171717]"
              }`}
            >
              {image.label}
            </button>
          ))}
        </div>
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.label}
          onClick={() => setExpanded(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setExpanded(false);
            if (event.key === "ArrowLeft") previousImage();
            if (event.key === "ArrowRight") nextImage();
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-10"
        >
          <button
            type="button"
            autoFocus
            aria-label="Close screenshot"
            onClick={() => setExpanded(false)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-neutral-900 text-white hover:bg-neutral-700"
          >
            <X size={22} />
          </button>

          <img
            src={activeImage.src}
            alt={activeImage.label}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                aria-label="Previous screenshot"
                className={`${arrowClass} left-4 sm:left-8`}
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                aria-label="Next screenshot"
                className={`${arrowClass} right-4 sm:right-8`}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div className="absolute bottom-6 text-center text-sm text-neutral-300">
            {activeImage.label} — {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
}
