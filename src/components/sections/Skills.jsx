import { motion } from "framer-motion";
import { 
  FaPython, FaJava, FaReact, FaHtml5, FaCss3Alt, FaGithub, FaGitAlt, 
  FaDatabase, FaChartBar, FaChartLine, FaChartPie, FaFileExcel, 
  FaGoogle, FaCode, FaRobot, FaCalculator, FaTable, FaNodeJs, FaServer
} from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiFramer, SiMysql, SiTensorflow, SiApachecassandra } from "react-icons/si";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt }
    ]
  },
  {
    title: "Frameworks",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Apache Hadoop", icon: FaDatabase },
      { name: "Apache Cassandra", icon: SiApachecassandra },
      { name: "React.js", icon: FaReact },
      { name: "Framer Motion", icon: SiFramer },
      { name: "GSAP", icon: FaCode },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: FaServer },
      { name: "Tailwind CSS", icon: SiTailwindcss }
    ]
  },
  {
    title: "ML Libraries",
    skills: [
      { name: "Pandas", icon: FaTable },
      { name: "NumPy", icon: FaCalculator },
      { name: "Matplotlib", icon: FaChartBar },
      { name: "Seaborn", icon: FaChartPie },
      { name: "Scikit-learn", icon: FaRobot }
    ]
  },
  {
    title: "Tools/Platforms",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "Advanced MS Excel", icon: FaFileExcel },
      { name: "Power BI", icon: FaChartLine },
      { name: "GCP", icon: FaGoogle },
      { name: "GitHub", icon: FaGithub },
      { name: "Git", icon: FaGitAlt },
      { name: "VS Code", icon: FaCode }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-bg overflow-hidden relative z-10">
      <div className="max-w-6xl mx-auto w-full px-6 md:px-12">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
            SKILLS
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {skillCategories.map((category, idx) => {
             const isEven = idx % 2 === 0;
             const direction = isEven ? "normal" : "reverse";
             // Speeds adjusted so text flows elegantly
             const speeds = [35, 45, 40, 50];
             const speed = speeds[idx % speeds.length];
             
             // Multiply skills to ensure infinite scroll even on ultrawide monitors
             // We use 6 identical sets to ensure -50% translation shifts by exactly 3 sets cleanly
             const repeatedSkills = [
               ...category.skills, 
               ...category.skills, 
               ...category.skills, 
               ...category.skills, 
               ...category.skills, 
               ...category.skills
             ];

             return (
               <div key={idx} className="flex flex-col md:flex-row md:items-center py-6 border-b border-neutral-800/60 group">
                 {/* Left Column: Category Name */}
                 <div className="w-full md:w-64 shrink-0 mb-6 md:mb-0">
                   <h3 className="text-xl md:text-2xl font-bold text-primary tracking-wide">
                     {category.title}:
                   </h3>
                 </div>

                 {/* Right Column: Infinite Marquee */}
                 <div className="relative flex-1 overflow-hidden flex items-center h-16">
                   {/* Gradient masks for smooth fading edges */}
                   <div className="absolute top-0 left-0 w-8 md:w-20 h-full bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
                   <div className="absolute top-0 right-0 w-8 md:w-20 h-full bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

                   <div 
                     className="flex w-max gap-6 px-4 group-hover:[animation-play-state:paused]"
                     style={{ 
                       animationName: 'scroll-pills',
                       animationDuration: `${speed}s`,
                       animationTimingFunction: 'linear',
                       animationIterationCount: 'infinite',
                       animationDirection: direction
                     }}
                   >
                     {/* gap-6 perfectly syncs with global CSS translation calc(-50% - 12px) */}
                     {repeatedSkills.map((skill, sIdx) => {
                       const Icon = skill.icon;
                       return (
                         <div 
                           key={`${idx}-${sIdx}`} 
                           className="flex items-center gap-3 bg-surface border border-neutral-800 font-semibold tracking-wider px-5 py-2.5 rounded-md transition-all duration-300 hover:border-primary hover:text-white hover:-translate-y-1.5 hover:shadow-[0_8px_16px_rgba(242,65,57,0.25)] text-neutral-300 cursor-pointer shrink-0"
                         >
                           <Icon className="text-primary text-xl" />
                           <span className="text-sm md:text-base whitespace-nowrap">{skill.name}</span>
                         </div>
                       );
                     })}
                   </div>
                 </div>
               </div>
             );
          })}
        </div>
        
      </div>
    </section>
  );
}

