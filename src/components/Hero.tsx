export default function Hero() {
  return (
    <>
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
            <div className="text-4xl sm:text-6xl md:text-8xl ">NICHOLAS</div>
            <div className="text-4xl sm:text-6xl md:text-8xl ">BEKHARRY</div>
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
                <div className="w-24 md:w-28 whitespace-nowrap">443/tcp</div>
                <div className="w-16 md:w-20 whitespace-nowrap">open</div>
                <div>company-websites</div>
              </div>

              <div className="flex gap-3 md:gap-5 py-0.5">
                <div className="w-24 md:w-28 whitespace-nowrap">8080/tcp</div>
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
    </>
  );
}
