import About from "./components/About";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import VideoResume from "./components/VideoResume";

const App = () => {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#0D0E10] container-main text-[#ededef]"
    >
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Experience />
      <Projects />
      <Blog />
      <VideoResume />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
