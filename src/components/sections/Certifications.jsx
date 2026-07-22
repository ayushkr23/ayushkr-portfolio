import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowRight, ExternalLink } from 'lucide-react';

const certifications = [
  { title: "Oracle Data Platform 2025 Certified Foundations Associate", issuer: "Oracle", link: "https://drive.google.com/file/d/1GhWjFeQmhxS6TD6x2EcYZThBiSywij2g/view" },
  { title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle", link: "https://drive.google.com/file/d/1Y7O96BNB2Fhoy-BEYpE7RbY8OI-bs9gr/view?usp=drive_link" },
  { title: "Cloud Computing", issuer: "NPTEL IIT Kharagpur", link: "https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S133730068904231186.pdf" },
  { title: "Dynamic Programming Camp", issuer: "AlgoUniversity", link: "https://d3uam8jk4sa4y4.cloudfront.net/static/certificates/Dynamic_Programming_camp/ayush-kumar.png" },
  { title: "Responsive Web Design", issuer: "FreeCodeCamp", link: "https://www.freecodecamp.org/certification/ayushcode/responsive-web-design" },
  { title: "Python Essentials 1", issuer: "Cisco Networking Academy", link: "https://drive.google.com/file/d/1IRhecjmCdIISqhAUPDhWQEPzGx23grdr/view?usp=drive_link" },
  { title: "Software Engineering Job Simulation", issuer: "JPMorganChase / Forage", link: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_694538bdbb07881bfd3e15b1_1771850577541_completion_certificate.pdf" },
  { title: "Generative AI", issuer: "Disha AI", link: "#" },
  { title: "Data Analysis with Python", issuer: "Cognitive Classes", link: "https://courses.cognitiveclass.ai/certificates/defb5237960b47c588b18dcf2d050dd9" }
];

export default function Certifications() {
  const [cards, setCards] = useState(certifications);

  const handleDragEnd = (event, info) => {
    // If dragged far enough horizontally, swap to latest
    if (Math.abs(info.offset.x) > 100) {
       setCards((prev) => {
         const newCards = [...prev];
         const topCard = newCards.shift();
         newCards.push(topCard);
         return newCards;
       });
    }
  };

  const nextCard = () => {
       setCards((prev) => {
         const newCards = [...prev];
         const topCard = newCards.shift();
         newCards.push(topCard);
         return newCards;
       });
  };

  return (
    <section id="certifications" className="py-24 px-4 bg-bg overflow-hidden min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-[90rem] mx-auto w-full">
        
        <div className="mb-16 flex justify-center items-center gap-4 flex-col text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
          >
             <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-widest">
               CERTIFICATIONS
             </h2>
          </motion.div>
          <p className="text-textMuted tracking-widest uppercase text-xs md:text-sm mt-4">Swipe card left/right or click next to view</p>
        </div>

        {/* Stacked Deck Container */}
        <div className="relative h-[300px] md:h-[350px] w-full max-w-lg md:max-w-xl mx-auto flex items-center justify-center mt-12 mb-12">
          <AnimatePresence>
             {cards.map((cert, index) => {
               const isTop = index === 0;
               const zIndex = cards.length - index;
               // Scale progressively smaller for cards further back
               const scale = 1 - index * 0.05;
               // Move lower slightly
               const yOffset = index * 20;

               return (
                  <motion.div
                    key={cert.title} // Use unique property
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: yOffset + 50 }}
                    animate={{ opacity: 1, scale: scale, y: yOffset, zIndex }}
                    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    drag={isTop ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.8}
                    onDragEnd={isTop ? handleDragEnd : undefined}
                    className={`absolute w-full p-8 md:p-12 bg-surface border ${isTop ? 'border-primary/50 shadow-[0_0_30px_rgba(242,65,57,0.1)] cursor-grab active:cursor-grabbing' : 'border-neutral-800'} rounded-2xl flex flex-col items-center justify-center text-center min-h-[250px]`}
                    style={{ transformOrigin: "top center" }}
                  >
                     <Award className={isTop ? "text-primary mb-6" : "text-neutral-600 mb-6"} size={48} />
                     <h3 className={`font-black text-2xl md:text-3xl uppercase tracking-widest mb-4 ${isTop ? 'text-white' : 'text-textMuted'}`}>
                        {cert.title}
                     </h3>
                     <p className={`text-sm uppercase tracking-widest font-bold ${isTop ? 'text-primary' : 'text-neutral-700'}`}>
                        {cert.issuer}
                     </p>
                     
                     {cert.link && (
                        <a 
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onPointerDown={(e) => e.stopPropagation()} // Prevent framer-motion drag from stealing the click
                          className={`mt-6 flex items-center justify-center gap-2 px-6 py-2 border border-neutral-700 text-white text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-full hover:border-primary hover:text-primary transition-all duration-300 relative z-50 pointer-events-auto ${isTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
                        >
                          Show Credential <ExternalLink size={14} />
                        </a>
                     )}
                  </motion.div>
               )
             })}
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center mt-8 relative z-20">
           <button onClick={nextCard} className="flex items-center gap-2 text-textMuted hover:text-primary transition-colors uppercase tracking-widest text-xs font-bold p-4 bg-surface rounded-full border border-neutral-800 hover:border-primary">
              Next Certificate <ArrowRight size={16} />
           </button>
        </div>

      </div>
    </section>
  );
}
