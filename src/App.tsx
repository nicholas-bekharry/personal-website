import "./App.css";
import { Shield } from "lucide-react";
function App() {
  return (
    <>
      <div className="w-screen h-screen bg-black">
        {/* HEADER */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-800 backdrop-blur-md">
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

        <div className="pt-15 flex justify-between items-start px-10">
          {/* Left Side */}
          <div className="max-w-2xl">
            <div className="text-white font-bold pt-10">
              <div className="text-teal-400 font-mono">
                <span className="size-5 animate-pulse shadow-teal-400  ">
                  ⬤
                </span>{" "}
                COMPUTER SCIENCE GRADUATE & ETHICAL HACKER
              </div>
              <div className="text-8xl">NICHOLAS</div>
              <div className="text-8xl">BEKHARRY</div>
            </div>

            <div className="text-gray-400 text-2xl">
              Recent Computer Science graduate with a passion for cybersecurity,
              threat detection, and continuous learning.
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
              <div className="text-gray-500 ">
                PORT&emsp;&emsp;STATE&emsp;&emsp;SERVICE
              </div>
              <div className="text-gray-500">
                443/tcp&emsp;&emsp;open&emsp;&emsp;home-labs
              </div>
              <div className="text-gray-500">
                443/tcp&emsp;&emsp;open&emsp;&emsp;home-labs
              </div>
              <div className="text-gray-500 pb-2">
                443/tcp&emsp;&emsp;open&emsp;&emsp;home-labs
              </div>

              <div className="text-teal-400 pb-2">
                $ <span className="text-white">echo $STATUS</span>
              </div>
              <div className="text-gray-500 pb-2">OPEN_TO_OPPORTUNITIES</div>
              <div className="w-2.5 h-5 bg-teal-400 animate-blink"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
