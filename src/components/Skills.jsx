import React from "react";
import { skillCategories, skillPhases } from "../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="mt-28 border-t border-gray-700 pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">02 / SKILLS</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Stack & capabilities.
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          TWO CHRONOLOGICAL PHASES · NO INFLATED BARS
        </p>
      </div>

      {/* Unique differentiator: Two-phase progression timeline */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillPhases.map((group) => (
          <div
            key={group.phase}
            className="rounded-xl border border-gray-800 bg-[#131518] p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-[#FF5FA2]">
                {group.phase}
              </span>
              <span className="font-mono text-[11px] text-gray-400">
                {group.label}
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-400">{group.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className="rounded-full border border-gray-700 px-3 py-1 font-mono text-[12px] text-[#ededef]"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Categorized visual matrix */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="border-t border-gray-800 pt-5">
            <h3 className="font-display text-xl font-semibold">{cat.title}</h3>
            <ul className="mt-4 space-y-2 font-mono text-[13px] text-gray-300">
              {cat.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5FA2]" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
