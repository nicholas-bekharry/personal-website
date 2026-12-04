import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <>
      <div
        id="projects"
        className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0"
      >
        <h1 className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
          // Projects
        </h1>
      </div>
      <div className="flex flex-col gap-4 md:gap-0 px-4 md:px-10 mt-5 md:mt-10 ">
        <div className="w-full max-w-7xl mx-auto mt-4 md:px-0 grid grid-cols-1 md:grid-cols-2 gap-3 ">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="relative left-1/2 -translate-x-1/2 w-screen h-px bg-gray-700 mt-10 md:mt-10"></div>
      </div>
    </>
  );
}
