import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Contact = () => {
  
  const ACCESS_KEY = "b50641de-18b2-4bcd-a656-3c9ae02f6fa6";

  return (
    <section id="contact" className="py-24 bg-slate-950/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block">Get In Touch</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-2 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          
          {/* Left Side: Contact Direct Links */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-4"
          >
            {/* Email Box */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400"><FiMail size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">Email Me</p>
                <a href="mailto:aimanfatima888786@gmail.com" className="text-sm sm:text-base font-semibold text-white hover:text-blue-400 transition-colors break-all">
                  aimanfatima888786@gmail.com
                </a>
              </div>
            </div>

            {/* LinkedIn Box */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400"><FiLinkedin size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">LinkedIn</p>
                <a href="https://www.linkedin.com/in/fatima-haider-3b36b8385/" target="_blank" rel="noreferrer" className="text-sm sm:text-base font-semibold text-white hover:text-cyan-400 transition-colors">
                  Fatima Haider Profile
                </a>
              </div>
            </div>

            {/* GitHub Box */}
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4 bg-slate-900/50 border border-slate-800/80 backdrop-blur-md">
              <div className="p-3 rounded-xl bg-slate-500/10 text-slate-300"><FiGithub size={24} /></div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">GitHub</p>
                <a href="https://github.com/fatimahaider786" target="_blank" rel="noreferrer" className="text-sm sm:text-base font-semibold text-white hover:text-slate-300 transition-colors">
                  github.com/fatimahaider786
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form (Direct Email Submission) */}
          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            action="https://api.web3forms.com/submit"
            method="POST"
            className="md:col-span-3 glass-card p-8 rounded-2xl space-y-5 bg-slate-900/50 border border-slate-800/80 backdrop-blur-md"
          >
            {/* Hidden Input Fields for Web3Forms Configuration */}
            <input type="hidden" name="access_key" value={ACCESS_KEY} />
            <input type="hidden" name="from_name" value="Portfolio Contact Form" />
            <input type="hidden" name="subject" value="New Message From Portfolio Website" />
            
            {/* Success Page Redirect (Optional, Web3Forms default custom page) */}
            <input type="hidden" name="redirect" value="https://web3forms.com/success" />

            {/* Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Your Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                placeholder="John Doe" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" 
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Email Address</label>
              <input 
                type="email" 
                name="email" 
                required 
                placeholder="john@example.com" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" 
              />
            </div>

            {/* Message Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Message</label>
              <textarea 
                name="message" 
                required 
                rows={4} 
                placeholder="Let's build something awesome together..." 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
              ></textarea>
            </div>
            
            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-cyan-500/20 transition-all text-center cursor-pointer"
            >
              Send Message
            </button>
            
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;