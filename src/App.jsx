import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience'; // Corrected import name
import Projects from './components/Projects'; // Matches your Projects component
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1.5 seconds Premium Loading Screen Animation Effect
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#020617] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 font-mono text-xs tracking-widest text-slate-400 uppercase animate-pulse">
          Initializing Portfolio...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#020617] min-h-screen text-slate-100 overflow-hidden selection:bg-cyan-500 selection:text-slate-900">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience /> {/* Corrected component call tag */}
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;