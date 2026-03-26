import { motion, useInView, animate } from "framer-motion";
import { Code, Brain, Database, Terminal } from "lucide-react";
import { useEffect, useRef } from "react";

const AnimatedStat = ({ from = 0, to, suffix = "+", isInfinity = false }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      if (isInfinity) return;
      
      const controls = animate(from, to, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, inView, suffix, isInfinity]);

  if (isInfinity) {
    return <span ref={nodeRef}>∞</span>;
  }

  return <span ref={nodeRef}>{from}{suffix}</span>;
};

const stats = [
  { 
    label: "PROJECTS", 
    value: 5, 
    suffix: "+",
    initial: { x: 20, y: 30, rotate: -15, opacity: 0, scale: 0.8 }, 
    animate: { x: -75, y: 0, rotate: -6, opacity: 1, scale: 1 }
  },
  { 
    label: "CERTIFICATIONS", 
    value: 6, 
    suffix: "+",
    initial: { x: -20, y: -20, rotate: 20, opacity: 0, scale: 0.8 }, 
    animate: { x: 75, y: 0, rotate: 6, opacity: 1, scale: 1 }
  }
];

const RevealText = ({ text }) => {
  const words = text.split(" ");
  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        visible: { transition: { staggerChildren: 0.015 } },
        hidden: {}
      }}
      className="inline-block"
    >
      {words.map((word, index) => (
         <motion.span
            key={index}
            variants={{
              hidden: { opacity: 0, y: 15, filter: "blur(4px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)" }
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-block mr-[0.25rem] md:mr-1.5"
         >
           {word}
         </motion.span>
      ))}
    </motion.div>
  );
};

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-surface relative overflow-hidden">
      {/* Ambient Red Texture Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 -left-64 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 -right-64 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
            ABOUT <span className="text-primary">ME</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 items-start mb-8 md:mb-12">
          
          {/* Left Column Text */}
          <div className="text-textMuted text-base md:text-lg leading-relaxed flex flex-col gap-6">
            <RevealText text="I am Ayush Kumar, a motivated Software Developer and MERN Stack enthusiast with a strong foundation in full-stack web development. I enjoy building scalable and efficient applications and have a keen interest in creating clean, user-friendly, and high-performance web solutions." />
            
            <RevealText text="Along with web development, I have a strong interest in Data Science and Machine Learning, and I enjoy exploring how intelligent systems can be used to solve real-world problems through analytical thinking." />
            
            <RevealText text="I am passionate about learning new technologies and continuously improving my skills in software development and modern development practices. With strong problem-solving ability, adaptability, and a growth mindset, I aim to build innovative, reliable, and impactful digital solutions that combine creativity with technical knowledge. I also have strong fundamentals in Data Structures and Algorithms, which help me write optimized, efficient, and well-structured code." />
          </div>

          {/* Right Column Role Cards Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative"
          >
            {/* Role Card 1 */}
            <div className="bg-surface/80 backdrop-blur-sm border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col items-start gap-5 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(242,65,57,0.15)] transition-all duration-300 group overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1/2 h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 bg-bg border border-neutral-800 rounded-xl flex items-center justify-center text-primary/80 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                <Code size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-base mb-2 group-hover:text-primary transition-colors">FULL-STACK DEVELOPMENT</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">MERN stack expertise with React and Node.js</p>
              </div>
            </div>

            {/* Role Card 2 */}
            <div className="bg-surface/80 backdrop-blur-sm border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col items-start gap-5 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(242,65,57,0.15)] transition-all duration-300 group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/2 h-1 bg-gradient-to-l from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 bg-bg border border-neutral-800 rounded-xl flex items-center justify-center text-primary/80 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                <Brain size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-base mb-2 group-hover:text-primary transition-colors">AI & MACHINE LEARNING</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">Exploring predictive models and data analysis</p>
              </div>
            </div>

            {/* Role Card 3 */}
            <div className="bg-surface/80 backdrop-blur-sm border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col items-start gap-5 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(242,65,57,0.15)] transition-all duration-300 group overflow-hidden relative">
              <div className="absolute bottom-0 left-0 w-1/2 h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 bg-bg border border-neutral-800 rounded-xl flex items-center justify-center text-primary/80 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                <Database size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-base mb-2 group-hover:text-primary transition-colors">DATA VISUALIZATION</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">Creating insights through data storytelling</p>
              </div>
            </div>

            {/* Role Card 4 */}
            <div className="bg-surface/80 backdrop-blur-sm border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col items-start gap-5 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(242,65,57,0.15)] transition-all duration-300 group overflow-hidden relative">
              <div className="absolute bottom-0 right-0 w-1/2 h-1 bg-gradient-to-l from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 bg-bg border border-neutral-800 rounded-xl flex items-center justify-center text-primary/80 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                <Terminal size={24} />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-base mb-2 group-hover:text-primary transition-colors">PROBLEM SOLVING</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">Writing optimized code using DSA fundamentals</p>
              </div>
            </div>
          </motion.div>
          
        </div>

        {/* Stacked Animated Stats Row Moved to Bottom & Smaller */}
        <div className="relative flex justify-center items-center h-40 mt-8 mb-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={stat.initial}
              whileInView={stat.animate}
              whileHover={{ scale: 1.05, y: -8, zIndex: 10, rotate: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.1 }}
              className="absolute w-32 h-24 md:w-36 md:h-28 group overflow-hidden rounded-2xl bg-surface/80 backdrop-blur-md border border-neutral-800/80 p-4 flex flex-col items-center justify-center gap-1 hover:border-primary/50 shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_50px_-5px_rgba(242,65,57,0.3)] cursor-pointer"
            >
              <div className="absolute w-20 h-20 bg-primary/10 rounded-full blur-2xl -bottom-8 -left-8 group-hover:bg-primary/20 group-hover:scale-150 transition-all duration-700 ease-out" />
              <div className="absolute w-16 h-16 bg-purple-500/10 rounded-full blur-xl -top-6 -right-6 group-hover:bg-purple-500/20 transition-all duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-2" />
              
              <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-primary transition-colors tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.05)] group-hover:drop-shadow-[0_0_15px_rgba(242,65,57,0.4)] relative z-10 -mb-1">
                <AnimatedStat from={0} to={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-textMuted text-[8px] font-bold uppercase tracking-[0.2em] text-center relative z-10 group-hover:text-white transition-colors leading-tight">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
