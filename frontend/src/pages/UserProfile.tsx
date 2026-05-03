import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Award, Book, Share2, ShieldCheck, Zap, Target, BarChart3 } from 'lucide-react';
import { MOCK_COURSES, MOCK_USER } from '../types';
import LearnerProfile from '../components/LearnerProfile';
import { cn } from '../lib/utils';

export default function UserProfile() {
  const [advisorMode, setAdvisorMode] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [tempModel, setTempModel] = useState(MOCK_USER.learnerModel);
  const [userModel, setUserModel] = useState(MOCK_USER.learnerModel);

  const handleSaveModel = () => {
    setUserModel(tempModel);
    setIsRefining(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      {/* REFINEMENT MODAL */}
      {isRefining && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={() => setIsRefining(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white w-full max-w-2xl rounded-[40px] p-12 relative z-10 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Refine Learner Model</h2>
            <p className="text-gray-500 mb-10 font-medium">Manually adjust your psychological architecture to recalibrate the match engine.</p>
            
            <div className="space-y-10">
              <section>
                <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6">Cognitive Style</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Object.entries(tempModel.cognitiveStyle).map(([key, val]) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm font-bold text-gray-700 mb-2 capitalize">
                        <span>{key}</span>
                        <span>{val}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={val} 
                        onChange={(e) => setTempModel({
                          ...tempModel,
                          cognitiveStyle: { ...tempModel.cognitiveStyle, [key]: parseInt(e.target.value) }
                        })}
                        className="w-full h-2 bg-gray-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6">Motivation Topology</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Object.entries(tempModel.motivationTopology).map(([key, val]) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm font-bold text-gray-700 mb-2 capitalize">
                        <span>{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span>{val}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={val} 
                        onChange={(e) => setTempModel({
                          ...tempModel,
                          motivationTopology: { ...tempModel.motivationTopology, [key]: parseInt(e.target.value) }
                        })}
                        className="w-full h-2 bg-gray-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex gap-4 mt-12">
              <button 
                onClick={handleSaveModel}
                className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                Save & Recalibrate
              </button>
              <button 
                onClick={() => setIsRefining(false)}
                className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 mb-20">
        <div className="relative">
          <div className="w-40 h-40 rounded-[40px] bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl shadow-indigo-200">
            {MOCK_USER.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-2xl shadow-lg border border-gray-50">
            <ShieldCheck size={24} className="text-emerald-500" />
          </div>
        </div>
        
        <div className="text-center lg:text-left flex-grow">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight">{MOCK_USER.name}</h1>
            <div className="flex justify-center lg:justify-start gap-2">
              <span className="bg-indigo-50 text-indigo-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Verified Learner</span>
              {advisorMode && (
                <span className="bg-amber-50 text-amber-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <Zap size={12} /> Advisor Mode Active
                </span>
              )}
            </div>
          </div>
          <p className="text-xl text-gray-500 font-medium mb-8">Psychological Architecture: <span className="text-gray-900">Systems-Data Hybrid</span></p>
          
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => setAdvisorMode(!advisorMode)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all border",
                advisorMode 
                  ? "bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-200" 
                  : "bg-white text-gray-600 border-gray-100 hover:border-amber-200 hover:text-amber-600"
              )}
            >
              <Share2 size={18} />
              {advisorMode ? "Disable Advisor Mode" : "Enable Advisor Mode"}
            </button>
            <button 
              onClick={() => setIsRefining(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
            >
              <Settings size={18} />
              Refine Learner Model
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT COLUMN: THE PROFILE */}
        <div className="lg:col-span-8 space-y-12">
          <section>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Psychological Fingerprint</h2>
                <p className="text-gray-500 font-medium">Your internal representation as a learner, inferred from behavioral signals.</p>
              </div>
              <BarChart3 className="text-indigo-600" size={32} />
            </div>
            <LearnerProfile model={userModel} />
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">The Portfolio</h2>
                <p className="text-gray-500 font-medium">A living, verifiable record of demonstrated competencies.</p>
              </div>
              <Award className="text-indigo-600" size={32} />
            </div>
            <div className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Verified Skills</h3>
                  <div className="flex flex-wrap gap-3">
                    {MOCK_USER.portfolio.skills.map(skill => (
                      <span key={skill} className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl text-sm font-bold border border-emerald-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Core Competencies</h3>
                  <div className="flex flex-wrap gap-3">
                    {MOCK_USER.portfolio.competencies.map(comp => (
                      <span key={comp} className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-2xl text-sm font-bold border border-indigo-100">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: TRAJECTORY & STATS */}
        <div className="lg:col-span-4 space-y-12">
          <section className="bg-gray-900 rounded-[40px] p-10 text-white shadow-2xl shadow-gray-300">
            <div className="flex items-center gap-3 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-8">
              <Zap size={16} />
              Trajectory View
            </div>
            <h3 className="text-2xl font-bold mb-6 leading-tight">18-Month Career Projection</h3>
            <div className="space-y-8 relative">
              <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-gray-800" />
              {[
                { label: "Current State", desc: "Systems Analysis Foundation", active: true },
                { label: "6 Months", desc: "AI Ethics & Cognitive Modeling", active: false },
                { label: "12 Months", desc: "Advanced Machine Learning", active: false },
                { label: "18 Months", desc: "Senior AI Strategist Path", active: false },
              ].map((step, i) => (
                <div key={i} className="relative pl-10">
                  <div className={cn(
                    "absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-gray-900 z-10",
                    step.active ? "bg-indigo-500 scale-125" : "bg-gray-700"
                  )} />
                  <h4 className={cn("font-bold text-sm mb-1", step.active ? "text-white" : "text-gray-500")}>{step.label}</h4>
                  <p className={cn("text-xs", step.active ? "text-gray-300" : "text-gray-600")}>{step.desc}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 bg-white text-gray-900 py-4 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-all">
              Simulate Alternative Paths
            </button>
          </section>

          <section className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Current Learning</h3>
            <div className="space-y-6">
              {MOCK_COURSES.slice(0, 2).map(course => (
                <div key={course.id} className="group cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                    <span className="text-xs font-bold text-gray-400">68%</span>
                  </div>
                  <div className="h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 w-[68%]" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-indigo-50 rounded-[40px] p-10 border border-indigo-100">
            <div className="flex items-center gap-3 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-6">
              <Target size={16} />
              Next Milestone
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">Mastery of Neural Network Architectures</h3>
            <p className="text-sm text-indigo-600/70 font-medium mb-6">Estimated completion: <span className="font-bold">14 days</span> based on current velocity.</p>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Peer" referrerPolicy="no-referrer" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                +12
              </div>
            </div>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-4">16 Peers on this trajectory</p>
          </section>
        </div>
      </div>
    </div>
  );
}
