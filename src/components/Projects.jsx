import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const projectList = [
    { title: "Weather App", link: "https://reactjs-weather-eta.vercel.app/", tags: ["React", "CSS", "API Integration"], desc: "Real-time global weather tracker featuring dynamic data fetching." },
    { title: "Chat Application", link: "https://chatapp-client-ruby.vercel.app/", tags: ["React", "Node.js", "MongoDB"], desc: "Real-time communication engine with responsive state management." },
    { title: "E-Commerce Store", link: "https://e-commerce-store-three-roan.vercel.app/", tags: ["React", "Redux Toolkit", "Tailwind"], desc: "Premium online storefront layout featuring robust automated cart metrics." },
    { title: "Netflix Clone", link: "https://netfilx-react-js.vercel.app/", tags: ["React.js", "Tailwind CSS", "TMDB API"], desc: "High fidelity interface clone with absolute video catalog queries." },
    { title: "Redux Toolkit Project", link: "https://redux-toolkit-ivory.vercel.app/", tags: ["React", "Redux Toolkit"], desc: "Advanced state slice architecture showcase application." },
    { title: "Product Website", link: "https://product-reactjs-one.vercel.app/", tags: ["React.js", "Tailwind"], desc: "Fully responsive interactive production catalog optimized for marketing display." },
    { title: "React Forms Project", link: "https://reactjs-forms-omega.vercel.app/", tags: ["React", "Form Handling"], desc: "Advanced client side validations mapping absolute schema layouts." },
    { title: "Advanced Todo App", link: "https://todolist-eight-chi-56.vercel.app/", tags: ["React", "Local Storage"], desc: "Optimized state scheduler managing persistent item nodes." },
    { title: "Todo List Application", link: "https://todolist-e6zn.vercel.app/", tags: ["JavaScript", "HTML", "CSS"], desc: "Clean layout workflow task scheduling framework application." },
    { title: "Todo React Application", link: "https://todo-react-js-vert.vercel.app/", tags: ["React", "Hooks"], desc: "Streamlined component lifecycles state orchestration project." }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-2 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectList.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((t, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider font-semibold bg-slate-800 text-cyan-400 px-2.5 py-1 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-800/60 z-10">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-blue-600 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <FiExternalLink /> Live Demo
                </a>
                <a 
                  href="https://github.com/fatimahaider786" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <FiGithub /> GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;