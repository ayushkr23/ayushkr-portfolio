import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import GravityParticles from "../ui/GravityParticles";

const Typewriter = ({ texts, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted && delay > 0) {
      const initTimeout = setTimeout(() => setHasStarted(true), delay);
      return () => clearTimeout(initTimeout);
    } else if (!hasStarted) {
      setHasStarted(true);
    }
  }, [delay, hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let timeout;
    const currentText = texts[textIndex % texts.length];

    const tick = () => {
      if (isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length - 1));
        if (displayText.length <= 1) {
          setIsDeleting(false);
          setTextIndex(textIndex + 1);
        }
      } else {
        setDisplayText(currentText.substring(0, displayText.length + 1));
        if (displayText.length === currentText.length) {
          setIsDeleting(true);
        }
      }
    };

    let speed = 50;
    if (isDeleting) speed = 30;
    if (!isDeleting && displayText === currentText) speed = 2000;
    if (isDeleting && displayText === "") speed = 500;

    timeout = setTimeout(tick, speed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, hasStarted]);

  return <span>{displayText}<span className="inline-block w-[2px] h-[1em] bg-primary ml-1 animate-pulse align-middle"></span></span>;
};

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-bg pt-20 overflow-hidden">
      
      <GravityParticles />
      
      {/* Huge Background Outline Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 user-select-none">
         <h1 className="text-[8rem] md:text-[18rem] lg:text-[28rem] font-black text-transparent opacity-[0.03]" 
             style={{ WebkitTextStroke: "2px #FFFFFF" }}>
            DEV
         </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Title and Intro */}
        <div className="flex flex-col items-start">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-surface border border-neutral-800 text-primary font-mono text-sm px-4 py-2 mb-8 tracking-widest uppercase flex items-center gap-3 rounded-md"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            {'// Open to Opportunities'}
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-7xl lg:text-8xl leading-[0.9] font-black text-white tracking-tighter mb-4 uppercase"
          >
            AYUSH
            <br />
            <span className="text-neutral-300">KUMAR</span>
          </motion.h2>

          <div
             className="mb-8 font-mono tracking-widest text-[10px] sm:text-xs md:text-sm text-primary uppercase font-bold min-h-[1.5rem]"
          >
             <Typewriter texts={["Software Developer", "Full-Stack Web Developer", "AI/ML Enthusiast"]} delay={600} />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-textMuted font-mono text-base md:text-lg leading-relaxed max-w-lg mb-10"
          >
            Passionate about building efficient web applications, solving real-world problems, and writing optimized code using strong DSA fundamentals.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a href="/Ayush Resume2.pdf" download="Ayush Resume2.pdf" className="brutal-btn flex items-center gap-2 group">
              <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
              DOWNLOAD CV
            </a>
            <a href="#contact" className="bg-primary text-white border border-primary px-6 py-3 font-semibold uppercase tracking-wider text-sm transition-all duration-300 rounded-md hover:bg-transparent hover:text-primary flex items-center gap-2 group">
              GET IN TOUCH 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Profile Photo Container */}
        <div className="flex justify-center lg:justify-end mt-12 lg:mt-0 relative group">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            {/* Offset Circular Frame */}
            <div className="absolute inset-0 bg-transparent border-2 border-primary/50 translate-x-3 translate-y-3 rounded-full z-0 group-hover:translate-x-5 group-hover:translate-y-5 transition-all duration-500 ease-out"></div>
            
            {/* Circular Image Box */}
            <div className="relative z-10 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 bg-surface rounded-full overflow-hidden border-2 border-neutral-800 shadow-2xl group-hover:border-primary/50 transition-colors duration-500">
                <img 
                   src="/Ayush Photo.jpeg" 
                   alt="Ayush Kumar" 
                   className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                   onError={(e) => {
                     e.target.onerror = null; 
                     e.target.src = "https://via.placeholder.com/400x400/171717/737373?text=Drop+profile.jpg";
                   }}
                />
            </div>

            {/* Top Badge */}
            <div className="absolute top-2 -right-4 md:-right-6 z-20 bg-primary text-white text-[10px] md:text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-2 group-hover:-translate-y-2 group-hover:rotate-3 transition-transform duration-500 ease-out">
               CSE @ LPU 🎓
            </div>

            {/* Bottom Name Plate */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20 bg-surface border-2 border-neutral-800 text-white text-xs md:text-sm font-bold uppercase tracking-widest px-6 py-2.5 rounded-full shadow-xl pointer-events-none whitespace-nowrap group-hover:text-primary group-hover:border-primary transition-colors duration-500">
               AYUSH KUMAR
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1.5, duration: 1 }}
         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
      >
         <span className="text-[10px] uppercase tracking-widest text-textMuted font-bold">Scroll</span>
         <motion.div 
           animate={{ y: [0, 8, 0] }}
           transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
           className="w-5 h-8 border-2 border-neutral-600 rounded-full flex justify-center p-1"
         >
           <div className="w-1 h-2 bg-primary rounded-full"></div>
         </motion.div>
      </motion.div>
    </section>
  );
}
