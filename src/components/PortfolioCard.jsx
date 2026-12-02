import { useState } from "react";

export function PortfolioCard({ image, images, tag, title, description }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Normalize slides so both plain strings ("/a.png") and objects ({ src: "/a.png", description: "..." }) work
  const rawList = images && images.length > 0 ? images : image ? [image] : [];
  const slideList = rawList.map((item) =>
    typeof item === "string"
      ? { src: item, description }
      : { src: item.src, description: item.description || description }
  );

  const hasMultiple = slideList.length > 1;
  const activeSlide = slideList[currentIndex] || slideList[0];

  const openModal = () => {
    setCurrentIndex(0);
    setIsOpen(true);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? slideList.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === slideList.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* NORMAL CARD IN THE 3x3 GRID */}
      <div
        onClick={openModal}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-gray-800 bg-gray-900/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]"
      >
        {/* Cover Image */}
        <div className="relative aspect-video w-full overflow-hidden border-b-2 border-gray-800 bg-black">
          <img
            src={slideList[0].src}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* NAME TAG BADGE */}
          {tag && (
            <span className="absolute top-3 left-3 rounded-full border border-gray-700 bg-black/75 px-3 py-1 font-['Inter_Tight'] text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-md">
              {tag}
            </span>
          )}

          {/* Slide Counter Badge */}
          {hasMultiple && (
            <span className="absolute right-3 bottom-3 rounded-full border border-gray-700 bg-black/75 px-2.5 py-0.5 font-['Inter_Tight'] text-xs text-gray-200 backdrop-blur-md">
              1 / {slideList.length}
            </span>
          )}
        </div>

        {/* Card Title & Fading 2-Line Description */}
        <div className="flex flex-1 flex-col gap-2 p-5 font-['Inter_Tight']">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-gray-400 mask-image-[linear-gradient(to_bottom,black_55%,transparent_100%)]">
            {description || slideList[0].description}
          </p>
        </div>
      </div>

      {/* ZOOMED-IN CAROUSEL MODAL WITH DYNAMIC DESCRIPTION */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex animate-[fadeIn_0.2s_ease-out_forwards] items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl animate-[zoomIn_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards] overflow-hidden rounded-3xl border-2 border-gray-700 bg-gray-900 shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-700 bg-black/70 text-white backdrop-blur-md transition hover:bg-white hover:text-black">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            {/* Enlarged Carousel Image Area */}
            <div className="relative flex h-[50vh] max-h-[60vh] w-full items-center justify-center overflow-hidden border-b-2 border-gray-800 bg-black sm:h-[60vh]">
              <img
                src={activeSlide.src}
                alt={`${title} - ${currentIndex + 1}`}
                className="h-full w-full object-contain transition-all duration-300"
              />

              {/* LEFT & RIGHT CAROUSEL ARROWS */}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="absolute left-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-700 bg-black/70 text-2xl font-bold text-white backdrop-blur-md transition active:scale-95 hover:bg-white hover:text-black sm:left-4 sm:size-11"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-700 bg-black/70 text-2xl font-bold text-white backdrop-blur-md transition active:scale-95 hover:bg-white hover:text-black sm:right-4 sm:size-11"
                  >
                    ›
                  </button>

                  {/* Bottom Dot Indicators */}
                  <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gray-800 bg-black/70 px-3 py-1.5 backdrop-blur-md">
                    {slideList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          idx === currentIndex
                            ? "w-5 bg-white"
                            : "w-2 bg-gray-500 hover:bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Enlarged Title, Tag & Slide-Specific Description */}
            <div className="flex flex-col gap-3 p-6 font-['Inter_Tight'] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {title}
                  </h3>
                  {tag && (
                    <span className="rounded-full border border-gray-700 bg-black/60 px-3 py-1 text-xs font-semibold tracking-wider text-gray-200 uppercase">
                      {tag}
                    </span>
                  )}
                </div>

                {hasMultiple && (
                  <span className="shrink-0 text-xs font-semibold text-gray-400 sm:text-sm">
                    {currentIndex + 1} / {slideList.length}
                  </span>
                )}
              </div>

              {/* UPDATES AUTOMATICALLY PER SLIDE */}
              <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
                {activeSlide.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
