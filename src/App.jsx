import { TypingText } from "./components/TypingText.jsx";
import { PoppingText } from "./components/PoppingText.jsx";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Responsive Navbar */}
      <nav className="mt-6 px-4 sm:mt-8 md:mt-10">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5 text-xs font-medium tracking-wider text-gray-400 font-['Inter'] sm:justify-evenly sm:gap-8 sm:text-sm md:text-base">
          <li>
            <a href="#Home" className="hover:text-white transition">
              HOME
            </a>
          </li>
          <li>
            <PoppingText label="ABOUT ME" message="About section coming soon!" />
          </li>
          <li>
            <PoppingText label="PORTFOLIO" message="Projects coming soon!" />
          </li>
          <li>
            <PoppingText label="CONTACT" message="Reach me on LinkedIn or GitHub!" />
          </li>
        </ul>
      </nav>

      {/* Responsive Hero Section */}
      <header className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-8 px-6 py-12 sm:px-10 md:py-16 lg:flex-row lg:gap-12 lg:px-16 xl:py-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-4xl font-bold leading-tight text-gray-100 font-['Inter'] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            JAMES EZEKIEL JUMAWAN
          </h1>

          <h2 className="mt-4 min-h-8 text-xl font-semibold text-gray-400 sm:min-h-10 sm:text-2xl md:text-3xl lg:text-4xl">
            <TypingText />
            <span className="ml-1 inline-block h-5 w-1 animate-pulse bg-white align-middle sm:h-6 md:h-7"></span>
          </h2>
        </div>

        <img
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-56 w-56 shrink-0 rounded-2xl object-cover sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-105 lg:w-105 xl:h-130 xl:w-130"
        />
      </header>

      <div id="Home"></div>
      <div id="About"></div>
      <div id="Portfolio"></div>
      <div id="Contact"></div>
    </div>
  );
}

export default App;
