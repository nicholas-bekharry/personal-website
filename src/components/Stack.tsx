import { skills } from "../data/skills";

export default function Stack() {
  return (
    <div className="w-full grid grid-cols-3 items-center justify-center max-w-md ">
      <p className="text-teal-400 font-mono text-sm md:text-xl text-left col-span-3">
        // Stack
      </p>
      {skills.map((skill) => (
        <figure key={skill.name} className="max-w-sm">
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-full h-auto rounded-lg grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
          />
          <figcaption className="mt-2 text-center text-sm text-white">
            {skill.name.toUpperCase()}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
