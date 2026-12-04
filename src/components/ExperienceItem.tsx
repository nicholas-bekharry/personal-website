import type { ExperienceEntry } from "../data/experience";

interface ExperienceItemProps {
  entry: ExperienceEntry;
}

export default function ExperienceItem({ entry }: ExperienceItemProps) {
  return (
    <div className="flex items-start mt-2 gap-6">
      <div className="flex flex-col items-center self-stretch shrink-0">
        <div
          className={`rounded-full size-3 ${entry.current ? "bg-teal-400 animate-pulse" : "bg-gray-700"}`}
        />
        <div className="flex-1 w-px bg-gray-700 mt-2 -mb-2" />
      </div>
      <div className="flex flex-col items-start">
        <p className="text-teal-400 font-mono font-medium text-sm md:text-lg">
          [{entry.period}]
        </p>
        <p className="text-white font-sans font-medium text-sm md:text-lg">
          {entry.title}
        </p>
        <p className="text-gray-600 font-mono font-medium text-sm md:text-md">
          {entry.organization}
        </p>
        {entry.highlights ? (
          <ul className="text-gray-400 font-mono font-medium text-sm md:text-md list-disc pl-5 space-y-1 mt-1">
            {entry.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 font-mono font-medium text-sm md:text-md">
            {entry.description}
          </p>
        )}
      </div>
    </div>
  );
}
