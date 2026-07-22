import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: "InfiniteDev Online Compiler",
    subtitle: "Full-Stack Web App",
    tech: ["React", "Node.js", "Express.js", "Monaco"],
    description: "Developed a web-based multi-language compiler with real-time execution. Integrated Monaco Editor for syntax highlighting and AI code assistance.",
    github: "https://github.com/ayushkr23/infinitedev",
    live: "https://infinitedev.onrender.com/"
  },
  {
    title: "Banking Credit Risk Analytics",
    subtitle: "AI Risk Platform",
    tech: ["Python", "Streamlit", "Scikit-Learn", "Joblib"],
    description: "Built an AI-driven credit risk analytics platform that classifies customer loan default risk using logistic regression and real-time financial insights.",
    github: "https://github.com/ayushkr23/Banking-Credit-Risk-Analytics-Platform",
    live: "https://banking-credit-risk-analytics.streamlit.app/"
  },
  {
    title: "FlyPredict - Flight Fare",
    subtitle: "Machine Learning",
    tech: ["Python", "Streamlit", "Scikit", "Pandas"],
    description: "End-to-end Machine Learning web app predicting flight prices. Processes real-world features and compares multiple regression models like Random Forest and KNN.",
    github: "https://github.com/ayushkr23/FlyPredict",
    live: "https://flypredict.streamlit.app/"
  },
  {
    title: "LPU Chatbot",
    subtitle: "AI Assistant",
    tech: ["Python", "Ollama", "AI", "JSON"],
    description: "Built a student-friendly AI chatbot that answers common university queries using a custom knowledge base. Added a smart fallback system for unhandled queries.",
    github: "https://github.com/ayushkr23/LPU-CHATBOT",
    live: null
  },
  {
    title: "Space Mission Analysis",
    subtitle: "Data Science",
    tech: ["Python", "Pandas", "Matplotlib"],
    description: "Analyzed a global space-mission dataset to understand agency performance. Cleaned data and visualized patterns like launch success rates and growth trends.",
    github: "https://github.com/ayushkr23/Space-Mission-Data-Analysis",
    live: "https://space-mission-data-analysis-lxlv4sxtgyop3pgulovh4a.streamlit.app/"
  },
  {
    title: "Netflix Data Analytics",
    subtitle: "Data Visualization",
    tech: ["Excel", "MySQL", "Power BI"],
    description: "Designed an interactive dashboard highlighting Netflix content trends such as genre distribution, built on a cleaned dataset to derive meaningful insights.",
    github: "https://github.com/ayushkr23/Netflix-Dashboard",
    live: "https://app.powerbi.com/view?r=eyJrIjoiNzRhZTBlOTYtYjIxNi00N2JmLWEyZjQtNDIzYTU2YjMxMWY4IiwidCI6ImUxNGU3M2ViLTUyNTEtNDM4OC04ZDY3LThmOWYyZTJkNWE0NiIsImMiOjEwfQ%3D%3D"
  }
];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextProject = () => {
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-24 px-4 bg-bg overflow-hidden flex flex-col justify-center relative min-h-[90vh]">
      <div className="max-w-[100rem] mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
            SELECTED PROJECTS
          </h2>
        </motion.div>

        {/* Outer Carousel Wrapper simulating the dark rounded box from the screenshot */}
        <div className="bg-surface/30 border border-neutral-800/50 rounded-[2rem] py-16 md:py-24 backdrop-blur-sm relative w-full h-[650px] md:h-[600px] flex items-center justify-center perspective-[1500px]">
           
           {projects.map((project, idx) => {
              // Calculate positional offset relative to the active item
              const offset = (idx - activeIdx + projects.length) % projects.length;
              
              let rotateY = 0;
              let scale = 1;
              let translateX = 0;
              let translateZ = 0;
              let opacity = 0;
              let zIndex = 0;
              
              const isCenter = offset === 0;

              if (offset === 0) {
                 // Center
                 rotateY = 0;
                 translateX = 0;
                 scale = 1;
                 translateZ = 0;
                 opacity = 1;
                 zIndex = 30;
              } else if (offset === 1) {
                 // Right 1
                 rotateY = -25;
                 translateX = 55; // %
                 scale = 0.85;
                 translateZ = -50;
                 opacity = 0.7;
                 zIndex = 20;
              } else if (offset === 2) {
                 // Right 2 (Far Right)
                 rotateY = -40;
                 translateX = 100; // %
                 scale = 0.7;
                 translateZ = -100;
                 opacity = 0.4;
                 zIndex = 10;
              } else if (offset === projects.length - 2) {
                 // Left 2 (Far Left)
                 rotateY = 40;
                 translateX = -100; // %
                 scale = 0.7;
                 translateZ = -100;
                 opacity = 0.4;
                 zIndex = 10;
              } else if (offset === projects.length - 1) {
                 // Left 1
                 rotateY = 25;
                 translateX = -55; // %
                 scale = 0.85;
                 translateZ = -50;
                 opacity = 0.7;
                 zIndex = 20;
              } else {
                 // Fallback for > 5 items (hidden behind)
                 opacity = 0;
                 scale = 0.5;
                 translateZ = -200;
              }

              return (
                 <motion.div
                    key={idx}
                    animate={{
                       rotateY,
                       x: `${translateX}%`,
                       scale,
                       z: translateZ,
                       opacity,
                       zIndex,
                    }}
                    transition={{
                       duration: 0.6,
                       ease: [0.32, 0.72, 0, 1] // Apple-like smooth spring ease
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    onClick={() => {
                        if (offset === 1 || offset === 2) nextProject();
                        if (offset === projects.length - 1 || offset === projects.length - 2) prevProject();
                    }}
                    className={`absolute w-full max-w-[280px] md:max-w-[340px] lg:max-w-sm h-full max-h-[460px] bg-bg border border-neutral-700/60 rounded-2xl p-6 shadow-2xl flex flex-col ${isCenter ? 'cursor-default border-primary/40 shadow-[0_20px_60px_rgba(242,65,57,0.15)]' : 'cursor-pointer hover:border-neutral-500'} transition-colors`}
                 >
                    {/* Inner Content */}
                    <div className="relative flex flex-col h-full overflow-y-auto custom-scrollbar pr-2 pb-2">
                      <p className={`text-xs uppercase tracking-widest font-bold mb-3 ${isCenter ? 'text-primary' : 'text-neutral-500'}`}>
                        {project.subtitle}
                      </p>
                      
                      <h3 className={`text-xl md:text-2xl font-bold uppercase tracking-wider mb-4 ${isCenter ? 'text-white' : 'text-neutral-400'}`}>
                        {project.title}
                      </h3>
                      
                      <p className={`text-sm leading-relaxed mb-6 ${isCenter ? 'text-neutral-300' : 'text-neutral-500'}`}>
                         {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                        {project.tech.map((t) => (
                          <span key={t} className={`px-2 py-1 text-[10px] md:text-xs font-bold border rounded uppercase tracking-wider transition-colors ${isCenter ? 'border-neutral-700 text-neutral-300 bg-surface/50' : 'border-neutral-800 text-neutral-600'}`}>{t}</span>
                        ))}
                      </div>

                      <div className={`flex gap-5 pt-5 border-t border-neutral-800 transition-opacity duration-300 ${isCenter ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                        <a href={project.github} className="flex items-center gap-2 font-bold tracking-widest uppercase text-xs text-white hover:text-primary transition-colors cursor-pointer">
                          <Github size={16} /> Code
                        </a>
                        {project.live && (
                          <a href={project.live} className="flex items-center gap-2 font-bold tracking-widest uppercase text-xs text-white hover:text-primary transition-colors cursor-pointer">
                            <ExternalLink size={16} /> Live
                          </a>
                        )}
                      </div>
                    </div>
                 </motion.div>
              )
           })}

        </div>

        {/* Circular Gallery Controls */}
        <div className="flex justify-center items-center gap-8 relative z-20 mt-8">
           <button onClick={prevProject} className="p-4 bg-surface border border-neutral-800 rounded-full text-white hover:text-primary hover:border-primary/50 transition-colors focus:outline-none shadow-lg">
              <ChevronLeft size={24} />
           </button>
           <div className="text-neutral-400 font-mono text-sm tracking-widest font-bold">
              {activeIdx + 1} / {projects.length}
           </div>
           <button onClick={nextProject} className="p-4 bg-surface border border-neutral-800 rounded-full text-white hover:text-primary hover:border-primary/50 transition-colors focus:outline-none shadow-lg">
              <ChevronRight size={24} />
           </button>
        </div>

      </div>
    </section>
  );
}
