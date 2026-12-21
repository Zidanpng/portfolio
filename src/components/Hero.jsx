import React, { useState } from "react";

const Hero = () => {
  const [resumeNote, setResumeNote] = useState("");

  const handleResumeClick = async (e) => {
    try {
      const res = await fetch("/resume.pdf", { method: "HEAD" });
      if (!res.ok) {
        e.preventDefault();
        setResumeNote(
          "Resume PDF not uploaded yet — button is wired and ready.",
        );
      }
    } catch {
      e.preventDefault();
      setResumeNote("Resume PDF not uploaded yet — button is wired and ready.");
    }
  };

  return (
    <section className="mt-12 md:mt-20">
      <div className="border-b-2 border-gray-700 pb-10 md:pb-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] sm:text-[12px] tracking-wide text-gray-300">
              FULL-STACK DEVELOPER · MERN &amp; NEXT.JS / TYPESCRIPT
            </p>
            <h1 className="mt-6 sm:mt-8 text-5xl sm:text-7xl md:text-8xl xl:text-9xl leading-[0.92] font-display font-semibold tracking-[-0.04em]">
              I design products <br className="hidden sm:block" />
              and build them.
            </h1>
          </div>

          <div className="w-full max-w-[220px] shrink-0 overflow-hidden rounded-xl border border-gray-800 bg-[#131518] self-start lg:self-end">
            <img
              src="https://scontent-sin6-2.xx.fbcdn.net/v/t39.30808-6/933412784_1905599820805196_4875473643665871834_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1536x2048&ctp=s590x590&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=LdZkqs3gVIoQ7kNvwHeXk72&_nc_oc=AdqLmjC_7zCN2_6PC-ZmR7RBehm1udXoAN_kyyZ5_16VnRiXHJuGcFq3fj-8hZdbc1k&_nc_zt=23&_nc_ht=scontent-sin6-2.xx&_nc_gid=V6X1n-Z6hSdUC4fL3t03RQ&_nc_ss=793a8&oh=00_AQVJsKbkYeSf36Dlq0bK2uaBj69I0DvENyW_XCiGNXTsBg&oe=6B2F163D"
              alt="Developer portrait"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.15fr] md:gap-12 lg:gap-16">
        {/* Intro + CTAs */}
        <div className="min-w-0">
          <p className="max-w-md font-sans text-sm sm:text-base font-medium leading-relaxed text-gray-400">
            Started with MERN (MongoDB, Express.js, React, Node.js) and expanded
            into TypeScript, Next.js, Redux, Prisma, PostgreSQL, SQL, and
            Mongoose:{" "}
            <span className="text-white">
              clean UI, predictable APIs, and shipped code
            </span>{" "}
            by the same developer.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn bg-[#FF5FA2] hover:bg-[#f77fb1] text-black font-sans border-0"
            >
              Selected Work
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8h12M9 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="/resume.pdf"
              download
              onClick={handleResumeClick}
              className="btn btn-outline border-gray-700 text-[#ededef] hover:border-[#FF5FA2] hover:text-[#FF5FA2] font-sans"
            >
              Download Resume
            </a>
          </div>

          {resumeNote && (
            <p className="mt-2 font-mono text-[11px] text-gray-400">
              {resumeNote}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
            <a
              href="https://github.com/Zidanpng"
              target="_blank"
              rel="noreferrer"
              className="btn btn-xs btn-ghost border border-gray-800 text-gray-300 hover:text-[#FF5FA2]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mosadddeque-hasan-z/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-xs btn-ghost border border-gray-800 text-gray-300 hover:text-[#FF5FA2]"
            >
              LinkedIn
            </a>
            <a
              href="https://www.facebook.com/mosaddeque.hasan.3"
              target="_blank"
              rel="noreferrer"
              className="btn btn-xs btn-ghost border border-gray-800 text-gray-300 hover:text-[#FF5FA2]"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Availability / Focus */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8 md:mt-1">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF5FA2]" />
              <p className="text-[12px] font-mono text-gray-300">NOW</p>
            </div>
            <p className="font-sans text-sm text-gray-300 leading-relaxed">
              Refining full-stack portfolio case studies, TypeScript patterns,
              and SQL/Prisma workflows.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[12px] font-mono text-gray-300">NEXT</p>
            <p className="font-sans text-sm text-gray-300 leading-relaxed">
              Open to junior/full-stack roles and focused web builds after
              submission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
