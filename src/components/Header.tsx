import { useState } from "react";
import { Shield } from "lucide-react";
import { navigation } from "../data/navigation";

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

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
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
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-slate-500"
            >
              {item.label}
            </a>
          ))}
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
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 transition-colors hover:bg-slate-900 hover:text-teal-400"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
