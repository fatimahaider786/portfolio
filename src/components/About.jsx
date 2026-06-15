import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-2 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 glass-card p-8 rounded-2xl flex flex-col justify-center"
          >
            <p className="text-slate-300 leading-relaxed text-lg">
              I am a passionate <span className="text-cyan-400 font-semibold">Full Stack Developer</span> with specialized training in Modern Web Development and Artificial Intelligence. I love building highly functional, scalable, and responsive web applications using the MERN stack and modern tools.
            </p>
            <p className="text-slate-300 leading-relaxed text-lg mt-4">
              With a strong base certified by Arfa Tower and NAVTTC, I continuously challenge myself to learn emerging technologies and apply best practices to write clean, optimized, and recruiter-friendly code.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 rounded-2xl bg-gradient-to-br from-blue-900/10 to-transparent flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Quick Insights</h3>
              <ul className="space-y-3 text-slate-400">
                <li>📍 <strong className="text-slate-200">Location:</strong> Lahore, Pakistan</li>
                <li>💼 <strong className="text-slate-200">Availability:</strong> Remote / Full-time</li>
                <li>🎯 <strong className="text-slate-200">Focus:</strong> React, Node.js, AI APIs</li>
              </ul>
            </div>
            <div className="mt-6 border-t border-slate-800 pt-4 text-center">
              <span className="text-sm font-semibold tracking-wider text-cyan-400 uppercase">Ready for Opportunities</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;