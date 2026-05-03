import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Target, Sparkles, Zap } from 'lucide-react';

export default function GenericPage({ title, subtitle, content }: { title: string, subtitle?: string, content: string }) {
  const navigate = useNavigate();
  
  return (
    <div className="max-w-[980px] mx-auto px-[22px] py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-[56px] font-bold tracking-tight text-[#1d1d1f] mb-4 leading-[1.1]">{title}</h1>
        {subtitle && <p className="text-[24px] text-[#6e6e73] font-light max-w-[700px] leading-[1.4]">{subtitle}</p>}
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="text-[19px] leading-[1.6] text-[#1d1d1f] space-y-6">
          {content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          
          <div className="pt-8">
            <button 
              onClick={() => navigate('/')}
              className="group flex items-center gap-3 text-dis-red font-bold text-lg hover:gap-5 transition-all"
            >
              Get Started with Assessment <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-[#f5f5f7] rounded-3xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
              <Target className="text-dis-red" size={40} />
            </div>
            <h3 className="text-[21px] font-bold text-[#1d1d1f] mb-2">Precision Matching</h3>
            <p className="text-[14px] text-[#6e6e73] mb-8 max-w-[280px]">Our precision engine analyzes your cognitive architecture to find the perfect academic fit.</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-dis-dark text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-dis-red transition-all shadow-lg"
            >
              Start Now
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              <Sparkles className="text-dis-coral mb-4" size={24} />
              <div className="text-sm font-bold text-dis-dark uppercase tracking-tight">AI Insights</div>
              <div className="text-xs text-dis-dark/40 mt-1">Advanced psychometrics</div>
            </div>
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              <Zap className="text-dis-green mb-4" size={24} />
              <div className="text-sm font-bold text-dis-dark uppercase tracking-tight">Real-time</div>
              <div className="text-xs text-dis-dark/40 mt-1">Instant results</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
