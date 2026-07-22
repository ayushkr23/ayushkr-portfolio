import { motion } from "framer-motion";

const educationData = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology - Computer Science",
    score: "CGPA: 7.57",
    duration: "Aug '23 - Present",
    location: "Phagwara, Punjab"
  },
  {
    institution: "Kendriya Vidyalaya",
    degree: "Intermediate",
    score: "",
    duration: "Apr '22 - Mar '23",
    location: "Patna, Bihar"
  },
  {
    institution: "Kendriya Vidyalaya",
    degree: "Matriculation",
    score: "",
    duration: "Apr '20 - Mar '21",
    location: "Patna, Bihar"
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 bg-bg relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-black uppercase mb-20 tracking-widest text-white"
        >
          Education <span className="text-primary">Journey</span>
        </motion.h2>

        <div className="relative border-l border-neutral-800 ml-6 md:ml-12">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="mb-12 ml-10 relative group text-left"
            >
               {/* Timeline Node */}
               <div className="absolute -left-[2.9rem] top-1.5 flex items-center justify-center">
                  <div className={`w-4 h-4 rounded-full border-2 border-primary transition-colors relative z-10 ${index === 0 ? 'bg-primary' : 'bg-surface group-hover:bg-primary'}`} />
                  {/* Blinking Ping Effect for the active/Present item */}
                  {index === 0 && (
                     <div className="absolute w-4 h-4 rounded-full bg-primary animate-ping opacity-75" />
                  )}
               </div>

               {/* Content Card */}
               <div className="bg-surface border border-neutral-800 rounded-xl p-8 hover:border-primary/50 transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                     <h3 className="text-xl font-bold uppercase tracking-widest text-white">{item.institution}</h3>
                     <span className="text-xs font-bold tracking-widest text-primary uppercase mt-2 md:mt-0">{item.duration}</span>
                  </div>
                  <p className="text-base text-textMuted tracking-wider mb-2">{item.degree}</p>
                  {item.score && (
                     <p className="text-sm border-l-2 border-primary pl-3 mb-3 font-bold text-white">{item.score}</p>
                  )}
                  <p className="text-xs uppercase tracking-widest text-neutral-500">{item.location}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
