import { SocialLinks } from "./SocialLinks.jsx";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="mt-16 border-t-2 border-gray-800 bg-gray-900/40 font-['Inter_Tight'] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 sm:px-10 lg:flex-row">
        {/* Left: Brand / Name & Copyright */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <a
            href="#Home"
            className="font-['Gasoek_One'] text-xl tracking-wide text-white transition hover:text-gray-300 sm:text-2xl"
          >
            JAMES EZEKIEL JUMAWAN
          </a>
          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            © {new Date().getFullYear()} James Ezekiel Jumawan. Built with React & Tailwind CSS.
          </p>
        </div>

        {/* Center: Navigation Links & Social Icons */}
        <div className="flex flex-col items-center gap-5">
          <ul className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-wider text-gray-400 sm:gap-8 sm:text-sm">
            <li>
              <a href="#Home" className="transition hover:text-white">
                HOME
              </a>
            </li>
            <li>
              <a href="#About" className="transition hover:text-white">
                ABOUT
              </a>
            </li>
            <li>
              <a href="#Portfolio" className="transition hover:text-white">
                PORTFOLIO
              </a>
            </li>
            <li>
              <a href="#Contact" className="transition hover:text-white">
                CONTACT
              </a>
            </li>
          </ul>

          <SocialLinks className="justify-center" />
        </div>

        {/* Right: Back to Top Button (SVG Arrow) */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group flex cursor-pointer items-center gap-2 rounded-full border-2 border-gray-700 bg-black/60 px-5 py-2.5 text-xs font-bold tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black sm:text-sm"
        >
          <span>BACK TO TOP</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
