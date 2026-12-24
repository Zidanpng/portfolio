import { useEffect, useState } from "react";
import About from "./components/About";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Projects, { ProjectPage } from "./components/Projects";
import Skills from "./components/Skills";
import VideoResume from "./components/VideoResume";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const slug = hash.startsWith("#/project/") ? hash.slice(10) : null;
  useEffect(() => {
    if (slug || !hash) window.scrollTo({ top: 0, behavior: "auto" });
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, slug]);
  // Fade sections in the first time they scroll into view
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = [...document.querySelectorAll(".section-shell")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-hidden");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    sections.forEach((section) => {
      // Sections already on screen stay as they are
      if (section.getBoundingClientRect().top < window.innerHeight) return;
      section.classList.add("reveal", "reveal-hidden");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((s) => s.classList.remove("reveal", "reveal-hidden"));
    };
  }, [slug]);
  return (
    <div
      id="top"
      className="container-main min-h-screen bg-[#0D0E10] text-[#ededef]"
    >
      <Navbar />
      <main>
        {slug ? (
          <ProjectPage slug={slug} />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Education />
            <Experience />
            <Projects />
            <Blog />
            <Journey />
            <VideoResume />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
