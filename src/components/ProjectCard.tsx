import github from "../assets/github.svg";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex flex-col h-auto mx-auto gap-4 rounded-xl border border-gray-800 bg-gray-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gray-600 hover:shadow-[0px_0px_15px_rgba(45,212,191,0.45)]">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-mono text-lg font-semibold text-white">
          {project.title}
          {project.status && (
            <span className="text-teal-400 italic"> ({project.status})</span>
          )}
        </h3>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} on GitHub`}
          className="shrink-0 text-gray-400 transition-colors hover:text-white"
        >
          <img src={github} alt="" className="h-5 w-5 invert" />
        </a>
      </div>
      <p className="font-mono text-sm leading-relaxed text-gray-400">
        {project.description}
      </p>
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 py-2 text-sm text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
      >
        <img src={github} alt="" className="h-4 w-4 invert" />
        View repo
      </a>
    </div>
  );
}
