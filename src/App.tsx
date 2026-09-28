import { useState } from "react";
import "./App.css";
import { Shield, MapPin, Mail, ArrowUpRight } from "lucide-react";
import python from "./assets/python.svg";
import css from "./assets/css.svg";
import git from "./assets/git.svg";
import react from "./assets/react.svg";
import html from "./assets/html.svg";
import linkedin from "./assets/linkedin.svg";
import github from "./assets/github.svg";
import typescript from "./assets/typescript.svg";

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-400/20 bg-slate-950/90 shadow-[0_0_24px_rgba(45,212,191,0.18)]">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-400/30 via-cyan-400/10 to-slate-900/10 blur-lg animate-pulse" />
        <Shield className="size-6 text-teal-300 relative z-10" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-2xl md:text-3xl font-bold text-white tracking-tight font-mono">
          NB
        </span>
        <span className="text-[10px] md:text-xs uppercase text-slate-400 tracking-[0.3em]">
          Software & Security
        </span>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-black">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <div className="background-motion-bar absolute left-0 top-0 h-15 w-full rounded-full bg-linear-to-r from-teal-400/70 via-teal-300/80 to-teal-400/70 opacity-15 blur-xl shadow-[0_0_80px_rgba(45,212,191,0.45)]"></div>
          </div>
          {/* HEADER */}
          <header className="fixed top-0 left-0 z-20 w-full bg-slate-950 border-b border-slate-800 backdrop-blur-xl transition-all duration-300">
            <div className="w-full flex h-20 items-center justify-between px-4 md:px-10">
              <div className="flex shrink-0 items-center gap-3">
                <a
                  href="#top"
                  className="flex items-center"
                  aria-label="Go to top of page"
                >
                  <Logo />
                </a>
              </div>

              <nav className="hidden sm:flex items-center space-x-6 text-xs md:text-base font-medium text-white">
                <a
                  href="#about"
                  className="transition-colors hover:text-slate-500"
                >
                  ABOUT
                </a>
                <a
                  href="#experience"
                  className="transition-colors hover:text-slate-500"
                >
                  EXPERIENCE
                </a>
                <a
                  href="#projects"
                  className="transition-colors hover:text-slate-500"
                >
                  PROJECTS
                </a>
                <a
                  href="#contact"
                  className="transition-colors hover:text-slate-500"
                >
                  CONTACT
                </a>
              </nav>

              <button
                type="button"
                className="sm:hidden inline-flex h-11 w-11 flex-col items-center justify-between rounded border border-slate-700 p-2 text-slate-200 hover:border-teal-400 hover:text-teal-400"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span
                  className={`block h-0.5 w-6 rounded-full bg-current transition-all ${
                    menuOpen ? "translate-y-1 rotate-45" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 rounded-full bg-current transition-all ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 rounded-full bg-current transition-all ${
                    menuOpen ? "-translate-y-1 -rotate-45" : ""
                  }`}
                ></span>
              </button>
            </div>

            {menuOpen ? (
              <div className="sm:hidden border-t border-slate-800 bg-black/95 backdrop-blur-xl">
                <nav className="flex flex-col gap-3 px-4 py-4 text-sm font-medium text-white">
                  <a
                    href="#about"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2 transition-colors hover:bg-slate-900 hover:text-teal-400"
                  >
                    ABOUT
                  </a>
                  <a
                    href="#experience"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2 transition-colors hover:bg-slate-900 hover:text-teal-400"
                  >
                    EXPERIENCE
                  </a>
                  <a
                    href="#projects"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2 transition-colors hover:bg-slate-900 hover:text-teal-400"
                  >
                    PROJECTS
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2 transition-colors hover:bg-slate-900 hover:text-teal-400"
                  >
                    CONTACT
                  </a>
                </nav>
              </div>
            ) : null}
          </header>

          {/* CONTENT */}
          <div className="h-20 md:h-20"></div>
          <div className="relative z-10 pt-2 md:pt-15 flex flex-col md:flex-row md:justify-between md:items-start px-4 md:px-10 gap-8 md:gap-0">
            {/* Left Side */}
            <div className="w-full md:max-w-2xl">
              <div className="text-white font-bold pt-5 md:pt-15">
                <div className="text-teal-400 font-mono text-xs md:text-sm">
                  <span className="animate-pulse shadow-teal-400 text-teal-400 inline-block mr-1 mb-0.5 shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
                    <div className="size-2 bg-teal-400 rounded-full"></div>
                  </span>
                  SOFTWARE DEVELOPMENT | OFFENSIVE SECURITY
                </div>
                <div className="text-4xl sm:text-6xl md:text-8xl ">
                  NICHOLAS
                </div>
                <div className="text-4xl sm:text-6xl md:text-8xl ">
                  BEKHARRY
                </div>
              </div>

              <div className="text-gray-400 text-base sm:text-lg md:text-2xl mt-0 md:mt-0">
                Software Engineer with an interest in offensive security and
                penetration testing.
              </div>
              <a
                href="#projects"
                className="mt-5 md:mt-5 mr-2 md:mr-5 inline-flex p-2 md:p-4 bg-teal-400 rounded-sm hover:cursor-pointer hover:border-teal-400 hover:text-teal-400 hover:bg-transparent hover:border text-black font-medium text-sm md:text-lg"
              >
                [VIEW PROJECTS]
              </a>
              <a
                href="#contact"
                className="mt-2 md:mt-0 inline-flex p-2 md:p-4 bg-transparent rounded-sm border border-gray-600 hover:cursor-pointer hover:border-teal-400 hover:text-teal-400 text-white font-medium text-sm md:text-lg"
              >
                [CONTACT]
              </a>
            </div>

            {/* TERMINAL */}
            <div className="w-full h-85 md:w-170 md:h-125 bg-gray-900 rounded-2xl  border border-slate-800 overflow-hidden font-mono shrink-0">
              <div className="h-10 w-full bg-gray-950 border-b-2 border-gray-800 flex flex-row items-center p-5 gap-2">
                <div className="rounded-full bg-red-400 size-3"></div>
                <div className="rounded-full bg-yellow-400 size-3"></div>
                <div className="rounded-full bg-green-400 size-3"></div>
                <div className="text-gray-500">nicholas@bekharry: ~</div>
              </div>
              <div className="pl-5 pt-3 md:pt-5 text-xs md:text-lg">
                <div className="text-teal-400 pb-2">
                  $ <span className="text-white">whoami</span>
                </div>
                <div className="text-gray-500 pb-2">nicholas_bekharry</div>
                <div className="text-teal-400 pb-2">
                  $ <span className="text-white">cat about.txt</span>
                </div>
                <div className="text-gray-500 pb-2">CS Graduate '26</div>
                <div className="text-teal-400 pb-2">
                  $ {""}
                  <span className="text-white">
                    nmap -sV --top-ports 3 objectives
                  </span>
                </div>
                <div className="font-mono text-xs md:text-lg text-gray-500">
                  <div className="flex gap-3 md:gap-5 pb-1">
                    <div className="w-24 md:w-28 whitespace-nowrap">PORT</div>
                    <div className="w-16 md:w-20 whitespace-nowrap">STATE</div>
                    <div>SERVICE</div>
                  </div>

                  <div className="flex gap-3 md:gap-5 py-0.5">
                    <div className="w-24 md:w-28 whitespace-nowrap">
                      443/tcp
                    </div>
                    <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                    <div>company-websites</div>
                  </div>

                  <div className="flex gap-3 md:gap-5 py-0.5">
                    <div className="w-24 md:w-28 whitespace-nowrap">
                      8080/tcp
                    </div>
                    <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                    <div>internal-apps</div>
                  </div>

                  <div className="flex gap-3 md:gap-5 py-0.5 pb-2">
                    <div className="w-24 md:w-28 whitespace-nowrap">22/tcp</div>
                    <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                    <div>automation</div>
                  </div>
                </div>

                <div className="text-teal-400 pb-2">
                  $ <span className="text-white">echo $STATUS</span>
                </div>
                <div className="text-gray-500 pb-2">
                  SOFTWARE_ENGINEER | OPEN_TO_OPPORTUNITIES
                </div>
                <div className="w-2.5 h-5 bg-teal-400 animate-blink"></div>
              </div>
            </div>
          </div>
          <div className="w-full h-px bg-gray-700 mt-10 md:mt-30"></div>
        </div>

        {/* ABOUT */}

        <div
          id="about"
          className="text-teal-400 font-mono font-medium text-sm md:text-1xl mt-10 w-full max-w-7xl mx-auto px-4 md:px-0"
        >
          <span className="text-teal-400 font-mono text-sm md:text-xl">
            // About
          </span>
          <div className="h-auto w-full max-w-7xl mx-auto bg-gray-900 rounded mt-4 border border-gray-700 p-5 md:p-10 text-white font-mono text-base md:text-lg transition-all duration-300 hover:shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between font-bold font-sans text-lg md:text-2xl gap-3">
              <span>Personal Profile</span>
              <div className="ml-0 md:ml-4 p-2 border border-gray-600 bg-gray-800 rounded text-xs flex items-center justify-center text-gray-400 font-mono w-fit">
                Public // Non-Classified
              </div>
            </div>
            <div className=" border border-dashed border-gray-500 mt-5"></div>

            <div className="mt-5 flex flex-col gap-4 md:grid md:grid-cols-[2fr_2fr_2fr] md:gap-10 text-gray-400 font-mono text-sm md:text-lg">
              <div className="flex flex-col gap-1 md:block">
                <div>SUBJECT</div>
                <div className="mt-1 text-white md:mt-0">Nicholas Bekharry</div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>ROLE</div>
                <div className="mt-1 text-white md:mt-0">Software Engineer</div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>FOCUS</div>
                <div className="mt-1 text-white md:mt-0 whitespace-normal">
                  Software Engineering, Full-Stack Development, Cybersecurity
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 md:grid md:grid-cols-[2fr_2fr_2fr] md:gap-10 text-gray-400 font-mono text-sm md:text-lg">
              <div className="flex flex-col gap-1 md:block">
                <div>LOCATION</div>
                <div className="mt-1 text-white md:mt-0">
                  <MapPin className="inline-block size-4 mb-0.5 mr-0.5" />
                  Brampton, ON <br></br>(Open to Relocate)
                </div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>STATUS</div>
                <div className="mt-1 text-white md:mt-0 relative">
                  <span className="animate-pulse shadow-teal-400 text-teal-400 absolute left-0 top-1 md:top-2 shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
                    <div className="size-2 bg-teal-400 rounded-full"></div>
                  </span>
                  <span className="block pl-3">
                    Software Engineer: <br></br>Oncor Cable Inc.
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>AVAILABILITY</div>
                <div className="mt-1 text-white md:mt-0 whitespace-normal">
                  Open to New Opportunities
                </div>
              </div>
              <div className="mt-1 text-gray-400 font-mono text-sm md:text-lg md:col-span-3">
                I'm a Computer Science graduate with a background that might
                seem unconventional for tech. I spent years as a lifeguard,
                where I saved five people from drowning and helped locate
                missing children. I also taught swimming lessons to children of
                diverse abilities, including autistic and disabled children,
                which strengthened my patience, adaptability, and ability to
                communicate clearly under pressure. <br></br>
                <br></br>
                That same instinct staying calm, watching for what others miss,
                and acting fast when it matters is what draws me to
                cybersecurity and software engineering. Threats, like drowning
                risks, rarely announce themselves; they're caught by someone
                paying close attention who's trained to react before it's too
                late. Alongside my CS studies, I worked as a warehouse associate
                and courier for DHL Express, roles that sharpened my discipline,
                reliability, and ability to perform under pressure and tight
                deadlines.<br></br>
                <br></br>
                My focus now is cybersecurity protecting systems with the same
                vigilance I once used to protect people, and bringing that same
                sense of responsibility to the world of security.
              </div>
            </div>
          </div>
        </div>
        <div className=" w-full h-px bg-gray-700 mt-20 md:mt-20"></div>

        <div
          id="experience"
          className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0"
        >
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Side - Experience */}
            <div className="flex-1">
              <div className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
                // Experience
              </div>

              {/* Experience 1 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center self-stretch shrink-0">
                  <div className="rounded-full bg-teal-400 size-3 animate-pulse"></div>
                  <div className="flex-1 w-px bg-gray-700 mt-2 -mb-2"></div>
                </div>

                <div className="flex flex-col items-start">
                  <p className="text-teal-400 font-mono font-medium text-sm md:text-lg">
                    [2026 - Present]
                  </p>
                  <p className="text-white font-sans font-medium text-sm md:text-lg">
                    Software Engineer
                  </p>
                  <p className="text-gray-600 font-mono font-medium text-sm md:text-md">
                    Oncor Cable Inc., Mississauga, ON
                  </p>
                  <ul className="text-gray-400 font-mono font-medium text-sm md:text-md list-disc pl-5 space-y-1 mt-1">
                    <li>
                      Built and maintain the company website and internal CRM,
                      inventory, and pricing applications using React,
                      TypeScript, Vite, Supabase, and PostgreSQL.
                    </li>
                    <li>
                      Integrated QuickBooks and Bank of Canada APIs to
                      synchronize business data and support USD/CAD pricing
                      workflows.
                    </li>
                    <li>
                      Created scheduled n8n automations to keep external data
                      synchronized and reduce manual work.
                    </li>
                    <li>
                      Manage production applications with Git and GitHub,
                      troubleshooting issues and delivering new functionality as
                      requirements evolve.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 2 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center self-stretch shrink-0">
                  <div className="rounded-full bg-gray-700 size-3"></div>
                  <div className="flex-1 w-px bg-gray-700 mt-2 -mb-2"></div>
                </div>

                <div className="flex flex-col items-start">
                  <p className="text-teal-400 font-mono font-medium text-sm md:text-lg">
                    [2026]
                  </p>
                  <p className="text-white font-sans font-medium text-sm md:text-lg">
                    B.Sc. Computer Science
                  </p>
                  <p className="text-gray-600 font-mono font-medium text-sm md:text-md">
                    York University, Toronto, ON
                  </p>
                  <p className="text-gray-400 font-mono font-medium text-sm md:text-md">
                    Bachelor's degree in Computer Science with a strong
                    foundation in programming, software development, algorithms,
                    databases, and computer systems.
                  </p>
                </div>
              </div>

              {/* Experience 3 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center self-stretch shrink-0">
                  <div className="rounded-full bg-gray-700 size-3"></div>
                  <div className="flex-1 w-px bg-gray-700 mt-2 -mb-2"></div>
                  <div className="rounded-full bg-gray-700 size-3 mt-2"></div>
                </div>

                <div className="flex flex-col items-start">
                  <p className="text-teal-400 font-mono font-medium text-sm md:text-lg">
                    [2021 - 2026]
                  </p>
                  <p className="text-white font-sans font-medium text-sm md:text-lg">
                    Warehouse Associate & Courier
                  </p>
                  <p className="text-gray-600 font-mono font-medium text-sm md:text-md">
                    DHL Express, Scarborough, ON
                  </p>
                  <p className="text-gray-400 font-mono font-medium text-sm md:text-md">
                    Responsible for receiving, organizing, and delivering goods
                    while ensuring accurate inventory handling, timely
                    shipments, and safe transportation of packages.
                  </p>
                </div>
              </div>

              {/* Experience 4 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center self-stretch shrink-0">
                  <div className="rounded-full bg-gray-700 size-3"></div>
                  <div className="flex-1 w-px bg-gray-700 mt-2"></div>
                </div>

                <div className="flex flex-col items-start">
                  <p className="text-teal-400 font-mono font-medium text-sm md:text-lg">
                    [2018 - 2021]
                  </p>
                  <p className="text-white font-sans font-medium text-sm md:text-lg">
                    Swim Instructor & Lifeguard
                  </p>
                  <p className="text-gray-600 font-mono font-medium text-sm md:text-md">
                    City of Brampton, Brampton, ON
                  </p>
                  <p className="text-gray-400 font-mono font-medium text-sm md:text-md">
                    Taught swimming techniques to individuals of all ages while
                    ensuring water safety, monitoring pool activities, and
                    responding effectively to emergencies.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - White Box */}
            <div className="w-full grid grid-cols-3 items-center justify-center max-w-md ">
              <p className="text-teal-400 font-mono text-sm md:text-xl text-left col-span-3">
                // Stack
              </p>
              <figure className="max-w-sm">
                <img
                  src={python}
                  alt="Python"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  PYTHON
                </figcaption>
              </figure>

              <figure className="max-w-sm">
                <img
                  src={react}
                  alt="React"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  REACT
                </figcaption>
              </figure>

              <figure className="max-w-sm">
                <img
                  src={git}
                  alt="Git"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  GIT
                </figcaption>
              </figure>

              <figure className="max-w-sm">
                <img
                  src={typescript}
                  alt="TypeScript"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  TYPESCRIPT
                </figcaption>
              </figure>

              <figure className="max-w-sm">
                <img
                  src={html}
                  alt="HTML"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  HTML
                </figcaption>
              </figure>

              <figure className="max-w-sm">
                <img
                  src={css}
                  alt="CSS"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  CSS
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-gray-700 mt-20 md:mt-20"></div>
        <div
          id="projects"
          className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0"
        >
          <h1 className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
            // Projects
          </h1>
        </div>
        <div className="flex flex-col gap-4 md:gap-0 px-4 md:px-10 mt-5 md:mt-10 ">
          <div className="w-full max-w-7xl mx-auto mt-4 md:px-0 grid grid-cols-1 md:grid-cols-2 gap-3 ">
            <div className="group flex flex-col h-auto mx-auto gap-4 rounded-xl border border-gray-800 bg-gray-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gray-600  hover:shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-mono text-lg font-semibold text-white">
                  VulnMart{" "}
                  <span className="text-teal-400 italic"> (in-progress)</span>
                </h3>
                <a
                  href={"https://github.com/nicholas-bekharry/VulnMart"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View repository on GitHub"
                  className="shrink-0 text-gray-400 transition-colors hover:text-white"
                >
                  <img src={github} alt="" className="h-5 w-5 invert" />
                </a>
              </div>

              <p className="font-mono text-sm leading-relaxed text-gray-400">
                VulnMart is an intentionally vulnerable e-commerce web
                application built as a training ground for web application
                security testing.
              </p>

              <a
                href={"https://github.com/nicholas-bekharry/VulnMart"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 py-2 text-sm text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
              >
                <img src={github} alt="" className="h-4 w-4 invert" />
                View repo
              </a>
            </div>

            <div className="group flex flex-col h-auto mx-auto gap-4 rounded-xl border border-gray-800 bg-gray-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gray-600  hover:shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-mono text-lg font-semibold text-white">
                  Username Enumeration via Response Timing
                </h3>
                <a
                  href={
                    "https://github.com/nicholas-bekharry/cybersecurity-writeups/blob/main/writeups/username-enumeration-response-timing-writeup.md"
                  }
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View repository on GitHub"
                  className="shrink-0 text-gray-400 transition-colors hover:text-white"
                >
                  <img src={github} alt="" className="h-5 w-5 invert" />
                </a>
              </div>

              <p className="font-mono text-sm leading-relaxed text-gray-400">
                Exploited response timing variations to identify valid
                credentials in the application's authentication mechanism.
              </p>

              <a
                href={
                  "https://github.com/nicholas-bekharry/cybersecurity-writeups/blob/main/writeups/username-enumeration-response-timing-writeup.md"
                }
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 py-2 text-sm text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
              >
                <img src={github} alt="" className="h-4 w-4 invert" />
                View repo
              </a>
            </div>
          </div>
          <div className="relative left-1/2 -translate-x-1/2 w-screen h-px bg-gray-700 mt-10 md:mt-10"></div>

          <div
            id="contact"
            className="w-full max-w-7xl mx-auto mt-5 md:mt-10  md:px-0"
          >
            <h1 className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
              // Contact
            </h1>
          </div>

          <div className="w-full max-w-7xl mx-auto bg-gray-900 rounded mt-4 border border-gray-700 p-5 md:p-10 text-white font-mono text-base md:text-lg transition-all duration-300 hover:shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: pitch */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono font-medium tracking-widest text-emerald-400 uppercase">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
                  </span>
                  Open to new opportunities
                </span>

                <h1 className="text-white font-sans font-bold text-2xl md:text-4xl mt-3">
                  Looking for a software engineer?
                </h1>
                <p className="text-gray-400 font-mono font-medium text-md md:text-xl mt-2 md:w-xl">
                  I build practical web applications, business systems, and
                  security-minded solutions. Let's connect to discuss how I can
                  contribute to your team.
                </p>
              </div>

              {/* Right: contact list */}
              <div className="md:border-l md:border-gray-700 md:pl-12">
                <p className="text-gray-400 font-mono font-medium text-md md:text-xl mb-2">
                  Let's connect
                </p>

                <div className="flex flex-col -mx-2">
                  <a
                    href="mailto:nicholas.bekharry@yahoo.ca"
                    className="group flex items-center justify-between gap-2 rounded px-2 py-2 border border-transparent hover:border-gray-700 hover:bg-gray-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Mail className="inline-block size-4 mb-0.5 mr-0.5" />
                      <span className="text-teal-400 group-hover:underline">
                        nicholas.bekharry@yahoo.ca
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-gray-600 group-hover:text-teal-400 -translate-x-1 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/nicholas-bekharry-a3055a418"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 rounded px-2 py-2 border border-transparent hover:border-gray-700 hover:bg-gray-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <img
                        src={linkedin}
                        alt=""
                        className="inline-block size-4 mb-0.5 mr-0.5"
                      />
                      <span className="text-teal-400 group-hover:underline">
                        linkedin.com/nicholas-bekharry
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-gray-600 group-hover:text-teal-400 -translate-x-1 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                  </a>

                  <a
                    href="https://github.com/nicholas-bekharry"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 rounded px-2 py-2 border border-transparent hover:border-gray-700 hover:bg-gray-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <img
                        src={github}
                        alt=""
                        className="inline-block size-4 mb-0.5 mr-0.5 invert"
                      />
                      <span className="text-teal-400 group-hover:underline">
                        github.com/nicholas-bekharry
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-gray-600 group-hover:text-teal-400 -translate-x-1 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0">
          <div className="text-gray-400 font-mono font-medium text-sm md:text-md text-left">
            &copy; 2026 Nicholas Bekharry. All rights reserved. Built with
            React, TypeScript, Vite, and TailwindCSS.
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
