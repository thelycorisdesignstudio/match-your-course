import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThumbsUp, ThumbsDown, MessageSquare, ExternalLink, Info, CheckCircle2, TrendingUp, Zap } from 'lucide-react';
import { Course, DimensionScores, ARCHETYPES, CognitiveArchetype, LearnerModel } from '../types';
// Courses come from API, not local mock data
import { generateMatchExplanation, generateGlobalInsights } from '../services/aiService';
import { engine } from '../services/engineService';
import MatchYourCourseLogo from './MatchYourCourseLogo';
import api from '../utils/api';

interface CourseMatchListProps {
  userScores: DimensionScores;
  archetype: CognitiveArchetype;
  learnerModel: LearnerModel;
}

interface MatchResult {
  course: Course;
  overallScore: number;
  fitScore: number;
  stretchScore: number;
  readinessScore: number;
  resonanceScore?: number;
  geoAlignment?: number;
  explanation: string;
  breakdown: any;
  feedback?: { liked: boolean; comment?: string };
}

export default function CourseMatchList({ userScores, archetype, learnerModel }: CourseMatchListProps) {
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [globalInsights, setGlobalInsights] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState<MatchResult | null>(null);
  const [feedbackComment, setFeedbackComment] = useState('');

  useEffect(() => {
    const calculateMatches = async () => {
      setLoading(true);
      
      try {
        // Use the backend engine for scoring (courses come from DB)
        const { data: matchData } = await api.post('/match', {});
        
        const apiResults = matchData.matches;
        
        // Map API results to UI format and generate explanations
        const results = await Promise.all(apiResults.map(async (apiMatch: any, idx: number) => {
          const course = apiMatch.course;
          const ms = apiMatch.matchScore;
          
          const overallScore = ms.overall;
          const fitScore = ms.components.fit;
          const stretchScore = ms.components.stretch;
          const readinessScore = ms.components.readiness;
          const resonanceScore = ms.components.neuralResonance;
          const geoAlignment = ms.components.geo;
          
          // Only generate detailed explanations for top matches to save quota
          let explanation = "This course aligns exceptionally well with your Lycoris-mapped cognitive architecture.";
          if (idx < 5) {
            explanation = await generateMatchExplanation(
              userScores, 
              course, 
              archetype, 
              fitScore, 
              stretchScore, 
              readinessScore
            );
          }

          return {
            course,
            overallScore,
            fitScore,
            stretchScore,
            readinessScore,
            resonanceScore,
            geoAlignment,
            explanation,
            breakdown: ms.dimensions,
          };
        }));

        setMatches(results.sort((a: MatchResult, b: MatchResult) => b.overallScore - a.overallScore));
        
        // Generate global insights
        const insights = await generateGlobalInsights(userScores, archetype);
        setGlobalInsights(insights);
      } catch (error) {
        console.error("Failed to calculate matches:", error);
      } finally {
        setLoading(false);
      }
    };

    calculateMatches();
  }, [userScores, archetype, learnerModel]);

  const handleFeedback = (matchId: string, liked: boolean) => {
    setMatches(prev => prev.map(m => 
      m.course.id === matchId ? { ...m, feedback: { liked } } : m
    ));
    const match = matches.find(m => m.course.id === matchId);
    if (match) {
      setSelectedMatch({ ...match, feedback: { liked } });
    }
  };

  const submitComment = (matchId: string) => {
    setMatches(prev => prev.map(m => 
      m.course.id === matchId ? { ...m, feedback: { ...m.feedback!, comment: feedbackComment } } : m
    ));
    setFeedbackComment('');
    setSelectedMatch(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dis-cream flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="relative mb-12">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 scale-150 opacity-10"
          >
            <MatchYourCourseLogo size="text-8xl" />
          </motion.div>
          <div className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl border border-dis-dark/5 text-dis-red">
            <Zap className="w-12 h-12" />
          </div>
        </div>
        
        <div className="w-full max-w-sm text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <p className="text-dis-dark font-black tracking-tight text-xl uppercase">Precision Engine Synchronizing</p>
            <p className="text-dis-dark/40 font-bold text-[10px] uppercase tracking-widest leading-loose">
              Calibrating global educational vectors vs neuro-cognitive architecture...
            </p>
            <div className="w-full h-1 bg-dis-dark/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-dis-red"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dis-cream py-20 px-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-24 text-center">
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-dis-red mb-4">LYCORIS LABS</div>
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-dis-dark mb-6 sm:mb-8 tracking-tighter uppercase leading-none">
            YOUR FUTURE, MATCHED
          </h2>
          <p className="text-dis-dark/60 text-lg sm:text-xl font-medium mb-8 sm:mb-12 max-w-2xl mx-auto">
            Based on your Learner Identity Profile, these courses offer the best alignment for growth and success.
          </p>
          
          {globalInsights && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 text-left border border-white/20 max-w-3xl mx-auto shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-dis-green shadow-sm" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-dis-dark">Precision Engine Insights</span>
              </div>
              <p className="text-dis-dark text-lg leading-relaxed font-medium font-serif">
                "{globalInsights}"
              </p>
            </motion.div>
          )}
        </div>

        <div className="grid gap-12">
          {matches.map((match, idx) => (
            <motion.div
              key={match.course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row gap-0 items-stretch hover:shadow-xl transition-all duration-500 group"
            >
              <div className="md:w-1/3 relative overflow-hidden min-h-[250px]">
                <img 
                  src={`https://picsum.photos/seed/${match.course.id}/800/800`}
                  alt={match.course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                  <div className="bg-dis-green px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-dis-dark font-black text-lg sm:text-xl shadow-lg">
                    {match.overallScore}%
                    <div className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold opacity-60 mt-[-2px]">Match</div>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-6 sm:p-10 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-dis-red uppercase tracking-[0.2em] mb-2 block">
                      {match.course.provider}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-dis-dark mb-2 uppercase tracking-tight leading-tight">
                      {match.course.title}
                    </h3>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto justify-end">
                    <button 
                      onClick={() => handleFeedback(match.course.id, true)}
                      className={`p-3 rounded-full transition-all ${match.feedback?.liked === true ? 'bg-dis-green text-dis-dark' : 'bg-dis-cream text-dis-dark/40 hover:text-dis-dark'}`}
                    >
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleFeedback(match.course.id, false)}
                      className={`p-3 rounded-full transition-all ${match.feedback?.liked === false ? 'bg-dis-coral text-dis-dark' : 'bg-dis-cream text-dis-dark/40 hover:text-dis-dark'}`}
                    >
                      <ThumbsDown className="w-5 h-5" />
                    </button>
                    <a href={match.course.url} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-dis-cream text-dis-dark/40 hover:text-dis-dark transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <p className="text-dis-dark/70 font-medium mb-8 leading-relaxed text-base sm:text-lg">
                  {match.course.description}
                </p>

                <div className="bg-dis-cream/50 rounded-2xl p-4 sm:p-6 mb-8 border border-dis-dark/5">
                  <div className="flex gap-3 sm:gap-4 items-start">
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-dis-red shrink-0 mt-1" />
                    <p className="text-sm sm:text-base text-dis-dark font-medium leading-relaxed font-serif">
                      "{match.explanation}"
                    </p>
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-6">
                  <div className="border-t-2 border-dis-dark/10 pt-4 flex sm:block justify-between items-center">
                    <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest sm:mb-1">FIT</div>
                    <span className="text-xl sm:text-2xl font-black text-dis-dark">{match.fitScore}%</span>
                  </div>
                  <div className="border-t-2 border-dis-dark/10 pt-4 flex sm:block justify-between items-center">
                    <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest sm:mb-1">STRETCH</div>
                    <span className="text-xl sm:text-2xl font-black text-dis-dark">{match.stretchScore}%</span>
                  </div>
                  <div className="border-t-2 border-dis-dark/10 pt-4 flex sm:block justify-between items-center">
                    <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest sm:mb-1">READINESS</div>
                    <span className="text-xl sm:text-2xl font-black text-dis-dark">{match.readinessScore}%</span>
                  </div>
                  {match.resonanceScore && (
                    <div className="border-t-2 border-dis-dark/10 pt-4 flex sm:block justify-between items-center">
                      <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest sm:mb-1">RESONANCE</div>
                      <span className="text-xl sm:text-2xl font-black text-dis-dark">{match.resonanceScore}%</span>
                    </div>
                  )}
                  {match.geoAlignment && (
                    <div className="border-t-2 border-dis-dark/10 pt-4 flex sm:block justify-between items-center">
                      <div className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest sm:mb-1">GEO</div>
                      <span className="text-xl sm:text-2xl font-black text-dis-dark">{match.geoAlignment}%</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <button 
            onClick={() => window.location.reload()} 
            className="border-2 border-dis-dark px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-dis-dark hover:text-white transition-all"
          >
            RETAKE ASSESSMENT
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedMatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-dis-dark/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }} 
              className="bg-white rounded-3xl p-10 max-w-md w-full shadow-2xl border border-dis-dark/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-3 h-3 rounded-full ${selectedMatch.feedback?.liked ? 'bg-dis-green' : 'bg-dis-coral'}`} />
                <h3 className="text-xl font-black uppercase tracking-tight text-dis-dark">Refine Your Match</h3>
              </div>
              
              <p className="text-dis-dark/60 text-sm font-medium mb-8">
                Your feedback helps Lycoris Labs' Precision Engine calibrate your academic trajectory with higher precision.
              </p>

              <textarea 
                className="w-full h-40 p-6 bg-dis-cream rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-dis-red/20 mb-8 resize-none border border-dis-dark/5"
                placeholder="What specifically resonates (or doesn't) with this match?"
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
              />

              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedMatch(null)} 
                  className="flex-1 py-4 bg-dis-cream text-dis-dark rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-dis-dark/5 transition-colors"
                >
                  Skip
                </button>
                <button 
                  onClick={() => submitComment(selectedMatch.course.id)} 
                  className="flex-1 py-4 bg-dis-dark text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-dis-red transition-all shadow-lg shadow-dis-red/20"
                >
                  Submit Feedback
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
