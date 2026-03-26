import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 bg-surface">
      <div className="max-w-[90rem] mx-auto w-full">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
            EXPERIENCE & TRAINING
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-bg border border-neutral-800 rounded-lg p-8 md:p-12 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(242,65,57,0.1)] transition-all duration-300 relative"
           >
              {/* Header of card */}
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 pb-8 border-b border-neutral-800">
                 <div>
                    <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-white mb-2 leading-snug">Java & MySQL Applicaton Dev</h3>
                    <p className="text-primary font-bold uppercase tracking-widest text-sm">Lovely Professional University (Skill Development)</p>
                 </div>
                 <div className="mt-6 md:mt-0 text-left md:text-right shrink-0">
                    <p className="text-white font-mono tracking-widest uppercase text-sm text-left md:text-right">Jun '25 – Jul '25</p>
                 </div>
              </div>

              {/* Body */}
              <div className="text-textMuted text-base md:text-lg leading-relaxed space-y-4 font-mono">
                 <p>• Completed intensive training focused on developing comprehensive Java application features and integrating structural MySQL data workflows.</p>
                 <p>• Developed backend modules, wrote highly optimized SQL queries, and improved data retrieval efficiency whilst studying real-world application scenarios.</p>
                 <p>• Strengthened understanding of application architecture and achieved measurable progress by completing multiple mini-projects boosting coding accuracy.</p>
              </div>

              {/* Technologies */}
              <div className="mt-8 flex flex-wrap gap-3">
                  <span className="bg-surface border border-neutral-800 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded uppercase cursor-default">Java</span>
                  <span className="bg-surface border border-neutral-800 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded uppercase cursor-default">MySQL</span>
                  <span className="bg-surface border border-neutral-800 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded uppercase cursor-default">Database Architecture</span>
                  <span className="bg-surface border border-neutral-800 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded uppercase cursor-default">App Dev</span>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
