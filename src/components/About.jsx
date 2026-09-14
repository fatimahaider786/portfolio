import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-extrabold text-white tracking-tight">About Me</h2>
          <p className="text-slate-400 text-sm mt-2">A quick look at my journey, background, and what drives me</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-xl flex flex-col justify-center"
          >
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Hello! I'm <span className="text-indigo-400 font-semibold">Fatima Haider</span>, a Full-Stack Developer and AI enthusiast currently expanding my expertise through a <span className="text-indigo-400 font-semibold">BBIT</span> degree alongside professional training from Arfa Tower and NAVTTC. 
            </p>
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg mt-4">
              I love building things that live on the web—from responsive MERN stack applications and clean user interfaces to machine learning models and automated n8n workflows. For me, it's all about solving real problems with clean, efficient code.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-indigo-950/30 to-slate-900/50 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Quick Highlights</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2">🎓 <span className="text-slate-400">BBIT Student</span></li>
                <li className="flex items-center gap-2">🏆 <span className="text-slate-400">Arfa Tower & NAVTTC Certified</span></li>
                <li className="flex items-center gap-2">💡 <span className="text-slate-400">Full-Stack & AI Builder</span></li>
                <li className="flex items-center gap-2">⚡ <span className="text-slate-400">Automation & Analytics</span></li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/60">
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">Based in Lahore, Pakistan</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

About.displayName = "About";

export default About;