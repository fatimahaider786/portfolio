import React from 'react';
import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} Fatima Haider. All Rights Reserved.
        </div>
        <div className="flex items-center gap-6 text-slate-400">
          <a href="mailto:aimanfatima888786@gmail.com" className="hover:text-blue-400 transition-colors"><FiMail size={18} /></a>
          <a href="https://www.linkedin.com/in/fatima-haider-3b36b8385/" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors"><FiLinkedin size={18} /></a>
          <a href="https://github.com/fatimahaider786" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><FiGithub size={18} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;