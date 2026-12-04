import { MapPin } from "lucide-react";

export default function About() {
  return (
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
            I'm a Computer Science graduate with a background that might seem
            unconventional for tech. I spent years as a lifeguard, where I saved
            five people from drowning and helped locate missing children. I also
            taught swimming lessons to children of diverse abilities, including
            autistic and disabled children, which strengthened my patience,
            adaptability, and ability to communicate clearly under pressure.{" "}
            <br></br>
            <br></br>
            That same instinct staying calm, watching for what others miss, and
            acting fast when it matters is what draws me to cybersecurity and
            software engineering. Threats, like drowning risks, rarely announce
            themselves; they're caught by someone paying close attention who's
            trained to react before it's too late. Alongside my CS studies, I
            worked as a warehouse associate and courier for DHL Express, roles
            that sharpened my discipline, reliability, and ability to perform
            under pressure and tight deadlines.<br></br>
            <br></br>
            My focus now is cybersecurity protecting systems with the same
            vigilance I once used to protect people, and bringing that same
            sense of responsibility to the world of security.
          </div>
        </div>
      </div>
    </div>
  );
}
