import { experience } from "../data/experience";
import ExperienceItem from "./ExperienceItem";
import Stack from "./Stack";

export default function Experience() {
  return (
    <div
      id="experience"
      className="w-full max-w-7xl mx-auto mt-10 px-4 md:px-0"
    >
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side - Experience */}
        <div className="flex-1">
          <div className="text-teal-400 font-mono font-medium text-sm md:text-xl text-left">
            // Experience
          </div>

          {experience.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </div>

        <Stack />
      </div>
    </div>
  );
}
