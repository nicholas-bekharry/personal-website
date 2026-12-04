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
            I'm a Computer Science graduate focused on software engineering and
            full-stack development. I enjoy breaking down complex problems,
            understanding how systems fit together, and building reliable,
            practical software. My interest in cybersecurity also shapes how I
            approach development, with attention to security and the details that
            affect the people using a system.
            <br></br>
            <br></br>
            My experience outside tech has shaped how I work as an engineer.
            As a lifeguard, I rescued five people from drowning and helped locate
            missing children, learning to stay calm, assess situations quickly,
            and act with care. Teaching swimming to children with a range of
            abilities, including autistic and disabled children, helped me build
            patience and adapt my communication to each person. Alongside my
            studies, my work as a warehouse associate and courier for DHL Express
            taught me to balance priorities and follow through under tight
            deadlines. I bring those habits to software development: clear
            communication, thoughtful problem-solving, and ownership of my work.
            <br></br>
            <br></br>
            I'm looking for software engineering opportunities where I can
            contribute to useful products, learn from experienced engineers,
            and grow as a developer. I bring curiosity, a calm approach to
            challenges, and a commitment to building software people can depend on.
          </div>
        </div>
      </div>
    </div>
  );
}
