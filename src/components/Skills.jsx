import { useState } from "react";
import { skillCategories, skillPhases } from "../data/skills";
import { projectsData } from "../data/projects";

export default function Skills() {
  const [pick, setPick] = useState(null); // { type: "project" | "skill", value }
  const toggle = (type, value) =>
    setPick(
      pick?.type === type && pick.value === value ? null : { type, value },
    );
  const project =
    pick?.type === "project"
      ? projectsData.find((p) => p.slug === pick.value)
      : null;
  const skill = pick?.type === "skill" ? pick.value : null;
  const extras = project?.stack.filter(
    (s) => !skillCategories.some((c) => c.skills.includes(s)),
  );

  const chip = (name, list) => {
    const on = project ? project.stack.includes(name) : skill === name;
    return (
      <button
        key={name}
        style={{ "--i": Math.max(project?.stack.indexOf(name) ?? 0, 0) }}
        aria-pressed={on}
        onClick={() => toggle("skill", name)}
        className={`${list ? "skill-line text-base! py-1!" : "skill-pill text-sm! px-4! py-1.5!"} ${on ? "is-on" : pick ? "is-off" : ""}`}
      >
        {name}
      </button>
    );
  };

  return (
    <section id="skills" className="section-shell">
      <p className="font-mono text-sm text-[#FF5FA2]">02 / SKILLS</p>
      <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">
        Stack &amp; capabilities.
      </h2>
      <div className="stack-bar">
        {projectsData.map((p) => {
          const on =
            project?.slug === p.slug || (skill && p.stack.includes(skill));
          return (
            <button
              key={p.slug}
              aria-pressed={!!on}
              onClick={() => toggle("project", p.slug)}
              className="stack-tab text-sm! px-5! py-2!"
            >
              {p.name}
            </button>
          );
        })}
      </div>
      <p role="status" className="min-h-6 text-sm text-gray-400">
        {project && (
          <>
            {project.name} uses {project.stack.length} tools
            {extras.length > 0 && `, including ${extras.join(", ")}`}.{" "}
            <a
              className="pink-link underline"
              href={`#/project/${project.slug}`}
            >
              View project
            </a>
          </>
        )}
        {skill &&
          (projectsData.some((p) => p.stack.includes(skill))
            ? `Projects using ${skill} are highlighted.`
            : `${skill} isn’t listed in these projects yet.`)}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {skillPhases.map((g) => (
          <article
            key={g.phase}
            className="rounded-xl border border-gray-800 bg-[#131518] p-6 md:p-7"
          >
            <div className="flex flex-wrap justify-between gap-2 font-mono text-sm">
              <span className="text-[#FF5FA2]">{g.phase}</span>
              <span className="text-gray-400">{g.label}</span>
            </div>
            <p className="mt-3 text-base text-gray-400">{g.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => chip(item.name))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {skillCategories.map((c) => (
          <div key={c.title} className="border-t border-gray-800 pt-4">
            <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
            <div className="mt-2 flex flex-col items-start">
              {c.skills.map((n) => chip(n, true))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
