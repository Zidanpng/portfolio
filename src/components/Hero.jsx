import { useState } from "react";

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
            Explore my work <span>↗</span>
          </a>
          <a
            href="/resume.pdf"
            download
            onClick={handleResume}
            className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-5 py-3 text-sm text-gray-200 hover:border-[#FF5FA2] hover:text-[#FF5FA2]"
          >
            Download résumé ↓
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
            className="hover:text-[#FF5FA2]"
            href="https://github.com/Zidanpng"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            className="hover:text-[#FF5FA2]"
            href="https://www.linkedin.com/in/mosaddeque-hasan-z/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            className="hover:text-[#FF5FA2]"
            href="https://www.facebook.com/mosaddeque.hasan.3"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>
        </div>
      </div>
      <div className="hero-photo mx-auto w-[calc(100%_-_12px)] max-w-[min(320px,max(200px,calc((100svh_-_250px)*0.8)))]">
        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#131518]">
          <img
            src="https://scontent-sin6-2.xx.fbcdn.net/v/t39.30808-6/933412784_1905599820805196_4875473643665871834_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1536x2048&ctp=s590x590&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=LdZkqs3gVIoQ7kNvwHeXk72&_nc_oc=AdqLmjC_7zCN2_6PC-ZmR7RBehm1udXoAN_kyyZ5_16VnRiXHJuGcFq3fj-8hZdbc1k&_nc_zt=23&_nc_ht=scontent-sin6-2.xx&_nc_gid=V6X1n-Z6hSdUC4fL3t03RQ&_nc_ss=793a8&oh=00_AQVJsKbkYeSf36Dlq0bK2uaBj69I0DvENyW_XCiGNXTsBg&oe=6B2F163D"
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
