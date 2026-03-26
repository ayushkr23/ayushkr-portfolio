import { motion, useInView, animate } from "framer-motion";
import { Code, Cloud, Trophy } from "lucide-react";
import { useEffect, useRef } from "react";

const AnimatedCounter = ({ from, to }) => {
  const nodeRef = useRef();
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value) + "+";
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, inView]);

  return <span ref={nodeRef}>{from}+</span>;
};

const achievements = [
  {
    title: "Algorithms & Data Structures",
    event: "LeetCode Problem Solver",
    description: "Successfully solved algorithmic problems, demonstrating strong logical thinking, optimization skills, and mastery of data structures.",
    icon: <Trophy size={32} />,
    isCounter: true,
    counterTarget: 200,
    counterLabel: "LeetCode Questions Solved"
  },
  {
    title: "Open Source Contributor",
    event: "Hacktoberfest",
    description: "Successfully authored and merged 10+ pull requests to various open-source repositories. Dedicated to improving project features, exploring community-driven development, and resolving bugs.",
    icon: <Code size={32} />
  },
  {
    title: "Google Cloud Ecosystem",
    event: "Google Arcade Program",
    description: "Engaged in extensive hands-on cloud learning, mastering core GCP (Google Cloud Platform) fundamentals, data platforms, and earning multiple skill badges under intensive timelines.",
    icon: <Cloud size={32} />
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 bg-surface">
      <div className="max-w-[90rem] mx-auto w-full">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
            ACHIEVEMENTS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {achievements.map((achieve, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-bg border border-neutral-800 rounded-xl p-8 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(242,65,57,0.1)] transition-all duration-300 flex flex-col relative overflow-hidden group"
            >
              {/* Subtle background glow effect on hover */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>

              <div className="mb-6 text-neutral-500 group-hover:text-primary transition-colors flex justify-between items-start">
                <div className="p-3 bg-neutral-900/50 rounded-lg border border-neutral-800 group-hover:border-primary/30 transition-colors">
                  {achieve.icon}
                </div>
                {achieve.isCounter && (
                  <div className="text-right">
                    <div className="text-4xl md:text-5xl font-black text-white group-hover:text-primary transition-colors drop-shadow-[0_0_15px_rgba(242,65,57,0.3)]">
                      <AnimatedCounter from={0} to={achieve.counterTarget} />
                    </div>
                  </div>
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white mb-2 leading-snug mt-auto">
                {achieve.title}
              </h3>
              <p className="text-primary font-bold uppercase tracking-widest text-xs mb-4">
                {achieve.event}
              </p>
              <p className="text-textMuted text-sm md:text-base leading-relaxed">
                {achieve.description}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
