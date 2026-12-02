import { useState } from "react";
import { TypingText } from "./components/TypingText.jsx";
import { TabToggle } from "./components/TabToggle.jsx";
import { PortfolioCard } from "./components/PortfolioCard.jsx";
import { TechStack } from "./components/TechStack.jsx";
import { SocialLinks } from "./components/SocialLinks.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { CursorTrail } from "./components/CursorTrail.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div id="Home">
      {/* CURSOR TRAIL EFFECT */}
      <CursorTrail />

      {/* NAVBAR */}
      <nav className="mx-auto w-fit max-w-[92vw] rounded-b-full border border-t-0 border-gray-800 bg-gray-800/40 px-10 py-3 backdrop-blur-md sm:px-16 sm:py-4 md:px-24 md:py-6">
        <ul className="mx-auto flex font-['Inter_Tight'] flex-wrap items-center justify-center gap-5 text-[10px] font-bold tracking-wider text-gray-400 sm:gap-10 md:gap-14 md:text-base">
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

          <h2 className="mt-4 min-h-8 text-xl font-['Inter_Tight'] font-bold text-gray-400 sm:min-h-10 sm:text-2xl md:text-3xl lg:text-4xl">
            <TypingText />
            <span className=" ml-1 inline-block h-5 w-1 animate-pulse bg-white align-middle sm:h-6 md:h-7"></span>
          </h2>

          {/* SOCIAL ICON BUTTONS */}
          <SocialLinks className="mt-6 justify-center lg:justify-start" />
        </div>

        <img
          src="/my-photo.png"
          alt="James Ezekiel Jumawan"
          className="h-56 w-56 shrink-0 object-cover min-[375px]:h-94 min-[375px]:w-94 sm:h-92 sm:w-92 md:h-80 md:w-80 lg:h-105 lg:w-105 xl:h-140 xl:w-140"
        />
      </header>

      {/* ABOUT SECTION */}
      <div id="About">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:px-10 md:py-16">
          <h1 className="font-['Gasoek_One'] text-4xl font-normal text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
            ABOUT ME
          </h1>
          <p className="mt-6 text-justify font-extrabold text-2xl text-gray-400 sm:text-4xl md:mt-12 md:text-5xl lg:text-6xl">
            I'm a <span className="text-gray-300">Front-end</span> developer that spends time building ideas into projects to bring them to life.
          </p>
          <p className="mt-4 text-justify font-extrabold text-2xl text-gray-400 sm:text-4xl md:mt-8 md:text-5xl lg:text-6xl">
            I build <span className="text-gray-300">Systems</span> and <span className="text-gray-300">Games</span> as part of my creative process.
          </p>
        </div>
      </div>

      {/* PORTFOLIO SECTION */}
      <div id="Portfolio" className="mx-auto max-w-7xl px-6 py-12 sm:px-10 md:py-16">
        <h1 className="text-center font-['Gasoek_One'] font-normal text-4xl text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
          PORTFOLIO
        </h1>

        {/* PROJECTS, ACHIEVEMENTS & TECH STACK TOGGLE */}
        <TabToggle
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: "projects", label: "PROJECTS" },
            { id: "achievements", label: "ACHIEVEMENTS" },
            { id: "techstack", label: "TECH STACK" },
          ]}
        />
        {/* PROJECTS 3x3 GRID (Appears when activeTab === "projects") */}
        {activeTab === "projects" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* COPY & PASTE THIS BLOCK TO ADD MORE PROJECTS */}
            <PortfolioCard
              image="/img-pos.png"
              tag="School Project"
              title="Project Management System"
              description="Project Management System is a school-based project using HTML5, CSS3, JavaScript (Back-end library, JS Modules). This project serves as the last activity in my school-year in Senior High School, it includes back-end library where we must create our own modules to function the website, Me and my partner developed this project in just 3-Days. I includes some features in this web project:"
            />

            <PortfolioCard
              image="/web-custom.png"
              tag="Side Project"
              title="Custom Web Development Project"
              description="A web development project focused on exploring and implementing web architecture solutions, applying modern development practices, and building functional, structured, and maintainable web applications."
            />

            <PortfolioCard
              image="/utls-first-game.avif"
              tag="Game"
              title="First Game Project"
              description="`Until the Last Sunset` is my first game development project, a slice-of-life visual novel focused on everyday experiences, storytelling, and the little moments that make life meaningful. Currently in Beta 0.1."
            />

            <PortfolioCard
              image="/godot-first-prot.avif"
              tag="Game"
              title="First Game Prototype"
              description="A simple 2D platformer prototype developed using Godot Engine. This project serves as an introduction to game development, focusing on scene creation, sprites, environments, and basic platformer mechanics."
            />

            <PortfolioCard
              tag="Game"
              title="Eskinita"
              description=""
              images={[
                {
                  src: "/eskinita-first-map.avif",
                  description: "The initial version of the horror map, created using Blender. This stage focused on building the environment layout, including the placement of houses, barriers, fences, trees, and other structural elements. It served as the foundation for the map's overall design before being developed into the final environment.",
                },
                {
                  src: "/eskinita-map.jpg",
                  description: "The final version of the horror map, developed in Unity. The environment features a dark nighttime setting with dim street lighting, surrounding buildings, and a vehicle to create an eerie and unsettling atmosphere. The map transforms the initial 3D layout into an immersive horror environment, with a focus on lighting, environmental design, and atmosphere.",
                },
              ]}
            />

            <PortfolioCard
              tag="Game"
              title="Republika: Bayan Naming Mahal"
              description=""
              images={[
                {
                  src: "/rep-map.jpg",
                  description: "The initial map layout, modeled in Blender, featuring a compact urban environment filled with multiple buildings arranged throughout the area. This stage focused on designing the map's structure, building placement, and overall environment layout, serving as the foundation for the shooter game's level design.",
                },
                {
                  src: "/rep-map-2.jpg",
                  description: "The final map, developed in Unity, featuring a large outdoor environment with mountainous terrain, a coastal area, trees, and scattered structures. The initial urban layout was transformed into a more open 3D environment, designed for shooter gameplay and exploration.",
                },
              ]}
            />
          </div>
        )}

        {/* ACHIEVEMENTS 3x3 GRID (Appears when activeTab === "achievements") */}
        {activeTab === "achievements" && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* COPY & PASTE THIS BLOCK TO ADD MORE ACHIEVEMENTS */}
            <PortfolioCard
              image="/coding-foundations.png"
              title="Coding Foundations"
              description="Obtained the 'Coding Foundations' course — September 12, 2024."
            />

            <PortfolioCard
              image="/front-end.png"
              title="Front-end for Beginners"
              description="Obtained the 'Front-end for Beginners' course — September 11, 2024."
            />

            <PortfolioCard
              image="/web-devt.png"
              title="Web Development"
              description="Obtained the 'Web Development' course — August 29, 2024."
            />

            <PortfolioCard
              image="/intro-to-html.png"
              title="Introduction to HTML"
              description="Obtained the 'Introduction to HTML' course — September 01, 2024."
            />

            <PortfolioCard
              image="/intro-to-css.png"
              title="Introduction to CSS"
              description="Obtained the 'Introduction to CSS' course — September 03, 2024."
            />

            <PortfolioCard
              image="/intro-to-js.png"
              title="Introduction to JavaScript"
              description="Obtained the 'Introduction to JavaScript' course — September 01, 2024."
            />

            <PortfolioCard
              image="/js-inter.png"
              title="JavaScript Intermediate"
              description="Obtained the 'JavaScript Intermediate' course — September 04, 2024."
            />
          </div>
        )}

        {/* TECH STACK 3x3 GRID (Appears when activeTab === "techstack") */}
        {activeTab === "techstack" && <TechStack />}
      </div>

      {/* CONTACT & LIVE WALL SECTION */}
      <ContactSection />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default App;
