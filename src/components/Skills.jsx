import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React.js", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "Redux Toolkit", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Bootstrap", level: 85 }
      ]
    },
    {
      category: "Backend & Full-Stack",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 78 },
        { name: "MongoDB", level: 80 },
        { name: "REST APIs", level: 82 }
      ]
    },
    {
      category: "AI, Data Science & Automation",
      skills: [
        { name: "Python", level: 85 },
        { name: "Data Science & Analytics", level: 80 },
        { name: "Machine Learning & CNN", level: 78 },
        { name: "Streamlit Apps", level: 88 },
        { name: "n8n Automation", level: 85 },
        { name: "Git, GitHub & Tools", level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">My Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-2 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <motion.div 
              key={catIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-6 pb-2 border-b border-slate-800 text-cyan-400">
                  {cat.category}
                </h3>
                <div className="space-y-5">
                  {cat.skills.map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300 font-medium">{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: idx * 0.05 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;