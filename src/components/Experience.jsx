import React from "react";

const Experience = () => {
  return (
    <section id="experience" className="mt-28 border-t border-gray-700 pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            04 / EXPERIENCE
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Experience &amp; Builds
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          COURSEWORK · APIs · SCHEMAS
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            FULL-STACK &amp; TYPESCRIPT COURSEWORK
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#ededef]">
            Frontend, APIs &amp; TypeScript Exercises
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Built React interfaces, Express/Node APIs, database schemas, and
            TypeScript assignments (interfaces, OOP inheritance, async promises)
            published under{" "}
            <span className="font-mono text-gray-200">Zidanpng</span>.
          </p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-gray-400">
            ENVIRONMENT &amp; TOOLING
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#ededef]">
            Cross-Border Dev Setup &amp; Debugging
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Maintained local Windows + Git workflows and resolved proxy/routing
            issues to keep builds, package installs, and deployments running.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
