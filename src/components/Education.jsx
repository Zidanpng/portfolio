import React from "react";

const Education = () => {
  return (
    <section id="education" className="mt-28 border-t border-gray-700 pt-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[12px] text-[#FF5FA2]">03 / EDUCATION</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Educational Qualification
          </h2>
        </div>
        <p className="font-mono text-[12px] text-gray-400">
          ACADEMIC BACKGROUND
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            BACHELOR&apos;S (IN PROGRESS)
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#ededef]">
            B.Eng. / Bachelor&apos;s in CST — Jiamusi University
          </h3>
          <p className="mt-1 font-mono text-xs text-gray-400">2025 – Present</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Focus: Computer Science &amp; Technology, full-stack web
            engineering, TypeScript, databases, and coursework builds.
          </p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-[#131518] p-6">
          <p className="font-mono text-[12px] text-[#FF5FA2]">
            HSC (HIGHER SECONDARY)
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#ededef]">
            Higher Secondary Certificate — Rajshahi Collegiate School &amp;
            College
          </h3>
          <p className="mt-1 font-mono text-xs text-gray-400">
            Science · Completed
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            Completed higher secondary studies prior to beginning undergraduate
            CST coursework.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
