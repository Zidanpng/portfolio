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
  const SHOW_VIDEO_RESUME = false;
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
            {SHOW_VIDEO_RESUME && <VideoResume />}
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
