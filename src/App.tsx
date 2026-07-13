import "./App.css";
import { Shield, MapPin } from "lucide-react";
function App() {
  return (
    <>
      <div className="relative isolate min-h-screen overflow-hidden bg-black">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="background-motion-bar absolute left-0 top-0 h-12 w-full rounded-full bg-gradient-to-r from-teal-400/70 via-teal-300/80 to-teal-400/70 opacity-15 blur-xl shadow-[0_0_80px_rgba(45,212,191,0.45)]"></div>
        </div>

        {/* HEADER */}
        <header className="sticky top-0 z-10 w-full border-b border-slate-800 backdrop-blur-md">
          <div className="mx-auto flex h-20 items-center justify-between ">
            <div className="flex shrink-0 items-center">
              <a
                href="#"
                className="text-3xl font-bold text-white flex font-mono"
              >
                <Shield className=""></Shield>NB
              </a>
            </div>

            <nav className="flex items-center space-x-6 text-l font-medium text-white pr-2">
              <a href="#" className="transition-colors hover:text-slate-500">
                ABOUT
              </a>
              <a href="#" className="transition-colors hover:text-slate-500">
                EXPERIENCE
              </a>
              <a href="#" className="transition-colors hover:text-slate-500">
                ACTIVITY LOG
              </a>
              <a href="#" className="transition-colors hover:text-slate-500">
                CONTACT
              </a>
            </nav>
          </div>
        </header>

        {/* CONTENT */}

        <div className="relative z-10 pt-15 flex justify-between items-start px-10">
          {/* Left Side */}
          <div className="max-w-2xl">
            <div className="text-white font-bold pt-10">
              <div className="text-teal-400 font-mono">
                <span className="animate-pulse shadow-teal-400 text-teal-400 inline-block mr-1 mb-0.5 shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
                  <div className="size-2 bg-teal-400 rounded-full"></div>
                </span>
                COMPUTER SCIENCE GRADUATE & ETHICAL HACKER
              </div>
              <div className="text-8xl">NICHOLAS</div>
              <div className="text-8xl">BEKHARRY</div>
            </div>

            <div className="text-gray-400 text-2xl">
              Computer Science graduate with a passion for cybersecurity, threat
              detection, and continuous learning.
              <button className="mt-5 mr-5 p-4 bg-teal-400 rounded-sm  hover:cursor-pointer   hover:border-teal-400 hover:text-teal-400 hover:bg-transparent hover:border text-black font-medium text-lg">
                [VIEW PROJECTS]
              </button>
              <button className=" p-4 bg-transparent rounded-sm border border-gray-600  hover:cursor-pointer hover:border-teal-400 hover:text-teal-400 text-white font-medium text-lg">
                [CONTACT]
              </button>
            </div>
          </div>

          {/* TERMINAL */}
          <div className="w-150 h-110 bg-gray-900  rounded-2xl border-gray-800 border overflow-hidden font-mono">
            <div className="h-10 w-full bg-gray-950 border-b-2 border-gray-800 flex flex-row items-center p-5 gap-2">
              <div className="rounded-full bg-red-500 size-3"></div>
              <div className="rounded-full bg-yellow-500 size-3"></div>
              <div className="rounded-full bg-green-500 size-3"></div>
              <div className="text-gray-500">nicholas@bekharry: ~</div>
            </div>
            <div className="pl-5 pt-2">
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
              <div className="font-mono text-sm text-gray-500">
                <div className="flex gap-4 pb-1">
                  <div className="w-20">PORT</div>
                  <div className="w-16">STATE</div>
                  <div>SERVICE</div>
                </div>

                <div className="flex gap-4 py-0.5">
                  <div className="w-20">443/tcp</div>
                  <div className="w-16">open</div>
                  <div>home-labs</div>
                </div>

                <div className="flex gap-4 py-0.5">
                  <div className="w-20">8080/tcp</div>
                  <div className="w-16">open</div>
                  <div>writeups</div>
                </div>

                <div className="flex gap-4 py-0.5 pb-2">
                  <div className="w-20">22/tcp</div>
                  <div className="w-16">open</div>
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
        <div className="w-screen h-px bg-gray-700 mt-30"></div>
        {"ABOUT PAGE"}
        <div className="text-teal-400 font-mono font-medium text-1xl mt-10 w-full max-w-7xl mx-auto">
          <span className="font-bold">// About</span>
          <div className="h-auto w-full max-w-7xl mx-auto bg-gray-900 rounded mt-4 border border-gray-700 p-10 text-white font-mono text-lg">
            <div className="flex items-center justify-between font-bold font-sans text-2xl">
              <span>Personal Security Profile</span>
              <div className="ml-4 p-2 border border-gray-600 bg-gray-800 rounded text-xs flex items-center justify-center text-gray-400 font-mono">
                Public // Non-Classified
              </div>
            </div>
            <div className=" border border-dashed border-gray-500 mt-5"></div>

            <div className="mt-5 grid grid-cols-[2fr_2fr_2fr] gap-10 text-gray-400 font-mono text-md">
              <div>SUBJECT</div>
              <div>ROLE</div>
              <div>FOCUS</div>
            </div>

            <div className="mt-1 grid grid-cols-[2fr_2fr_2fr] gap-10 text-white font-mono text-md">
              <div className="truncate">Nicholas Bekharry</div>
              <div className="truncate">Recent Graduate</div>
              <div className="whitespace-normal">
                Ethical Hacking, security, and Software Development
              </div>
            </div>

            <div className="mt-5 grid grid-cols-[2fr_2fr_2fr] gap-10 text-gray-400 font-mono text-md">
              <div>LOCATION</div>
              <div>STATUS</div>
              <div>CLEARANCE</div>
            </div>

            <div className="mt-1 grid grid-cols-[2fr_2fr_2fr] gap-10 text-white font-mono text-md">
              <div className="truncate">
                <MapPin className="inline-block size-4 mb-0.5 mr-0.5" />
                Brampton, ON <br></br>(Open to Relocate)
              </div>
              <div className="">
                <span className="animate-pulse shadow-teal-400 text-teal-400 inline-block mr-1 mb-0.5 shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
                  <div className="size-2 bg-teal-400 rounded-full"></div>
                </span>
                Actively Job Hunting
              </div>
              <div className="whitespace-normal">
                Open to Full-Time & Internships
              </div>
              <div className="mt-1 text-gray-400 font-mono text-md col-span-3">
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
        <div className="w-screen h-px bg-gray-700 mt-20"></div>
        <div className="text-teal-400 font-mono font-medium text-1xl mt-10 w-full max-w-7xl mx-auto">
          // Experience
        </div>
        <div className="rounded-full bg-teal-400 size-3 animate-bounce"></div>
      </div>
    </>
  );
}

export default App;
