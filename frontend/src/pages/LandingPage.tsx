import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Search, Globe, User, ArrowLeft, ArrowRight, Calendar, Users, MapPin, Briefcase, Clock, Building } from 'lucide-react';
import MatchYourCourseLogo from '../components/MatchYourCourseLogo';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [activeTab, setActiveTab] = React.useState<'degrees' | 'certifications'>('degrees');
  const [searchQuery, setSearchQuery] = React.useState({
    field: '',
    level: '',
    institution: ''
  });

  const handleSearch = () => {
    // In a real app, we would pass these to the assessment or results
    // For now, we trigger the assessment which is the core product
    onStart();
  };

  return (
    <div className="min-h-screen bg-dis-cream font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] overflow-hidden">
        {/* Liquid Background Elements for Hero */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          <motion.div 
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -left-24 w-96 h-96 bg-dis-coral/30 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              x: [0, -100, 0], 
              y: [0, 100, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 -right-24 w-80 h-80 bg-dis-green/30 rounded-full blur-3xl"
          />
        </div>

        <img 
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2000"
          alt="Learning Environment"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="font-serif text-6xl sm:text-7xl md:text-9xl text-white mb-2 drop-shadow-lg">Match</h2>
            <div className="flex items-center gap-4 mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tight drop-shadow-md">YOUR COURSE</h1>
            </div>
            <p className="text-base sm:text-lg md:text-xl text-white font-medium mb-10 drop-shadow-md max-w-md leading-relaxed">
              Find the academic path that truly fits your psychological profile.
            </p>
            
            <button 
              onClick={onStart}
              className="bg-dis-cream text-dis-dark px-8 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm font-bold tracking-widest uppercase hover:bg-white transition-all shadow-xl hover:scale-105"
            >
              START ASSESSMENT
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-12 right-12 flex gap-4">
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-dis-cream transition-colors shadow-lg">
            <ArrowLeft size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-dis-cream transition-colors shadow-lg">
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Search Bar */}
      <div className="bg-dis-coral py-12 px-6 md:px-24 relative overflow-hidden">
        {/* Liquid Background Elements for Search Bar */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <motion.div 
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-12 -left-12 w-64 h-64 bg-white/20 rounded-full blur-2xl"
          />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 relative z-10 glass-card liquid-glass p-8 rounded-[40px] shadow-2xl border-white/30">
          <div className="bg-white/20 p-1.5 rounded-full flex shrink-0 relative min-w-[280px] sm:min-w-[320px] backdrop-blur-md border border-white/30">
            <motion.div 
              layoutId="activeTab"
              className="absolute bg-white rounded-full shadow-sm"
              initial={false}
              animate={{
                x: activeTab === 'degrees' ? 0 : '100%',
              }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              style={{ top: 6, bottom: 6, left: 6, width: 'calc(50% - 6px)' }}
            />
            <button 
              onClick={() => setActiveTab('degrees')}
              className={`relative z-10 flex-1 px-6 sm:px-10 py-2.5 sm:py-3.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-colors duration-300 flex items-center justify-center text-center ${activeTab === 'degrees' ? 'text-dis-dark' : 'text-dis-dark/60 hover:text-dis-dark'}`}
            >
              Degrees
            </button>
            <button 
              onClick={() => setActiveTab('certifications')}
              className={`relative z-10 flex-1 px-6 sm:px-10 py-2.5 sm:py-3.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-colors duration-300 flex items-center justify-center text-center ${activeTab === 'certifications' ? 'text-dis-dark' : 'text-dis-dark/60 hover:text-dis-dark'}`}
            >
              Certifications
            </button>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
            <div className="border-b-2 border-dis-dark/20 pb-2 group focus-within:border-dis-dark transition-colors">
              <label className="text-[10px] font-bold tracking-widest uppercase text-dis-dark/60 block mb-2">
                {activeTab === 'degrees' ? 'FIELD' : 'SKILL'}
              </label>
              <div className="flex items-center gap-3">
                {activeTab === 'degrees' ? <Globe size={18} className="text-dis-dark" /> : <Briefcase size={18} className="text-dis-dark" />}
                <input 
                  type="text" 
                  placeholder={activeTab === 'degrees' ? "Any Field" : "e.g. Data Science"} 
                  value={searchQuery.field}
                  onChange={(e) => setSearchQuery({ ...searchQuery, field: e.target.value })}
                  className="bg-transparent border-none outline-none text-dis-dark font-medium placeholder:text-dis-dark/40 w-full" 
                />
              </div>
            </div>
            <div className="border-b-2 border-dis-dark/20 pb-2 group focus-within:border-dis-dark transition-colors">
              <label className="text-[10px] font-bold tracking-widest uppercase text-dis-dark/60 block mb-2">
                {activeTab === 'degrees' ? 'LEVEL' : 'DURATION'}
              </label>
              <div className="flex items-center gap-3">
                {activeTab === 'degrees' ? <Users size={18} className="text-dis-dark" /> : <Clock size={18} className="text-dis-dark" />}
                <input 
                  type="text" 
                  placeholder={activeTab === 'degrees' ? "Any Level" : "e.g. 6 Months"} 
                  value={searchQuery.level}
                  onChange={(e) => setSearchQuery({ ...searchQuery, level: e.target.value })}
                  className="bg-transparent border-none outline-none text-dis-dark font-medium placeholder:text-dis-dark/40 w-full" 
                />
              </div>
            </div>
            <div className="border-b-2 border-dis-dark/20 pb-2 group focus-within:border-dis-dark transition-colors">
              <label className="text-[10px] font-bold tracking-widest uppercase text-dis-dark/60 block mb-2">
                {activeTab === 'degrees' ? 'INSTITUTION' : 'PROVIDER'}
              </label>
              <div className="flex items-center gap-3">
                {activeTab === 'degrees' ? <MapPin size={18} className="text-dis-dark" /> : <Building size={18} className="text-dis-dark" />}
                <input 
                  type="text" 
                  placeholder={activeTab === 'degrees' ? "Anywhere" : "e.g. Coursera"} 
                  value={searchQuery.institution}
                  onChange={(e) => setSearchQuery({ ...searchQuery, institution: e.target.value })}
                  className="bg-transparent border-none outline-none text-dis-dark font-medium placeholder:text-dis-dark/40 w-full" 
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleSearch}
            className="bg-dis-dark text-white px-10 py-5 text-xs font-bold tracking-widest uppercase flex items-center gap-3 hover:bg-dis-red transition-colors w-full md:w-auto justify-center shadow-xl"
          >
            <Search size={18} /> SEARCH COURSES
          </button>
        </div>
      </div>

      {/* "Beat BORING" Section */}
      <section className="bg-dis-indigo py-32 sm:py-48 px-6 overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dis-coral/20 rounded-full blur-[120px]"
          />
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <motion.span 
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring" }}
                className="absolute -top-12 -left-16 sm:-top-20 sm:-left-24 text-dis-cream font-serif text-6xl sm:text-8xl md:text-[10rem] z-20 drop-shadow-2xl"
              >
                Beat
              </motion.span>
              <h2 className="text-[25vw] sm:text-[20vw] md:text-[22vw] font-black text-white leading-none tracking-tighter uppercase select-none mix-blend-overlay">
                BORING
              </h2>
            </div>
            
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: '100%', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1.2, ease: "circOut" }}
              className="h-1.5 bg-white/40 mt-12 max-w-md rounded-full"
            />
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-12 text-white font-black uppercase tracking-[0.6em] text-[10px] sm:text-xs"
            >
              Learning, redefined by your psychology.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
