import { useState } from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

export default function Hero() {
  const [resumeNote, setResumeNote] = useState("");
  const handleResume = async (event) => {
    try {
      const response = await fetch("/resume.pdf", { method: "HEAD" });
      if (
        !response.ok ||
        !response.headers.get("content-type")?.includes("pdf")
      ) {
        event.preventDefault();
        setResumeNote(
          "My résumé is being updated. Please email me for a copy.",
        );
      }
    } catch {
      event.preventDefault();
      setResumeNote("My résumé is being updated. Please email me for a copy.");
    }
  };
  return (
    <section className="hero-split">
      <div>
        <p className="font-mono text-sm text-[#FF5FA2]">
          Mosaddeque Hasan, Full-Stack Developer
        </p>
        <h1 className="hero-title mt-5">
          I build for
          <br />
          the <em>real world.</em>
        </h1>
        <p className="section-copy mt-6 max-w-lg">
          I started with the MERN stack and grew into TypeScript, Next.js, SQL
          and Prisma. I connect clean interfaces with backends that solve actual
          problems.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-3 rounded-full bg-[#FF5FA2] px-5 py-3 text-sm font-semibold text-[#111] hover:-translate-y-0.5 hover:bg-[#ff8cba]"
          >
            <span>Explore my work</span>
            <FiArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={handleResume}
            className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-5 py-3 text-sm text-gray-200 hover:border-[#FF5FA2] hover:text-[#FF5FA2]"
          >
            <span>View résumé</span>
            <FiArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
        {resumeNote && (
          <p
            role="status"
            className="mt-3 max-w-lg text-xs leading-relaxed text-gray-500"
          >
            {resumeNote}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400">
          <a
            className="inline-flex items-center gap-1.5 hover:text-[#FF5FA2]"
            href="https://github.com/Zidanpng"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="h-3.5 w-3.5 shrink-0" />
            <span>GitHub</span>
            <FiArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
          <a
            className="inline-flex items-center gap-1.5 hover:text-[#FF5FA2]"
            href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="h-3.5 w-3.5 shrink-0" />
            <span>LinkedIn</span>
            <FiArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
          <a
            className="inline-flex items-center gap-1.5 hover:text-[#FF5FA2]"
            href="https://www.facebook.com/mosaddeque.hasan.3"
            target="_blank"
            rel="noreferrer"
          >
            <FaFacebook className="h-3.5 w-3.5 shrink-0" />
            <span>Facebook</span>
            <FiArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
      <div className="hero-photo mx-auto w-[calc(100%-12px)] max-w-[min(320px,max(200px,calc((100svh-250px)*0.8)))]">
        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#131518]">
          <img
            src=""
            alt="Portrait of Zidan"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-wider text-gray-500">
          <span>BASED IN ASIA</span>
          <span className="flex items-center gap-2">
            <i className="h-1.5 w-1.5 rounded-full bg-[#FF5FA2]" /> OPEN TO
            OPPORTUNITIES
          </span>
        </div>
      </div>
    </section>
  );
}
