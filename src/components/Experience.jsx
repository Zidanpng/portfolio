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
            Experience &amp; Awards
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          COURSEWORK · COMPETITIONS · BUILDS
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6 md:col-span-2">
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            HONORS &amp; AWARDS · 2026
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#ededef]">
            Bronze Medal (3rd Prize) — BRICS Belt and Road Skills Development
            and Technological Innovation Competition
          </h3>
          <p className="mt-1 font-mono text-xs text-gray-400">
            Domestic Finals · Third AI + Intelligent Production Line Digital
            Technology Application Competition (2026).
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Competed as part of a team in the national finals, applying AI and
            digital technology to intelligent production line scenarios.
            Recognized for technical execution, problem-solving, and system
            integration under competition time limits.
          </p>
        </div>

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
