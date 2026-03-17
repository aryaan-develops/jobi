"use client";

import { Search, MapPin, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 px-4 overflow-hidden">
      {/* Background with Blur/Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 transition-opacity duration-1000"
        style={{ 
          backgroundImage: 'url("/hero-bg.png")', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          filter: 'blur(4px)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background z-0" />

      <div className="relative z-10 max-w-5xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-bold tracking-wide uppercase">
            #1 Job Board for Modern Professionals
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight">
            Find your <span className="text-primary underline decoration-accent/30">dream career</span> <br /> 
            in a way that feels <span className="text-accent italic">natural.</span>
          </h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto font-medium">
            Discover opportunities that align with your passion and lifestyle. 
            Minimal design. Maximum results.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-2 md:p-3 rounded-2xl flex flex-col md:flex-row items-center gap-2 relax-shadow">
            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 bg-background/50 rounded-xl border border-muted/50 focus-within:border-primary/30 transition-all">
              <Briefcase className="text-secondary" size={20} />
              <input 
                type="text" 
                placeholder="Job title or interest..." 
                className="w-full bg-transparent outline-none text-foreground placeholder:text-secondary/50 font-medium"
              />
            </div>
            
            <div className="w-px h-8 bg-muted md:flex hidden" />

            <div className="flex-1 w-full flex items-center gap-3 px-4 py-3 bg-background/50 rounded-xl border border-muted/50 focus-within:border-primary/30 transition-all">
              <MapPin className="text-secondary" size={20} />
              <input 
                type="text" 
                placeholder="Select area..." 
                className="w-full bg-transparent outline-none text-foreground placeholder:text-secondary/50 font-medium"
              />
            </div>

            <button className="w-full md:w-auto bg-primary text-white px-8 py-4 rounded-xl hover:bg-primary/90 transition-all font-bold flex items-center justify-center gap-2 relax-shadow">
              <Search size={20} />
              <span>Search Jobs</span>
            </button>
          </div>
          
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-secondary font-medium">
            <span>Popular:</span>
            {['UI/UX Design', 'Full-stack Dev', 'Marketing', 'Remote Work'].map((tag) => (
              <button key={tag} className="px-3 py-1 rounded-full border border-muted hover:border-primary/30 hover:bg-white transition-all">
                {tag}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
