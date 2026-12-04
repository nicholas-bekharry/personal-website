import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-black">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="background-motion-bar absolute left-0 top-0 h-15 w-full rounded-full bg-linear-to-r from-teal-400/70 via-teal-300/80 to-teal-400/70 opacity-15 blur-xl shadow-[0_0_80px_rgba(45,212,191,0.45)]" />
        </div>
        <Header />
        <Hero />
      </div>
      <About />
      <div className="w-full h-px bg-gray-700 mt-20 md:mt-20" />
      <Experience />
      <div className="w-full h-px bg-gray-700 mt-20 md:mt-20" />
      <Projects />
      <div className="flex flex-col gap-4 md:gap-0 px-4 md:px-10">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
