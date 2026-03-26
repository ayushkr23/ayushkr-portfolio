import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Achievements from './components/sections/Achievements';
import Certifications from './components/sections/Certifications';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Resume from './components/sections/Resume';
import BackToTop from './components/ui/BackToTop';

function App() {
  return (
    <div className="bg-bg min-h-screen text-text selection:bg-primary selection:text-white relative">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Certifications />
      <Education />
      <Resume />
      <Contact />
      <BackToTop />
    </div>
  );
}

export default App;
