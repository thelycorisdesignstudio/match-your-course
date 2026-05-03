import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, BookOpen, Clock, BarChart, ChevronRight } from 'lucide-react';
import { MOCK_COURSES, Course } from '../types';
import { cn } from '../lib/utils';

export default function CourseSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filters, setFilters] = useState({
    minCognitiveDepth: 0,
    difficulty: 'All',
    socialStructure: 'All'
  });

  const categories = ['All', ...new Set(MOCK_COURSES.flatMap(c => c.domainTags))];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const socialStructures = ['All', 'Independent', 'Collaborative', 'Competitive'];

  const filteredCourses = MOCK_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.domainTags.includes(selectedCategory);
    const matchesCognitive = course.demandProfile.cognitiveDepth >= filters.minCognitiveDepth;
    const matchesDifficulty = filters.difficulty === 'All' || course.difficulty === filters.difficulty;
    const matchesSocial = filters.socialStructure === 'All' || course.socialStructure === filters.socialStructure;
    
    return matchesSearch && matchesCategory && matchesCognitive && matchesDifficulty && matchesSocial;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-dis-dark">
      <div className="mb-16">
        <h1 className="text-5xl font-black uppercase tracking-tighter mb-4">Find your next challenge.</h1>
        <p className="text-xl text-dis-dark/60 font-medium max-w-2xl">
          Search through thousands of courses across all major platforms, filtered by your unique Lycoris-mapped cognitive architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* FILTERS SIDEBAR */}
        <div className="lg:col-span-1 space-y-10">
          <div className="sticky top-24 space-y-10">
            <div>
              <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <Filter size={12} /> Domain Focus
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                      selectedCategory === cat 
                        ? "bg-dis-dark text-white shadow-lg" 
                        : "bg-white border border-dis-dark/5 text-dis-dark/60 hover:border-dis-dark"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6">
                Min. Cognitive Depth ({filters.minCognitiveDepth}%)
              </label>
              <input 
                type="range"
                min="0"
                max="100"
                value={filters.minCognitiveDepth}
                onChange={(e) => setFilters({ ...filters, minCognitiveDepth: parseInt(e.target.value) })}
                className="w-full h-1 bg-dis-dark/10 rounded-lg appearance-none cursor-pointer accent-dis-red"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6">
                Difficulty Level
              </label>
              <div className="space-y-2">
                {difficulties.map(diff => (
                  <button
                    key={diff}
                    onClick={() => setFilters({ ...filters, difficulty: diff })}
                    className={`w-full text-left px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                      filters.difficulty === diff ? 'bg-dis-dark text-white border-dis-dark shadow-md' : 'bg-white border-dis-dark/5 text-dis-dark/60 hover:bg-dis-cream'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6">
                Social Structure
              </label>
              <div className="space-y-2">
                {socialStructures.map(ss => (
                  <button
                    key={ss}
                    onClick={() => setFilters({ ...filters, socialStructure: ss })}
                    className={`w-full text-left px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                      filters.socialStructure === ss ? 'bg-dis-dark text-white border-dis-dark shadow-md' : 'bg-white border-dis-dark/5 text-dis-dark/60 hover:bg-dis-cream'
                    }`}
                  >
                    {ss}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RESULTS AREA */}
        <div className="lg:col-span-3 space-y-8">
          <div className="relative mb-12">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-dis-dark/20" size={20} />
            <input 
              type="text"
              placeholder="Search by topic, skill, or platform..."
              className="w-full pl-16 pr-8 py-6 bg-white border border-dis-dark/5 rounded-[32px] shadow-sm focus:ring-2 focus:ring-dis-red/20 transition-all outline-none text-lg font-medium placeholder:text-dis-dark/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course, idx) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-dis-dark/5 rounded-[40px] p-8 hover:shadow-2xl transition-all group relative flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-dis-red uppercase tracking-[0.2em]">{course.provider}</span>
                      <h3 className="text-xl font-black uppercase tracking-tight group-hover:text-dis-red transition-colors leading-tight">{course.title}</h3>
                    </div>
                    <div className="bg-dis-cream px-3 py-2 rounded-xl text-dis-dark font-black text-sm border border-dis-dark/5">
                      {course.demandProfile.cognitiveDepth}%
                    </div>
                  </div>
                  <p className="text-sm text-dis-dark/60 font-medium mb-8 flex-grow line-clamp-3">{course.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {course.domainTags.slice(0, 3).map(tag => (
                      <span key={tag} className="bg-dis-cream/50 border border-dis-dark/5 text-dis-dark/60 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-dis-dark/5 mt-auto">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-dis-dark/40">
                        <BookOpen size={12} className="text-dis-coral" /> {course.difficulty}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-dis-dark/40">
                        <BarChart size={12} className="text-dis-green" /> {course.socialStructure}
                      </div>
                    </div>
                    <button className="text-dis-dark font-black text-[10px] uppercase tracking-widest hover:text-dis-red flex items-center gap-1">
                      Details <ChevronRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredCourses.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-32 bg-white rounded-[40px] border border-dashed border-dis-dark/10"
            >
              <Search className="mx-auto text-dis-dark/10 mb-6" size={48} />
              <p className="text-xl text-dis-dark/40 font-black uppercase tracking-tighter">No neural matches found.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setFilters({ minCognitiveDepth: 0, difficulty: 'All', socialStructure: 'All' });
                }}
                className="mt-6 text-dis-red font-bold text-[10px] uppercase tracking-widest hover:underline"
              >
                Reset all filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
