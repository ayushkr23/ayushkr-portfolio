import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-textMuted max-w-2xl mx-auto tracking-wide">
            Whether you have a question, want to collaborate on a project, or just say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a href="mailto:ayushkv2005@gmail.com" className="flex items-center gap-6 p-6 bg-bg border border-neutral-800 rounded-xl hover:border-primary/50 transition-colors group">
              <Mail className="text-primary" size={32} />
              <div>
                <p className="font-bold text-white tracking-widest uppercase">Email</p>
                <p className="text-textMuted group-hover:text-white transition-colors mt-1">ayushkv2005@gmail.com</p>
              </div>
            </a>
            <a href="https://linkedin.com/in/ayushkr23/" className="flex items-center gap-6 p-6 bg-bg border border-neutral-800 rounded-xl hover:border-primary/50 transition-colors group">
              <Linkedin className="text-primary" size={32} />
              <div>
                <p className="font-bold text-white tracking-widest uppercase">LinkedIn</p>
                <p className="text-textMuted group-hover:text-white transition-colors mt-1">/in/ayushkr23</p>
              </div>
            </a>
            <a href="https://github.com/ayushkr23" className="flex items-center gap-6 p-6 bg-bg border border-neutral-800 rounded-xl hover:border-primary/50 transition-colors group">
              <Github className="text-primary" size={32} />
              <div>
                <p className="font-bold text-white tracking-widest uppercase">GitHub</p>
                <p className="text-textMuted group-hover:text-white transition-colors mt-1">@ayushkr23</p>
              </div>
            </a>
          </motion.div>

          {/* Contact Form placeholder (Visual only if no backend) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg border border-neutral-800 rounded-xl p-8"
          >
             <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                   <label className="block font-bold text-white tracking-widest uppercase text-xs mb-2">Name</label>
                   <input type="text" className="w-full bg-surface border border-neutral-800 p-4 text-white focus:outline-none focus:border-primary transition-colors rounded-lg" placeholder="John Doe" />
                </div>
                <div>
                   <label className="block font-bold text-white tracking-widest uppercase text-xs mb-2">Email</label>
                   <input type="email" className="w-full bg-surface border border-neutral-800 p-4 text-white focus:outline-none focus:border-primary transition-colors rounded-lg" placeholder="john@example.com" />
                </div>
                <div>
                   <label className="block font-bold text-white tracking-widest uppercase text-xs mb-2">Message</label>
                   <textarea rows={4} className="w-full bg-surface border border-neutral-800 p-4 text-white focus:outline-none focus:border-primary transition-colors rounded-lg resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button className="flex items-center justify-center gap-3 bg-primary text-white font-bold uppercase tracking-widest py-4 px-8 mt-2 hover:bg-red-700 transition-colors rounded-lg w-full">
                  Send Message <Send size={20} />
                </button>
             </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
