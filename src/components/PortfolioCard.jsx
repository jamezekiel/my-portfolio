import { useState } from "react";

export function PortfolioCard({ image, title, description }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NORMAL CARD IN THE 3x3 GRID */}
      <div
        onClick={() => setIsOpen(true)}
        className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-gray-800 bg-gray-900/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gray-400 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]"
      >
        {/* Card Image */}
        <div className="h-48 w-full overflow-hidden border-b-2 border-gray-800 bg-black">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Card Title & Description */}
        <div className="flex flex-1 flex-col gap-2 p-5 font-['Bricolage_Grotesque']">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-gray-400">{description}</p>
        </div>
      </div>

      {/* ZOOMED-IN POPUP MODAL WITH BLURRED BACKGROUND */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex animate-[fadeIn_0.2s_ease-out_forwards] items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          {/* Enlarged Card Container with Zoom Animation */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl animate-[zoomIn_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards] overflow-hidden rounded-3xl border-2 border-gray-700 bg-gray-900 shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-700 bg-black/70 text-lg font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-black"
            >
              ✕
            </button>

            {/* Enlarged Image */}
            <div className="max-h-[60vh] w-full overflow-hidden border-b-2 border-gray-800 bg-black">
              <img
                src={image}
                alt={title}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Enlarged Title & Full Description */}
            <div className="flex flex-col gap-3 p-6 font-['Bricolage_Grotesque'] sm:p-8">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">{title}</h3>
              <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
                {description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
