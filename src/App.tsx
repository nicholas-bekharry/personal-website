import "./App.css";
import { Shield } from "lucide-react";
function App() {
  return (
    <>
      <div className="w-screen h-screen bg-black">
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
      </div>
    </>
  );
}

export default App;
