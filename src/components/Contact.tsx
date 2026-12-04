import { Mail, ArrowUpRight } from "lucide-react";
import linkedin from "../assets/linkedin.svg";
import github from "../assets/github.svg";

export default function Contact() {
  return (
    <>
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
    </>
  );
}
