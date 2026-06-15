import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { FaReact, FaJsSquare, FaNodeJs } from 'react-icons/fa';
import { SiMongodb } from 'react-icons/si';
import { HiCpuChip } from 'react-icons/hi2';


import myProfilePic from '../assets/my-img.jpeg'; 

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Futuristic Background Gradients */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
      
      {/* Floating Technology Icons with Framer Motion Animations */}
      <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-1/4 left-10 text-blue-500/30 hidden lg:block"><FaReact size={50} /></motion.div>
      <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute bottom-1/4 left-20 text-yellow-500/20 hidden lg:block"><FaJsSquare size={45} /></motion.div>
      <motion.div animate={{ y: [0, -25, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute top-1/3 right-1/3 text-green-500/20 hidden lg:block"><FaNodeJs size={55} /></motion.div>
      <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 4.5 }} className="absolute bottom-1/3 right-10 text-emerald-600/30 hidden lg:block"><SiMongodb size={48} /></motion.div>
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute top-1/4 right-1/4 text-cyan-400/20 hidden lg:block"><HiCpuChip size={40} /></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content Area */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Hi, I am <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Fatima Haider</span>
          </h1>
          
          {/* Animated Typing Effect */}
          <div className="text-xl sm:text-3xl font-medium text-slate-400 h-16 mb-6">
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                1500,
                'AI Enthusiast',
                1500,
                'React Developer',
                1500
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
            />
          </div>
          
          <p className="text-slate-400 mb-8 max-w-lg leading-relaxed">
            My goal is to become a highly skilled software developer, continuously learn modern technologies, and build impactful applications that solve real-world problems.
          </p>
          
          {/* Action Buttons Section */}
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full font-semibold border border-slate-700 text-slate-300 hover:bg-slate-800/50 hover:border-slate-500 transition-all">
              Contact Me
            </a>
            
            {/* REAL DOWNLOAD RESUME ANCHOR TAG */}
            <a 
              href="/resume.pdf" // Points directly to public/resume.pdf
              download="Fatima_Haider_Resume.pdf" // Renames the file when downloaded
              className="px-6 py-3 rounded-full font-semibold bg-slate-800/80 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30 transition-all text-center cursor-pointer"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Content Area (Image Circle) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center relative"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 p-1 shadow-2xl shadow-blue-500/20">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-500/10 z-10 pointer-events-none"></div>
              
              {/* Real Profile Image Display instead of text */}
              <img 
                src={myProfilePic} 
                alt="Fatima Haider" 
                className="w-full h-full object-cover z-0"
                onError={(e) => {
                  // Agar image path galat ho toh fallback text dikhane ke liye
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />

              {/* Fallback Text (Sirf tab dikhega agar image load na ho sake) */}
              <span className="hidden text-5xl font-black tracking-widest text-slate-700 absolute">FH</span>
              
              <div className="absolute text-slate-300 text-sm bottom-4 z-20 font-mono bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800">
                Full-Stack Dev
              </div>
            </div>
            
            {/* Animated Cyber Ring */}
            <div className="absolute -inset-4 border border-dashed border-cyan-500/30 rounded-full animate-[spin_40s_linear_infinite]"></div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;