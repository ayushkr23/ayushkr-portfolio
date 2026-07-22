import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 px-4 bg-bg relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto w-full relative z-10">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6">
           <motion.h2
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="text-3xl md:text-4xl font-black uppercase tracking-widest text-white"
           >
             FULL <span className="text-primary">RESUME</span>
           </motion.h2>
           
           <motion.a
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             href="/Ayush Resume.pdf"
             download="Ayush Resume.pdf"
             className="flex items-center gap-2 border border-neutral-700 hover:border-primary text-white hover:text-primary px-6 py-2 rounded-full uppercase text-xs font-bold tracking-widest transition-all hover:bg-primary/10"
           >
             <Download size={14} /> Download PDF
           </motion.a>
        </div>

        {/* Digital Document Container */}
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="bg-surface border border-neutral-800 rounded-xl p-8 md:p-12 shadow-2xl relative"
        >
          {/* Header */}
          <div className="border-b-2 border-primary/30 pb-6 mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-4">
             <div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-2">Ayush Kumar</h1>
                <p className="text-sm font-bold text-neutral-400 font-mono">
                  <span className="text-primary">LinkedIn:</span> <a href="https://linkedin.com/in/ayushkr23" className="hover:text-white transition-colors" target="_blank" rel="noreferrer">linkedin.com/in/ayushkr23</a>
                  <span className="mx-2 hidden md:inline">|</span><br className="md:hidden" />
                  <span className="text-primary ml-0 md:ml-2">GitHub:</span> <a href="https://github.com/ayushkr23" className="hover:text-white transition-colors" target="_blank" rel="noreferrer">github.com/ayushkr23</a>
                </p>
             </div>
             <div className="text-sm font-bold text-neutral-400 md:text-right font-mono">
                <p><span className="text-primary">Email:</span> ayushkv2005@gmail.com</p>
                <p><span className="text-primary">Mobile:</span> +91-7973138674</p>
             </div>
          </div>

          <div className="space-y-12 text-sm text-neutral-300 font-mono">
             
             {/* Skills Section */}
             <section>
                <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Skills</h3>
                <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-y-2 gap-x-4">
                   <div className="font-bold text-white uppercase text-xs tracking-wider">Languages:</div>
                   <div>Python, Java, JavaScript</div>
                   <div className="font-bold text-white uppercase text-xs tracking-wider pt-2 md:pt-0">Frameworks:</div>
                   <div>HTML, CSS, TensorFlow, Apache Hadoop, Apache Cassandra, React, Framer, GSAP</div>
                   <div className="font-bold text-white uppercase text-xs tracking-wider pt-2 md:pt-0">ML Libraries:</div>
                   <div>Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn</div>
                   <div className="font-bold text-white uppercase text-xs tracking-wider pt-2 md:pt-0">Tools/Platforms:</div>
                   <div>MySQL, Advanced MS Excel, Power BI, GCP, GitHub</div>
                   <div className="font-bold text-white uppercase text-xs tracking-wider pt-2 md:pt-0">Soft Skills:</div>
                   <div>Problem-Solving, Team Player, Adaptability</div>
                </div>
             </section>

             {/* Projects Section */}
             <section>
                <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Projects</h3>
                
                <div className="mb-6">
                   <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                     <h4 className="font-bold text-white uppercase tracking-wider">Banking Credit Risk Analytics Platform</h4>
                     <span className="text-xs font-bold text-primary">Apr' 26 – May' 26</span>
                   </div>
                   <ul className="list-disc pl-5 space-y-1 text-neutral-400">
                      <li>Engineered an AI-powered credit risk classification system using logistic regression to identify potential loan default risk from customer financial data.</li>
                      <li>Conducted exploratory analysis, preprocessing, SMOTE balancing, feature transformation, and comparative evaluation across multiple machine learning models.</li>
                      <li>Implemented an interactive Streamlit platform delivering real-time risk assessment, probability scoring, and explainable AI-driven financial insights.</li>
                      <li><span className="font-bold text-white">Tech:</span> NumPy, Pandas, Scikit-learn, Joblib, Seaborn</li>
                   </ul>
                </div>

                <div className="mb-6">
                   <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                     <h4 className="font-bold text-white uppercase tracking-wider">InfiniteDev – Multi-Language Online Compiler & IDE</h4>
                     <span className="text-xs font-bold text-primary">Feb' 26 – Mar' 26</span>
                   </div>
                   <ul className="list-disc pl-5 space-y-1 text-neutral-400">
                      <li>Developed a web-based multi-language online compiler supporting C, C++, Java, Python, and JavaScript with real-time code execution.</li>
                      <li>Integrated Monaco Editor to provide syntax highlighting, auto-completion, linting, error highlighting, and multi-tab editing.</li>
                      <li>Implemented execution metrics tracking, AI code assistance, and deployed the full-stack application on Render.</li>
                      <li><span className="font-bold text-white">Tech:</span> React, Node.js, Express.js, JavaScript, Monaco Editor, Tailwind CSS, pidusage, Render</li>
                   </ul>
                </div>

                <div>
                   <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                     <h4 className="font-bold text-white uppercase tracking-wider">LPU Chatbot</h4>
                     <span className="text-xs font-bold text-primary">Feb' 25 – Aug' 25</span>
                   </div>
                   <ul className="list-disc pl-5 space-y-1 text-neutral-400">
                      <li>Built a student-friendly AI chatbot that answers common LPU queries using a well-structured dataset, making it easier for students to find information.</li>
                      <li>Added a smart fallback system that generates helpful responses even when the user's question is not directly available in the dataset.</li>
                      <li>Created a reliable support tool that improved the way students access campus information and reduced manual queries.</li>
                      <li><span className="font-bold text-white">Tech:</span> Python, Ollama, AI, JSON</li>
                   </ul>
                </div>
             </section>

             {/* Training Section */}
             <section>
                <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Training</h3>
                <div>
                   <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                     <h4 className="font-bold text-white uppercase tracking-wider">Lovely Professional University (Skill Development)</h4>
                     <span className="text-xs font-bold text-primary">Jun' 25 – Jul' 25</span>
                   </div>
                   <p className="italic text-neutral-500 mb-2">Java and MySQL Development: Application Development</p>
                   <ul className="list-disc pl-5 space-y-1 text-neutral-400">
                      <li>Completed training focused on developing Java application features and integrating MySQL data workflows.</li>
                      <li>Developed backend modules, wrote optimized SQL queries, and improved data retrieval efficiency practicing real application scenarios.</li>
                      <li>Strengthened understanding of application architecture and achieved measurable progress by completing multiple mini-projects.</li>
                      <li><span className="font-bold text-white">Tech:</span> Java, MySQL</li>
                   </ul>
                </div>
             </section>

             {/* Experience & Achievements & Education Grouped */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-12">
                   {/* Certifications */}
                   <section>
                      <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Certifications</h3>
                      <ul className="space-y-2">
                         <li className="flex justify-between">
                            <span className="text-white">Oracle Data Platform 2025 Certified Foundations Associate</span>
                            <span className="text-primary text-xs">May' 26</span>
                         </li>
                         <li className="flex justify-between">
                            <span className="text-white">Cloud Computing | NPTEL - IIT Kharagpur</span>
                            <span className="text-primary text-xs">May' 25</span>
                         </li>
                         <li className="flex justify-between">
                            <span className="text-white">Responsive Web Design | FreeCodeCamp</span>
                            <span className="text-primary text-xs">Dec' 23</span>
                         </li>
                      </ul>
                   </section>
                   
                   {/* Achievements */}
                   <section>
                      <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Achievements</h3>
                      <ul className="list-disc pl-5 space-y-3 text-neutral-400">
                         <li>
                           <span className="font-bold text-white block">Completed Google Arcade Program:</span>
                           Successfully finished Google's Arcade learning challenge, demonstrating continuous learning.
                         </li>
                         <li>
                           <span className="font-bold text-white block">Solved 350+ Problems on LeetCode:</span>
                           Strengthened foundational Data Structures and Algorithms skills by consistently practicing coding problems.
                         </li>
                      </ul>
                   </section>
                </div>

                {/* Education */}
                <section>
                   <h3 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 border-b border-neutral-800 pb-2">Education</h3>
                   
                   <div className="mb-6">
                      <div className="flex justify-between mb-1">
                         <h4 className="font-bold text-white uppercase tracking-wider">Lovely Professional University</h4>
                         <span className="text-xs font-bold text-primary">Phagwara, Punjab</span>
                      </div>
                      <div className="flex justify-between text-neutral-400">
                         <span>B.Tech - Computer Science</span>
                         <span className="text-white font-bold">CGPA: 7.57</span>
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">Aug' 23 - Present</div>
                   </div>

                   <div className="mb-6">
                      <div className="flex justify-between mb-1">
                         <h4 className="font-bold text-white uppercase tracking-wider">Kendriya Vidyalaya</h4>
                         <span className="text-xs font-bold text-primary">Patna, Bihar</span>
                      </div>
                      <div className="flex justify-between text-neutral-400">
                         <span>Intermediate</span>
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">Apr' 22 - Mar' 23</div>
                   </div>

                   <div>
                      <div className="flex justify-between mb-1">
                         <h4 className="font-bold text-white uppercase tracking-wider">Kendriya Vidyalaya</h4>
                         <span className="text-xs font-bold text-primary">Patna, Bihar</span>
                      </div>
                      <div className="flex justify-between text-neutral-400">
                         <span>Matriculation</span>
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">Apr' 20 - Mar' 21</div>
                   </div>
                </section>
             </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
