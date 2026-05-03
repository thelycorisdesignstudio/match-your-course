import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, Clock, Download, Share2, Star, Target, Zap, ChevronRight, TrendingUp } from 'lucide-react';
import { MOCK_COURSES } from '../types';

const MOCK_CERTIFICATES = [
  { id: '1', title: 'Advanced Precision Matching', issuer: 'Lycoris Labs', date: 'May 2026', level: 'Expert' },
  { id: '2', title: 'Cognitive Architecture Design', issuer: 'University of Oxford', date: 'Jan 2025', level: 'Intermediate' },
  { id: '3', title: 'Psychometric Data Analysis', issuer: 'MIT Professional Education', date: 'Dec 2024', level: 'Advanced' },
];

export default function Portfolio() {
  // Simulate recommendations based on a high-depth profile
  const recommendations = MOCK_COURSES.filter(c => c.demandProfile.cognitiveDepth > 85).slice(0, 2);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
        <div>
          <h1 className="text-5xl font-black text-dis-dark uppercase tracking-tighter mb-2">My Portfolio</h1>
          <p className="text-dis-dark/40 font-bold uppercase text-xs tracking-[0.2em]">Your verified record of intellectual growth.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-100 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm flex items-center gap-2">
            <Share2 size={14} /> Share Portfolio
          </button>
          <button className="bg-dis-dark text-white px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-2 hover:bg-dis-red transition-colors">
            <Download size={14} /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-dis-dark">
        <div className="lg:col-span-2 space-y-12">
          {/* Growth Track Indicator */}
          <section className="bg-white rounded-[40px] p-8 sm:p-12 border border-gray-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-dis-green/10 -mr-16 -mt-16 rounded-full blur-2xl" />
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-dis-green/10 rounded-2xl flex items-center justify-center text-dis-green shadow-sm">
                <TrendingUp size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Portfolio Growth</h2>
                <p className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">Tracking trajectory vs global benchmarks</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 bg-dis-cream/50 rounded-3xl border border-dis-dark/5">
                  <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest mb-2">Neural Resonance Score</div>
                  <div className="text-4xl font-black">94.8</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-bold text-dis-green">+4.2%</span>
                    <span className="text-[10px] font-bold text-dis-dark/20 uppercase tracking-widest">from last quarter</span>
                  </div>
                </div>
                <div className="p-6 bg-dis-cream/50 rounded-3xl border border-dis-dark/5">
                  <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest mb-2">Verified Skill Points</div>
                  <div className="text-4xl font-black">12,450</div>
                </div>
              </div>
              <div className="bg-dis-dark rounded-3xl p-8 text-white relative flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight mb-2">Next Milestone</h3>
                  <p className="text-xs text-white/60 font-medium leading-relaxed">Complete "Advanced Neuro-Linguistic Matching" to reach <span className="text-dis-coral">Elite Tier</span> status.</p>
                </div>
                <div className="mt-8">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                    <span>Progress to Elite</span>
                    <span>72%</span>
                  </div>
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-dis-coral" style={{ width: '72%' }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recommended for Portfolio Expansion */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-dis-cream rounded-2xl flex items-center justify-center text-dis-red shadow-sm">
                  <BookOpen size={24} />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Expand Your Portfolio</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recommendations.map((course) => (
                <div key={course.id} className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="px-3 py-1 bg-dis-coral/10 text-dis-coral rounded-full text-[8px] font-black uppercase tracking-[0.2em]">
                      High Impact Match
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-black text-dis-green">
                      <TrendingUp size={12} /> +12% Growth
                    </div>
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight mb-2 group-hover:text-dis-red transition-colors leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-[10px] text-dis-dark/60 font-medium mb-6 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest">
                      {course.provider}
                    </div>
                    <button className="text-[10px] font-black uppercase tracking-widest text-dis-red hover:underline flex items-center gap-1">
                      Enrol Now <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Credentials */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-dis-cream rounded-2xl flex items-center justify-center text-dis-red shadow-sm">
                <Award size={24} />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight">Verified Credentials</h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {MOCK_CERTIFICATES.map((cert) => (
                <div key={cert.id} className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-dis-dark/20 group-hover:text-dis-red transition-colors">
                        <Star size={32} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-dis-dark uppercase tracking-tight mb-1">{cert.title}</h3>
                        <div className="text-xs font-bold text-dis-dark/40 uppercase tracking-widest">{cert.issuer}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest mb-1">Issued</div>
                        <div className="text-xs font-bold text-dis-dark uppercase tracking-tight">{cert.date}</div>
                      </div>
                      <div className="px-4 py-2 bg-dis-green/10 text-dis-green rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {cert.level}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Learning Journey */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-dis-cream rounded-2xl flex items-center justify-center text-dis-red shadow-sm">
                <BookOpen size={24} />
              </div>
              <h2 className="text-2xl font-black text-dis-dark uppercase tracking-tight">Learning Journey</h2>
            </div>
            <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm">
              <div className="space-y-12">
                {[
                  { title: 'Precision Matching Fundamentals', status: 'Completed', time: '42h', date: 'Feb 2025' },
                  { title: 'Advanced Psychometrics', status: 'In Progress', time: '18h / 30h', date: 'Active' },
                  { title: 'Cognitive Science 101', status: 'Completed', time: '24h', date: 'Jan 2025' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 relative">
                    {i !== 2 && <div className="absolute left-6 top-12 bottom-[-48px] w-0.5 bg-gray-100" />}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10 ${item.status === 'Completed' ? 'bg-dis-green text-white' : 'bg-dis-coral text-white'}`}>
                      {item.status === 'Completed' ? <Zap size={20} /> : <Clock size={20} />}
                    </div>
                    <div className="flex-1 pb-12 border-b border-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-black text-dis-dark uppercase tracking-tight">{item.title}</h3>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-dis-dark/40">{item.date}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-dis-dark/60">{item.status}</div>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <div className="text-[10px] font-bold uppercase tracking-widest text-dis-dark/60">{item.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Cognitive Profile Summary */}
          <div className="bg-dis-red rounded-[40px] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full -mr-32 -mt-32" />
            <Target className="text-dis-green mb-6 relative z-10" size={40} />
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 relative z-10">Cognitive Profile</h3>
            <div className="space-y-6 relative z-10">
              {[
                { label: 'Cognitive Depth', val: 88 },
                { label: 'Challenge Appetite', val: 92 },
                { label: 'Social Affinity', val: 45 },
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span>{stat.label}</span>
                    <span>{stat.val}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-dis-green" style={{ width: `${stat.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-10 w-full py-4 bg-white text-dis-red rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-dis-cream transition-all relative z-10">
              View Detailed Profile
            </button>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-dis-dark uppercase tracking-tight mb-6">Achievements</h3>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center text-dis-dark/10 hover:text-dis-coral transition-colors cursor-help group relative">
                  <Star size={24} />
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-dis-dark text-white text-[8px] font-bold uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Badge #{i}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
