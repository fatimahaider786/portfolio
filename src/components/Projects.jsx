import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const projectList = [
    // --- New Stitch & Web Apps ---
    { 
      title: "Google Stitch Project 1", 
      link: "https://stitch.withgoogle.com/projects/16577394263707177950", 
      tags: ["Stitch", "Google AI", "Web App"], 
      desc: "Innovative workflow and design solution built using Google Stitch platform." 
    },
    { 
      title: "Google Stitch Project 2", 
      link: "https://stitch.withgoogle.com/projects/5975981047235243264", 
      tags: ["Stitch", "Google AI", "Development"], 
      desc: "Advanced interactive application prototype configured on Google Stitch." 
    },
    { 
      title: "Sunshine Boutique Bloom", 
      link: "https://sunshine-boutique-bloom.lovable.app", 
      tags: ["E-Commerce", "UI/UX", "Lovable"], 
      desc: "Modern and vibrant boutique storefront layout featuring responsive product showcases." 
    },

    // --- Main Full-Stack Project ---
    { 
      title: "Full-Stack Web Application", 
      link: "https://full-stack-frontent.vercel.app", 
      tags: ["Full-Stack", "React", "Node.js", "MongoDB"], 
      desc: "Robust full-stack ecosystem application featuring integrated frontend-backend architecture." 
    },

    // --- AI / ML & Streamlit Projects ---
    { 
      title: "MCP Project Dashboard", 
      link: "https://mcp-project-ejtblwjafeqlgmve6pfzr5.streamlit.app", 
      tags: ["Python", "Streamlit", "AI"], 
      desc: "Interactive MCP project interface deployed on Streamlit cloud ecosystem." 
    },
    { 
      title: "AI Chatbot Application", 
      link: "https://chatbotpy-pgp3y6h7rxrgsznykhvrvt.streamlit.app", 
      tags: ["Python", "Streamlit", "NLP"], 
      desc: "Real-time interactive conversational chat application powered by Python backend." 
    },
    { 
      title: "Rice Classification Model", 
      link: "https://rice-classification-hdu4sqj4cfxewhvjipxhne.streamlit.app", 
      tags: ["Machine Learning", "Streamlit", "Python"], 
      desc: "ML-powered image classification tool to accurately categorize rice grain species." 
    },
    { 
      title: "KNN Classification App", 
      link: "https://knn-classified-iapbimmkdjtkzzzqjunps2.streamlit.app", 
      tags: ["Machine Learning", "KNN", "Python"], 
      desc: "K-Nearest Neighbors predictive classifier demonstrating dynamic data modeling." 
    },
    { 
      title: "House Price Prediction", 
      link: "https://house-price-prediction-d6vfqxfmqrh3zbq4aqmcew.streamlit.app", 
      tags: ["Data Science", "Regression", "Python"], 
      desc: "Predictive analytics regression model estimating real estate property values." 
    },
    { 
      title: "Diabetes Predictor", 
      link: "https://diabetes-predictor-2azqcfa3lvtfrypzt99jpc.streamlit.app", 
      tags: ["Healthcare AI", "Classification", "Python"], 
      desc: "Medical diagnostic prediction app utilizing patient health metrics." 
    },
    { 
      title: "Decision Tree Classifier", 
      link: "https://decision-tree-zjmhhvzb2pyzefr9nc7n8l.streamlit.app", 
      tags: ["Machine Learning", "Decision Tree", "Streamlit"], 
      desc: "Visualizing classification rules and splits using structured decision trees." 
    },
    { 
      title: "CNN Vehicle Classification", 
      link: "https://cnn-vehicle-classification-bpkrsqhkl5wwo6xoqutnwz.streamlit.app", 
      tags: ["Deep Learning", "CNN", "TensorFlow"], 
      desc: "Convolutional Neural Network model built for automated vehicle category detection." 
    },
    { 
      title: "Cat & Dog Classifier", 
      link: "https://cat-dog-classification-czba2pi2bxbnxtvsk9ntvx.streamlit.app", 
      tags: ["Deep Learning", "Computer Vision", "Python"], 
      desc: "Image recognition model trained to distinguish between cats and dogs." 
    },

    // --- Existing React / Frontend Projects ---
    { title: "Weather App", link: "https://reactjs-weather-eta.vercel.app/", tags: ["React", "CSS", "API Integration"], desc: "Real-time global weather tracker featuring dynamic data fetching." },
    { title: "Chat Application", link: "https://chatapp-client-ruby.vercel.app/", tags: ["React", "Node.js", "MongoDB"], desc: "Real-time communication engine with responsive state management." },
    { title: "E-Commerce Store", link: "https://e-commerce-store-three-roan.vercel.app/", tags: ["React", "Redux Toolkit", "Tailwind"], desc: "Premium online storefront layout featuring robust automated cart metrics." },
    { title: "Netflix Clone", link: "https://netfilx-react-js.vercel.app/", tags: ["React.js", "Tailwind CSS", "TMDB API"], desc: "High fidelity interface clone with absolute video catalog queries." },
    { title: "Simple Todolist", link: "https://redux-toolkit-ivory.vercel.app/", tags: ["React", "Redux Toolkit"], desc: "Advanced state slice architecture showcase application." },
    { title: "Product Website", link: "https://product-reactjs-one.vercel.app/", tags: ["React.js", "Tailwind"], desc: "Fully responsive interactive production catalog optimized for marketing display." },
    { title: "React Forms Project", link: "https://reactjs-forms-omega.vercel.app/", tags: ["React", "Form Handling"], desc: "Advanced client side validations mapping absolute schema layouts." },
    { title: "Advanced Todo App", link: "https://todolist-eight-chi-56.vercel.app/", tags: ["React", "Local Storage"], desc: "Optimized state scheduler managing persistent item nodes." },
    { title: "TinyURL Frontent", link: "https://todolist-e6zn.vercel.app/", tags: ["JavaScript", "HTML", "CSS"], desc: "Clean layout workflow task scheduling framework application." },
    { title: "Calculator, counter", link: "https://todo-react-js-vert.vercel.app/", tags: ["React", "Hooks"], desc: "Streamlined component lifecycles state orchestration project." }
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