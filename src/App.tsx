import "./App.css";
import { Shield, MapPin } from "lucide-react";
import python from "./assets/python.svg";
import css from "./assets/css.svg";
import git from "./assets/git.svg";
import react from "./assets/react.svg";
import html from "./assets/html.svg";
import linkedin from "./assets/linkedin.svg";
import postgresql from "./assets/postgresql.svg";

function App() {
  return (
    <>
      <div className="  bg-black">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="background-motion-bar absolute left-0 top-0 h-15 w-full rounded-full bg-gradient-to-r from-teal-400/70 via-teal-300/80 to-teal-400/70 opacity-15 blur-xl shadow-[0_0_80px_rgba(45,212,191,0.45)]"></div>
        </div>
        {/* HEADER */}
        <header className="sticky top-0 z-20 w-full border-b border-slate-800 bg-black">
          <div className="w-full flex h-20 items-center justify-between px-4 md:px-10">
            <div className="flex shrink-0 items-center">
              <a
                href="#"
                className="text-2xl md:text-3xl font-bold text-white flex font-mono"
              >
                <Shield className="size-6 md:size-8"></Shield>NB
              </a>
            </div>

            <nav className="flex items-center space-x-3 md:space-x-6 text-xs md:text-base font-medium text-white">
              <a href="#" className="transition-colors hover:text-slate-500">
                ABOUT
              </a>
              <a
                href="#"
                className="hidden sm:inline transition-colors hover:text-slate-500"
              >
                EXPERIENCE
              </a>
              <a
                href="#"
                className="hidden sm:inline transition-colors hover:text-slate-500"
              >
                ACTIVITY LOG
              </a>
              <a href="#" className="transition-colors hover:text-slate-500">
                CONTACT
              </a>
            </nav>
          </div>
        </header>

        {/* CONTENT */}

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
              <div className="text-4xl sm:text-6xl md:text-8xl ">NICHOLAS</div>
              <div className="text-4xl sm:text-6xl md:text-8xl ">BEKHARRY</div>
            </div>

            <div className="text-gray-400 text-base sm:text-lg md:text-2xl mt-0 md:mt-0">
              Software Engineer with a focus on offensive security and
              penetration testing.
            </div>
            <button className="mt-5 md:mt-5 mr-2 md:mr-5 p-2 md:p-4 bg-teal-400 rounded-sm hover:cursor-pointer hover:border-teal-400 hover:text-teal-400 hover:bg-transparent hover:border text-black font-medium text-sm md:text-lg">
              [VIEW PROJECTS]
            </button>
            <button className="mt-2 md:mt-0 p-2 md:p-4 bg-transparent rounded-sm border border-gray-600 hover:cursor-pointer hover:border-teal-400 hover:text-teal-400 text-white font-medium text-sm md:text-lg">
              [CONTACT]
            </button>
          </div>

          {/* TERMINAL */}
          <div className="w-full h-85 md:w-170 md:h-125 bg-gray-900 rounded-2xl border-gray-800 border overflow-hidden font-mono shrink-0">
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
                  <div className="w-24 md:w-28 whitespace-nowrap">443/tcp</div>
                  <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                  <div>home-labs</div>
                </div>

                <div className="flex gap-3 md:gap-5 py-0.5">
                  <div className="w-24 md:w-28 whitespace-nowrap">8080/tcp</div>
                  <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                  <div>writeups</div>
                </div>

                <div className="flex gap-3 md:gap-5 py-0.5 pb-2">
                  <div className="w-24 md:w-28 whitespace-nowrap">22/tcp</div>
                  <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                  <div>job-search</div>
                </div>
              </div>

              <div className="text-teal-400 pb-2">
                $ <span className="text-white">echo $STATUS</span>
              </div>
              <div className="text-gray-500 pb-2">OPEN_TO_OPPORTUNITIES</div>
              <div className="w-2.5 h-5 bg-teal-400 animate-blink"></div>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-gray-700 mt-10 md:mt-30"></div>

        {/* ABOUT */}

        <div className="text-teal-400 font-mono font-medium text-sm md:text-1xl mt-10 w-full max-w-7xl mx-auto px-4 md:px-0">
          <span className="font-bold">// About</span>
          <div className="h-auto w-full max-w-7xl mx-auto bg-gray-900 rounded mt-4 border border-gray-700 p-5 md:p-10 text-white font-mono text-base md:text-lg">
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
                <div className="mt-1 text-white md:mt-0">Recent Graduate</div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>STACK</div>
                <div className="mt-1 text-white md:mt-0 whitespace-normal">
                  React, TypeScript, TailwindCSS, Python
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
                <div className="mt-1 text-white md:mt-0">
                  <span className="animate-pulse shadow-teal-400 text-teal-400 inline-block mr-1 mb-0.5 shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
                    <div className="size-2 bg-teal-400 rounded-full"></div>
                  </span>
                  Actively Job Hunting
                </div>
              </div>
              <div className="flex flex-col gap-1 md:block">
                <div>CLEARANCE</div>
                <div className="mt-1 text-white md:mt-0 whitespace-normal">
                  Open to Full-Time & Internships
                </div>
              </div>
              <div className="mt-1 text-gray-400 font-mono text-sm md:text-lg md:col-span-3">
                I'm a Computer Science graduate with a background that might
                seem unconventional for tech. I spent years as a lifeguard,
                where I saved five people from drowning and helped locate
                missing children. I also taught swimming lessons, including to
                autistic and disabled children, which taught me patience,
                adaptability, and how to communicate clearly under pressure.{" "}
                <br></br>
                <br></br>
                That instinct staying calm, watching for what others miss, and
                acting fast when it matters is what draws me to cybersecurity
                and ethical hacking now. Alongside my CS studies, I worked as a
                warehouse associate and courier for DHL Express. But my real
                focus has been building toward cybersecurity, protecting systems
                with the same vigilance I once used to protect people.<br></br>
                <br></br> I'm looking to bring that same sense of responsibility
                to the world of security.
              </div>
            </div>
          </div>
        </div>
        <div className=" w-full h-px bg-gray-700 mt-20 md:mt-20"></div>

        <div className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Side - Experience */}
            <div className="flex-1">
              <div className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
                // Experience
              </div>

              {/* Experience 1 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center shrink-0">
                  <div className="rounded-full bg-teal-400 size-3 animate-pulse"></div>
                  <div className="h-25 w-px bg-gray-700 mt-2"></div>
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

              {/* Experience 2 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center shrink-0">
                  <div className="rounded-full bg-gray-700 size-3"></div>
                  <div className="h-25 w-px bg-gray-700 mt-2"></div>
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

              {/* Experience 3 */}
              <div className="flex items-start mt-2 gap-6">
                <div className="flex flex-col items-center shrink-0">
                  <div className="rounded-full bg-gray-700 size-3"></div>
                  <div className="h-25 w-px bg-gray-700 mt-2"></div>
                  <div className="rounded-full bg-gray-700 size-3 mt-2"></div>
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
            <div className="w-full lg:w-[600px] h-[500px] flex flex-col grid grid-cols-3 items-center justify-center ">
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
                  src={postgresql}
                  alt="PostgreSQL"
                  className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                ></img>
                <figcaption className="mt-2 text-center text-sm text-white">
                  POSTGRESQL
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
      </div>
    </>
  );
}

export default App;
