import React, { useState } from "react";
import { projectsData } from "../data/projects";

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="mt-28 border-t border-gray-700 pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">05 / PROJECTS</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Selected Work
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          CLICK VIEW MORE FOR STACK, CLIENT REPO & CHALLENGES
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {projectsData.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-xl border border-gray-800 bg-[#131518] overflow-hidden"
          >
            <div>
              <img
                src={project.image}
                alt={project.name}
                className="h-48 w-full object-cover border-b border-gray-800"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  {project.shortDesc}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="btn btn-sm bg-[#FF5FA2] text-black hover:bg-[#f77fb1] border-0 font-sans"
              >
                View More / Details
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-gray-700 bg-[#0D0E10] p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] text-[#FF5FA2]">
                  PROJECT CASE STUDY
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="btn btn-sm btn-ghost text-gray-300"
              >
                Close
              </button>
            </div>

            <p className="mt-4 text-gray-300">{selected.shortDesc}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gray-700 px-3 py-1 font-mono text-[11px]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-3 text-sm text-gray-300">
              <p>
                <span className="font-mono text-[#FF5FA2]">Challenges: </span>
                {selected.challenges}
              </p>
              <p>
                <span className="font-mono text-[#FF5FA2]">Future Plans: </span>
                {selected.improvements}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm bg-[#FF5FA2] text-black hover:bg-[#f77fb1] border-0"
              >
                Live Project
              </a>
              <a
                href={selected.clientRepo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline border-gray-700 text-[#ededef]"
              >
                Client GitHub Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
