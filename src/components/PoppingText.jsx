import { useState, useEffect } from "react";

export function PoppingText({ label, message }) {
  const [isVisible, setIsVisible] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    setIsVisible(true);
  };

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isVisible]);

  return (
    <div className="relative inline-block">
      <a
        href="#"
        onClick={handleClick}
        className="hover:text-white transition cursor-pointer"
      >
        {label}
      </a>

      <div
        className={`absolute left-1/2 -translate-x-1/2 mt-3 w-36 sm:w-48 rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-center text-xs sm:text-sm text-gray-200 shadow-lg z-20 transition-all duration-1000 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        {message}
      </div>
    </div>
  );
}
