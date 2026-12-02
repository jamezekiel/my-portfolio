import { useState } from "react";
import { TypingText } from "./components/TypingText.jsx";
import { TabToggle } from "./components/TabToggle.jsx";
import { PortfolioCard } from "./components/PortfolioCard.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { Footer } from "./components/Footer.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div id="Home">
      {/* NAVBAR */}
      <nav className="mx-auto w-fit max-w-[92vw] rounded-b-full border border-t-0 border-gray-800 bg-gray-800/40 px-10 py-3 backdrop-blur-md sm:px-16 sm:py-4 md:px-24 md:py-6">
        <ul className="mx-auto flex flex-wrap items-center justify-center gap-5 text-sm font-medium tracking-wider text-gray-400 font-['Bricolage_Grotesque'] sm:gap-10 md:gap-14 md:text-base">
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
      </nav>

      {/* HERO SECTION */}
      <header className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-8 px-6 py-12 sm:px-10 md:py-16 lg:flex-row lg:gap-12 lg:px-16 xl:py-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="mt-0 font-['Gasoek_One'] text-2xl leading-tight text-gray-100 sm:text-4xl md:text-6xl lg:text-6xl xl:text-7xl">
            Hello, World! <br /> I'm JAMES EZEKIEL JUMAWAN
          </h1>

          <h2 className="mt-4 min-h-8 text-xl font-semibold text-gray-400 sm:min-h-10 sm:text-2xl md:text-3xl lg:text-4xl">
            <TypingText />
            <span className="ml-1 inline-block h-5 w-1 animate-pulse bg-white align-middle sm:h-6 md:h-7"></span>
          </h2>
        </div>

        <img
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-56 w-56 shrink-0 object-cover sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-105 lg:w-105 xl:h-140 xl:w-140"
        />
      </header>

      {/* ABOUT SECTION */}
      <div id="About">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 font-['Gasoek_One'] sm:px-10 md:py-16">
          <h1 className="text-4xl font-normal text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
            ABOUT ME
          </h1>
          <p className="mt-6 text-justify text-2xl text-gray-400 sm:text-4xl md:mt-12 md:text-5xl lg:text-6xl">
            I'm a <span className="text-gray-300">Front-end</span> developer that spends time building ideas into projects to bring them to life.
          </p>
          <p className="mt-4 text-justify text-2xl text-gray-400 sm:text-4xl md:mt-8 md:text-5xl lg:text-6xl">
            I build <span className="text-gray-300">Systems</span> and <span className="text-gray-300">Games</span> as part of my creative process.
          </p>
        </div>
      </div>

      {/* PORTFOLIO SECTION */}
      <div id="Portfolio" className="mx-auto max-w-7xl px-6 py-12 sm:px-10 md:py-16">
        <h1 className="text-center font-['Gasoek_One'] text-4xl text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
          PORTFOLIO
        </h1>

        {/* PROJECTS & ACHIEVEMENTS TOGGLE COMPONENT */}
        <TabToggle
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: "projects", label: "PROJECTS" },
            { id: "achievements", label: "ACHIEVEMENTS" },
          ]}
        />

        {/* PROJECTS 3x3 GRID (Appears when activeTab === "projects") */}
        {activeTab === "projects" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* COPY & PASTE THIS BLOCK TO ADD MORE PROJECTS */}
            <PortfolioCard
              image="/img-pos.png"
              title="Project Title 1"
              description="Write a short description of your project, system, or game here."
            />

            <PortfolioCard
              image="/web-custom.png"
              title="Project Title 2"
              description="Write a short description of your project, system, or game here."
            />
          </div>
        )}

        {/* ACHIEVEMENTS 3x3 GRID (Appears when activeTab === "achievements") */}
        {activeTab === "achievements" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* COPY & PASTE THIS BLOCK TO ADD MORE ACHIEVEMENTS */}
            <PortfolioCard
              image="/coding-foundations.png"
              title="Achievement Title 1"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/front-end.png"
              title="Achievement Title 2"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/web-devt.png"
              title="Achievement Title 3"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/intro-to-html.png"
              title="Achievement Title 1"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/intro-to-css.png"
              title="Achievement Title 2"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/intro-to-js.png"
              title="Achievement Title 3"
              description="Write a short description of your award, certificate, or milestone here."
            />

            <PortfolioCard
              image="/js-inter.png"
              title="Achievement Title 3"
              description="Write a short description of your award, certificate, or milestone here."
            />
          </div>
        )}
      </div>

      {/* CONTACT & LIVE WALL SECTION */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;
