import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export default function ProjectGallery({ images = [], domain = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const imageRef = useRef(null);
  const expandedImageRef = useRef(null);
  const directionRef = useRef(1);

  // ==========================================
  // IMAGE TRANSITION ANIMATION
  // ==========================================

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = [imageRef.current, expandedImageRef.current].filter(
      Boolean,
    );

    const animations = elements.map((element) =>
      element.animate(
        [
          {
            opacity: 0,
            transform: `translateX(${directionRef.current * 35}px)`,
          },
          {
            opacity: 1,
            transform: "translateX(0)",
          },
        ],
        {
          duration: 800,
          easing: "ease-in-out",
          fill: "both",
        },
      ),
    );

    return () => {
      animations.forEach((animation) => animation.cancel());
    };
  }, [activeIndex, expanded]);

  // ==========================================
  // PRELOAD GALLERY IMAGES
  // ==========================================

  useEffect(() => {
    images.forEach((image) => {
      const preloadImage = new Image();
      preloadImage.src = image.src;
    });
  }, [images]);

  // ==========================================
  // PREVENT BACKGROUND SCROLL WHEN EXPANDED
  // ==========================================

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);

  if (!images.length) return null;

  const activeImage = images[activeIndex] || images[0];

  // ==========================================
  // GALLERY NAVIGATION
  // ==========================================

  const previousImage = () => {
    directionRef.current = -1;

    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    directionRef.current = 1;

    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const selectImage = (index) => {
    if (index === activeIndex) return;

    directionRef.current = index > activeIndex ? 1 : -1;

    setActiveIndex(index);
  };

  // ==========================================
  // REUSABLE ARROW STYLES
  // ==========================================

  const arrowClass = `
    absolute top-1/2 z-10
    flex h-9 w-9 -translate-y-1/2
    items-center justify-center rounded-full
    border border-white/15
    bg-black/45 text-neutral-100
    backdrop-blur-md
    cursor-pointer
    transition-colors duration-200
    hover:bg-black/80
    sm:h-11 sm:w-11
  `;

  return (
    <div className="mx-auto w-full max-w-[820px]">
      {/* =====================================
          GALLERY OUTER CONTAINER
      ===================================== */}

      <div
        className="
          overflow-hidden rounded-[22px]
          border border-line
          bg-surface-hover p-3
          transition-colors duration-300
          dark:border-transparent
          dark:bg-[#151515]
        "
      >
        {/* Browser container */}
        <div
          className="
            overflow-hidden rounded-[18px]
            bg-surface
            transition-colors duration-300
            dark:bg-[#202020]
          "
        >
          {/* Browser toolbar */}
          <div
            className="
              relative flex h-10 items-center
              border-b border-line px-4
              bg-surface-hover
              dark:border-white/10
              dark:bg-transparent
            "
          >
            {/* Browser dots */}
            <div className="flex gap-2">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className="h-2.5 w-2.5 rounded-full bg-neutral-400 dark:bg-neutral-500"
                />
              ))}
            </div>

            {/* Website domain */}
            <span className="absolute left-1/2 -translate-x-1/2 text-sm text-secondary dark:text-white/90">
              {domain}
            </span>

            {/* Expand button */}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand screenshot"
              className="
                ml-auto inline-flex h-8 w-8
                cursor-pointer items-center justify-center
                rounded-full border border-line
                bg-surface text-secondary
                transition-colors duration-200
                hover:bg-neutral-300
                dark:border-white/10
                dark:bg-[#111111]
                dark:text-neutral-300
                dark:hover:bg-neutral-800
              "
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* =====================================
              MAIN SCREENSHOT
          ===================================== */}

          <div
            className="
              relative flex w-full
              items-center justify-center
              overflow-hidden bg-surface
              p-2 sm:p-3
              dark:bg-[#1a1a1a]
            "
          >
            <img
              ref={imageRef}
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.label}
              loading="eager"
              decoding="async"
              draggable={false}
              className="
                block h-auto w-full
                select-none rounded-md
                object-contain
                will-change-transform
              "
            />

            {images.length > 1 && (
              <>
                {/* Previous image */}
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Previous screenshot"
                  className={`${arrowClass} left-3`}
                >
                  <ChevronLeft size={22} />
                </button>

                {/* Next image */}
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

          {/* =====================================
              GALLERY INDICATORS
          ===================================== */}

          <div className="flex items-center justify-center gap-2 bg-surface-hover py-4 dark:bg-transparent">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={`Show ${image.label}`}
                aria-pressed={activeIndex === index}
                className={`
                  h-2.5 cursor-pointer rounded-full
                  transition-all duration-300 ease-out
                  ${
                    activeIndex === index
                      ? `
                        w-8 bg-neutral-800
                        dark:bg-white/90
                      `
                      : `
                        w-2.5 bg-neutral-400
                        hover:bg-neutral-500
                        dark:bg-white/30
                        dark:hover:bg-white/50
                      `
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* =====================================
            INTERFACE TABS
        ===================================== */}

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => selectImage(index)}
              aria-pressed={activeIndex === index}
              className={`
                cursor-pointer rounded-xl border
                px-2 py-3 text-xs lg:text-sm
                transition-all duration-300
                ${
                  activeIndex === index
                    ? `
                      border-neutral-400
                      bg-neutral-300
                      text-neutral-900
                      dark:border-white/25
                      dark:bg-[#303030]
                      dark:text-white
                    `
                    : `
                      border-line
                      bg-surface
                      text-secondary
                      hover:bg-neutral-300
                      dark:border-white/10
                      dark:bg-transparent
                      dark:text-neutral-300
                      dark:hover:bg-[#202020]
                    `
                }
              `}
            >
              {image.label}
            </button>
          ))}
        </div>
      </div>

      {/* =====================================
          FULLSCREEN IMAGE VIEWER
      ===================================== */}

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.label}
          onClick={() => setExpanded(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setExpanded(false);
            }

            if (event.key === "ArrowLeft") {
              event.preventDefault();
              previousImage();
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              nextImage();
            }
          }}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            overflow-hidden bg-black/95
            p-4 backdrop-blur-xl sm:p-10
          "
        >
          {/* Close button */}
          <button
            type="button"
            autoFocus
            aria-label="Close screenshot"
            onClick={() => setExpanded(false)}
            className="
              absolute right-5 top-5 z-20
              flex h-11 w-11 cursor-pointer
              items-center justify-center
              rounded-full border border-white/15
              bg-neutral-900 text-neutral-100
              transition-colors duration-200
              hover:bg-neutral-700
            "
          >
            <X size={22} />
          </button>

          {/* Expanded screenshot */}
          <img
            ref={expandedImageRef}
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.label}
            draggable={false}
            onClick={(event) => event.stopPropagation()}
            className="
              max-h-[85vh] max-w-full
              select-none rounded-xl
              object-contain
              will-change-transform
            "
          />

          {/* Fullscreen navigation */}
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

          {/* Fullscreen caption */}
          <div
            className="absolute bottom-6 text-center text-sm text-neutral-300"
            aria-live="polite"
          >
            {activeImage.label} — {activeIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
}
