import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  const education = [
    { title: "Web Development & AI Training", institution: "Arfa Tower", desc: "Advanced program targeting Full-Stack ecosystem and AI integration." },
    { title: "NAVTTC Web Development Course", institution: "National Vocational and Technical Training Commission", desc: "Rigorous industry-standard technical training in modern software methodologies." },
    { title: "Intermediate (I.Com)", institution: "Axiom Academy", desc: "Commerce base supporting analytical mindset." }
  ];

  const experience = [
    { title: "Completed NAVTTC IT Web Development Training", desc: "Mastered building responsive web application architecture and cloud-ready systems." },
    { title: "Built Multiple Production-Level React Projects", desc: "Engineered single-page interactive applications managing state via modern architectures like Redux Toolkit." },
    { title: "Version Control Workflow Management", desc: "Expert tracking of micro-commits and branch distribution systems via Git and GitHub pipelines." },
    { title: "Responsive Interface Engineering", desc: "Crafting optimized layout mechanics across mobile, viewport tablets, and desktop arrays." }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Education Block */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <FaGraduationCap className="text-blue-500 text-3xl" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Education</h2>
            </div>
            <div className="border-l-2 border-slate-800 ml-3 space-y-8 relative">
              {education.map((edu, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 before:content-[''] before:absolute before:left-[-7px] before:top-1.5 before:w-3 before:h-3 before:bg-blue-500 before:rounded-full"
                >
                  <h4 className="text-lg font-bold text-white">{edu.title}</h4>
                  <span className="text-sm font-medium text-cyan-400">{edu.institution}</span>
                  <p className="text-slate-400 mt-2 text-sm leading-relaxed">{edu.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Block */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <FaBriefcase className="text-cyan-400 text-2xl" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Experience</h2>
            </div>
            <div className="border-l-2 border-slate-800 ml-3 space-y-8 relative">
              {experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 before:content-[''] before:absolute before:left-[-7px] before:top-1.5 before:w-3 before:h-3 before:bg-cyan-400 before:rounded-full"
                >
                  <h4 className="text-lg font-bold text-white">{exp.title}</h4>
                  <p className="text-slate-400 mt-1 text-sm leading-relaxed">{exp.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


export default Experience;