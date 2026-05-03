import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Clock, 
  BarChart, 
  Users, 
  Target, 
  CheckCircle2, 
  Network, 
  TrendingUp, 
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { MOCK_COURSES } from '../types';
import MatchScore from '../components/MatchScore';

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = useMemo(() => MOCK_COURSES.find(c => c.id === courseId), [courseId]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
          <Link to="/search" className="text-indigo-600 font-bold hover:underline">Back to Search</Link>
        </div>
      </div>
    );
  }

  const prerequisites = useMemo(() => 
    course.prerequisites.map(id => MOCK_COURSES.find(c => c.id === id)).filter(Boolean),
    [course.prerequisites]
  );

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* HEADER */}
      <div className="bg-gray-50 border-b border-gray-100 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/search" className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-bold text-sm mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Search
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest">
                  {course.provider}
                </span>
                <span className="px-4 py-1 bg-gray-200 text-gray-600 rounded-full text-xs font-bold uppercase tracking-widest">
                  {course.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight leading-tight">
                {course.title}
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-3xl mb-8">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                    <Clock className="text-indigo-600" size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Duration</div>
                    <div className="text-sm font-bold text-gray-900">{course.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                    <BarChart className="text-indigo-600" size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Level</div>
                    <div className="text-sm font-bold text-gray-900">{course.level}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                    <Users className="text-indigo-600" size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Peer Overlap</div>
                    <div className="text-sm font-bold text-gray-900">{course.peerOverlap}%</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4 bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 text-center">
              <div className="flex justify-center mb-6">
                <MatchScore score={course.matchScore} size="lg" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Match Score</h3>
              <p className="text-sm text-gray-500 mb-8">This course is a {course.matchScore}% match for your current cognitive profile.</p>
              <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-20">
            {/* PREREQUISITE INTELLIGENCE LAYER */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <Network className="text-indigo-600" size={24} />
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Prerequisite Intelligence</h2>
              </div>
              <div className="bg-gray-900 rounded-[40px] p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1)_0%,transparent_70%)]"></div>
                <div className="relative z-10">
                  <div className="flex flex-col items-center gap-12">
                    {prerequisites.length > 0 ? (
                      <div className="flex flex-wrap justify-center gap-8">
                        {prerequisites.map((p, i) => (
                          <motion.div 
                            key={p?.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-center w-48"
                          >
                            <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">Prerequisite</div>
                            <div className="text-sm font-bold text-white leading-tight">{p?.title}</div>
                            <div className="mt-4 flex justify-center">
                              <CheckCircle2 size={16} className="text-emerald-400" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-indigo-400 font-bold mb-2">No Prerequisites Required</div>
                        <p className="text-gray-400 text-sm">This is an entry-point course in the knowledge graph.</p>
                      </div>
                    )}
                    
                    <div className="w-px h-12 bg-gradient-to-b from-indigo-500 to-transparent"></div>
                    
                    <div className="bg-indigo-600 p-8 rounded-[32px] text-center shadow-2xl shadow-indigo-900/50 border border-indigo-400/30">
                      <div className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-2">Current Node</div>
                      <div className="text-xl font-bold text-white">{course.title}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SKILLS & COMPETENCIES */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <Target className="text-indigo-600" size={24} />
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Skills & Competencies</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.skills.map((skill, i) => (
                  <motion.div 
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-gray-900">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* CAREER OUTCOMES */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <TrendingUp className="text-indigo-600" size={24} />
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Career Outcomes</h2>
              </div>
              <div className="bg-indigo-50 rounded-[40px] p-12">
                <p className="text-indigo-900 font-medium mb-8 leading-relaxed">
                  Completing this course unlocks significant progress toward the following professional trajectories:
                </p>
                <div className="space-y-4">
                  {course.careerOutcomes.map((outcome, i) => (
                    <div key={outcome} className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-indigo-100">
                      <span className="font-bold text-gray-900">{outcome}</span>
                      <ChevronRight size={20} className="text-indigo-600" />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-12">
            {/* PROFESSOR STYLE */}
            <div className="bg-white border border-gray-100 rounded-[40px] p-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Professor Style</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Primary Style</span>
                  <span className="px-4 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest">
                    {course.professorStyle}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Professors with a <span className="font-bold text-gray-900">{course.professorStyle}</span> style tend to focus on {
                    course.professorStyle === 'Narrative' ? 'storytelling and real-world case studies' :
                    course.professorStyle === 'Systematic' ? 'structured frameworks and logical progression' :
                    course.professorStyle === 'Data-Driven' ? 'empirical evidence and quantitative analysis' :
                    'theoretical concepts and high-level abstractions'
                  }.
                </p>
              </div>
            </div>

            {/* PEER SIGNALS */}
            <div className="bg-white border border-gray-100 rounded-[40px] p-10">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Peer Signals</h3>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i + 10}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Peer" referrerPolicy="no-referrer" />
                  ))}
                </div>
                <div className="text-sm font-bold text-gray-900">+{Math.floor(Math.random() * 100)} peers</div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-8">
                {course.peerOverlap}% of your social graph is either enrolled or has completed this course.
              </p>
              <button className="w-full py-4 border-2 border-indigo-600 text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all">
                Join Study Group
              </button>
            </div>

            {/* COMPLETION STATS */}
            <div className="bg-gray-900 rounded-[40px] p-10 text-white">
              <h3 className="text-xl font-bold mb-6">Course Health</h3>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 opacity-60">
                    <span>Completion Rate</span>
                    <span>{course.completionRate}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500" style={{ width: `${course.completionRate}%` }} />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <BookOpen size={20} className="text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Active Learners</div>
                    <div className="text-sm font-bold">12.4k globally</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
