import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSESSMENT_QUESTIONS, Question } from '../constants';
import { DimensionScores } from '../types';
import { ChevronRight, ChevronLeft, Sparkles, BrainCircuit, CheckCircle2 } from 'lucide-react';
import MatchYourCourseLogo from './MatchYourCourseLogo';
import { generateDeepDiveQuestions } from '../services/aiService';

interface AssessmentProps {
  onComplete: (scores: DimensionScores, archetypeHint?: string, interestData?: any, demographics?: { age: number; occupation: string }) => void;
}

export default function Assessment({ onComplete }: AssessmentProps) {
  const [phase, setPhase] = useState<'demographics' | 'standard' | 'generating' | 'deep-dive'>('demographics');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [demographics, setDemographics] = useState({ age: 25, occupation: '' });
  const [archetypeHints, setArchetypeHints] = useState<string[]>([]);
  const [deepDiveQuestions, setDeepDiveQuestions] = useState<any[]>([]);
  const [deepDiveIndex, setDeepDiveIndex] = useState(0);
  const [generatingStep, setGeneratingStep] = useState(0);
  const GENERATING_STEPS = [
    "Mapping cognitive vectors...",
    "Synchronizing motivational clarity...",
    "Identifying social learning intersections...",
    "Calibrating interest coherence...",
    "Synthesizing neural resonance patterns..."
  ];

  const currentQuestion = phase === 'standard' 
    ? ASSESSMENT_QUESTIONS[currentIndex] 
    : deepDiveQuestions[deepDiveIndex];

  const totalQuestions = (phase === 'demographics' ? 2 : ASSESSMENT_QUESTIONS.length + deepDiveQuestions.length);
  const currentProgress = phase === 'demographics'
    ? (demographics.occupation ? 2 : 1)
    : phase === 'standard' 
    ? currentIndex + 1 
    : ASSESSMENT_QUESTIONS.length + deepDiveIndex + 1;
  const progress = (currentProgress / (totalQuestions || 1)) * 100;

  const currentStage = phase === 'demographics' ? 1 
                    : phase === 'standard' ? 2 
                    : 3;

  useEffect(() => {
    if (phase === 'generating') {
      const interval = setInterval(() => {
        setGeneratingStep(s => {
          if (s < GENERATING_STEPS.length - 1) return s + 1;
          return s;
        });
      }, 800);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleNext = async () => {
    if (phase === 'demographics') {
      if (!demographics.occupation) {
        // Just a placeholder to trigger re-render or state check if needed
        // but usually we'll have a "Continue" button for demographics
      } else {
        setPhase('standard');
      }
      return;
    }
    if (phase === 'standard') {
      if (currentIndex < ASSESSMENT_QUESTIONS.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setPhase('generating');
        try {
          const questions = await generateDeepDiveQuestions(answers);
          setDeepDiveQuestions(questions);
          setPhase('deep-dive');
        } catch (error) {
          console.error("Failed to generate deep dive questions:", error);
          calculateAndComplete();
        }
      }
    } else {
      if (deepDiveIndex < deepDiveQuestions.length - 1) {
        setDeepDiveIndex(deepDiveIndex + 1);
      } else {
        calculateAndComplete();
      }
    }
  };

  const handleBack = () => {
    if (phase === 'standard' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (phase === 'deep-dive') {
      if (deepDiveIndex > 0) {
        setDeepDiveIndex(deepDiveIndex - 1);
      } else {
        setPhase('standard');
        setCurrentIndex(ASSESSMENT_QUESTIONS.length - 1);
      }
    }
  };

  const calculateAndComplete = () => {
    const finalScores: DimensionScores = {
      cognitiveDepth: 50,
      motivationalClarity: 50,
      socialLearningAffinity: 50,
      challengeAppetite: 50,
      interestCoherence: 50
    };

    const interestNodes: { id: string; label: string; x: number; y: number }[] = [];
    const interestLinks: { source: string; target: string }[] = [];

    // Process standard answers
    Object.entries(answers).forEach(([qId, value]) => {
      const question = ASSESSMENT_QUESTIONS.find(q => q.id === qId);
      if (!question) return;

      if (question.type === 'choice') {
        const option = question.options?.find(o => o.label === value);
        if (option?.value) {
          Object.entries(option.value).forEach(([key, val]) => {
            if (key in finalScores) {
              finalScores[key as keyof DimensionScores] += val as number;
            }
          });
        }
      } else if (question.type === 'slider') {
        const sliderValue = typeof value === 'number' ? value : parseInt(value as string) || 50;
        const normalized = (sliderValue - 50) / 5;
        if (question.module === 1) finalScores.cognitiveDepth += normalized;
        if (question.module === 2) finalScores.motivationalClarity += normalized;
        if (question.module === 3) finalScores.socialLearningAffinity += normalized;
        if (question.module === 4) finalScores.interestCoherence += normalized;
      } else if (question.type === 'card-sort') {
        const selections = value as Record<string, string>;
        Object.entries(selections).forEach(([label, bucket]) => {
          const option = question.options?.find(o => o.label === label);
          if (!option) return;

          const multiplier = bucket === 'Obsessed' ? 1.0 : bucket === 'Curious' ? 0.5 : 0;
          
          if (option.value) {
            Object.entries(option.value).forEach(([key, val]) => {
              if (key in finalScores) {
                finalScores[key as keyof DimensionScores] += (val as number) * multiplier;
              }
            });
          }

          if (bucket === 'Obsessed' || bucket === 'Curious') {
            interestNodes.push({
              id: label.toLowerCase().replace(/\s+/g, '-'),
              label,
              x: Math.random() * 400,
              y: Math.random() * 400
            });
          }
        });

        // Create some heuristic links between interest nodes
        for (let i = 0; i < interestNodes.length; i++) {
          for (let j = i + 1; j < interestNodes.length; j++) {
            if (Math.random() > 0.7) {
              interestLinks.push({
                source: interestNodes[i].id,
                target: interestNodes[j].id
              });
            }
          }
        }
      }
    });

    // Process deep dive answers
    deepDiveQuestions.forEach((q, idx) => {
      const answer = answers[q.id];
      if (!answer) return;
      const option = q.options.find((o: any) => o.label === answer);
      if (option?.value) {
        Object.entries(option.value).forEach(([key, val]) => {
          if (key in finalScores) {
            finalScores[key as keyof DimensionScores] += val as number;
          }
        });
      }
    });

    // Clamp scores 0-100
    Object.keys(finalScores).forEach(key => {
      finalScores[key as keyof DimensionScores] = Math.max(0, Math.min(100, finalScores[key as keyof DimensionScores]));
    });

    const hintCounts: Record<string, number> = {};
    archetypeHints.forEach(h => hintCounts[h] = (hintCounts[h] || 0) + 1);
    const topHint = Object.entries(hintCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

    // Pass the generated interest graph data back
    onComplete(finalScores, topHint, { nodes: interestNodes, links: interestLinks }, demographics);
  };

  const selectOption = (option: any) => {
    setAnswers({ ...answers, [currentQuestion.id]: option.label });
    if (option.archetypeHint) {
      setArchetypeHints([...archetypeHints, option.archetypeHint]);
    }
    setTimeout(handleNext, 300);
  };

  if (phase === 'generating') {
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
          <div className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl border border-dis-dark/5">
            <BrainCircuit className="w-12 h-12 text-dis-red" />
          </div>
        </div>
        
        <div className="w-full max-w-sm">
          <div className="space-y-4 mb-8">
            {GENERATING_STEPS.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ 
                  opacity: idx <= generatingStep ? 1 : 0.2,
                  x: idx <= generatingStep ? 0 : -10
                }}
                className="flex items-center gap-3"
              >
                <div className={`w-1.5 h-1.5 rounded-full ${idx < generatingStep ? 'bg-dis-green' : idx === generatingStep ? 'bg-dis-red animate-pulse' : 'bg-dis-dark/10'}`} />
                <span className={`text-[10px] font-bold uppercase tracking-widest ${idx === generatingStep ? 'text-dis-dark' : 'text-dis-dark/40'}`}>
                  {step}
                </span>
                {idx < generatingStep && <CheckCircle2 className="w-3 h-3 text-dis-green" />}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-4"
          >
            <div className="w-full h-1 bg-dis-dark/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-dis-red"
                initial={{ width: 0 }}
                animate={{ width: `${((generatingStep + 1) / GENERATING_STEPS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dis-cream flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Liquid Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-dis-coral/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0], 
            y: [0, 100, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -right-24 w-80 h-80 bg-dis-green/20 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            x: [0, 50, 0], 
            y: [0, 150, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-24 left-1/2 w-72 h-72 bg-dis-red/10 rounded-full blur-3xl"
        />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Stage-based Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[
              { id: 1, label: 'Identity' },
              { id: 2, label: 'Architecture' },
              { id: 3, label: 'Deep Dive' }
            ].map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-2">
                <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  currentStage >= s.id ? 'bg-dis-red scale-125 shadow-[0_0_10px_rgba(235,87,87,0.5)]' : 'bg-dis-dark/10'
                }`} />
                <span className={`text-[8px] font-black uppercase tracking-widest ${
                  currentStage >= s.id ? 'text-dis-dark' : 'text-dis-dark/20'
                }`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          
          <div className="flex justify-between text-[10px] text-dis-dark/40 mb-3 font-bold uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2">
              {phase === 'standard' ? `Question ${currentIndex + 1} / ${ASSESSMENT_QUESTIONS.length}` : phase === 'deep-dive' ? `Question ${deepDiveIndex + 1} / ${deepDiveQuestions.length}` : 'Personal Context'}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-1 w-full bg-dis-dark/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-dis-red"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'demographics' ? (
            <motion.div
              key="demographics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl"
            >
              <h2 className="text-2xl sm:text-3xl font-black text-dis-dark mb-8 sm:mb-10 leading-tight uppercase tracking-tight">
                Before we begin, tell us a bit about yourself.
              </h2>
              
              <div className="space-y-10">
                <div>
                  <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6">
                    How old are you? ({demographics.age})
                  </label>
                  <input
                    type="range"
                    min="13"
                    max="85"
                    value={demographics.age}
                    onChange={(e) => setDemographics({ ...demographics, age: parseInt(e.target.value) })}
                    className="w-full h-1 bg-dis-dark/10 rounded-lg appearance-none cursor-pointer accent-dis-red"
                  />
                  <div className="flex justify-between mt-3 text-[10px] text-dis-dark/40 font-bold uppercase tracking-widest">
                    <span>13</span>
                    <span>85+</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6">
                    What is your current role or focus?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Student (High School)",
                      "Student (University)",
                      "Professional (Early Career)",
                      "Professional (Mid-Senior)",
                      "Career Changer",
                      "Lifelong Learner",
                      "Entrepreneur",
                      "Academic/Researcher"
                    ].map((role) => (
                      <button
                        key={role}
                        onClick={() => setDemographics({ ...demographics, occupation: role })}
                        className={`p-5 rounded-full border text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                          demographics.occupation === role 
                            ? 'bg-dis-dark border-dis-dark text-white shadow-xl scale-[1.02]' 
                            : 'bg-white/30 backdrop-blur-md border-white/40 text-dis-dark hover:border-dis-dark hover:bg-white/50'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setPhase('standard')}
                  disabled={!demographics.occupation}
                  className="mt-12 w-full py-5 bg-dis-dark text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-dis-red disabled:bg-dis-dark/10 disabled:text-dis-dark/20 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  Start Precision Assessment <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={currentQuestion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl"
          >
            <h2 className="text-2xl sm:text-3xl font-black text-dis-dark mb-8 sm:mb-10 leading-tight uppercase tracking-tight font-serif normal-case">
              {currentQuestion.text}
            </h2>

            {(currentQuestion.type === 'choice' || phase === 'deep-dive') && (
              <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {currentQuestion.options?.map((option: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => selectOption(option)}
                    className="w-full text-left p-4 sm:p-6 rounded-full border border-white/40 bg-white/20 backdrop-blur-md hover:border-dis-dark hover:bg-white/50 transition-all duration-300 group flex justify-between items-center shadow-sm hover:shadow-md"
                  >
                    <span className="text-dis-dark font-bold uppercase text-[10px] sm:text-xs tracking-widest leading-tight pr-4">{option.label}</span>
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-dis-dark/20 group-hover:text-dis-dark transition-colors shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {phase === 'standard' && currentQuestion.type === 'slider' && (
              <div className="py-10">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={answers[currentQuestion.id] || 50}
                  onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: parseInt(e.target.value) })}
                  className="w-full h-1 bg-dis-dark/10 rounded-lg appearance-none cursor-pointer accent-dis-red"
                />
                <div className="flex justify-between mt-6 text-[10px] text-dis-dark/40 font-bold uppercase tracking-widest">
                  <span>{currentQuestion.minLabel}</span>
                  <span>{currentQuestion.maxLabel}</span>
                </div>
                <button
                  onClick={handleNext}
                  className="mt-12 w-full py-5 bg-dis-dark text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-dis-red transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {phase === 'standard' && currentQuestion.type === 'card-sort' && (
              <div className="space-y-10">
                <div className="flex justify-center gap-4 mb-8">
                  {['Not for Me', 'Curious', 'Obsessed'].map((bucket) => (
                    <div 
                      key={bucket}
                      className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${
                        bucket === 'Obsessed' ? 'bg-dis-coral text-dis-dark border-dis-coral' :
                        bucket === 'Curious' ? 'bg-dis-green text-dis-dark border-dis-green' :
                        'bg-dis-cream text-dis-dark/40 border-dis-cream'
                      }`}
                    >
                      {bucket}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <AnimatePresence>
                    {currentQuestion.options?.map((option: any, idx: number) => {
                      const selection = (answers[currentQuestion.id] || {})[option.label];
                      return (
                        <motion.button
                          key={idx}
                          layout
                          onClick={() => {
                            const currentSelections = answers[currentQuestion.id] || {};
                            const nextBucket = selection === 'Obsessed' ? 'Not for Me' : 
                                              selection === 'Curious' ? 'Obsessed' : 'Curious';
                            setAnswers({
                              ...answers,
                              [currentQuestion.id]: { ...currentSelections, [option.label]: nextBucket }
                            });
                          }}
                          className={`p-6 rounded-3xl border transition-all duration-500 text-center flex flex-col items-center justify-center gap-3 min-h-[120px] backdrop-blur-md ${
                            selection === 'Obsessed' ? 'bg-dis-coral/80 border-dis-coral shadow-xl scale-[1.05]' :
                            selection === 'Curious' ? 'bg-dis-green/80 border-dis-green shadow-xl scale-[1.05]' :
                            'bg-white/20 border-white/40 hover:border-dis-dark hover:bg-white/40'
                          }`}
                        >
                          <span className={`text-xs font-black uppercase tracking-tight ${
                            selection ? 'text-dis-dark' : 'text-dis-dark/60'
                          }`}>
                            {option.label}
                          </span>
                          {selection && (
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40">
                              {selection}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <button
                  onClick={handleNext}
                  disabled={!answers[currentQuestion.id] || Object.keys(answers[currentQuestion.id]).length < 5}
                  className="mt-12 w-full py-5 bg-dis-dark text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-dis-red disabled:bg-dis-dark/10 disabled:text-dis-dark/20 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  {(!answers[currentQuestion.id] || Object.keys(answers[currentQuestion.id]).length < 5) 
                    ? "Select at least 5 interests" 
                    : "Finalize Interests"} <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0 && phase === 'standard'}
            className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors ${(currentIndex === 0 && phase === 'standard') ? 'text-dis-dark/10' : 'text-dis-dark/40 hover:text-dis-dark'}`}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <span className="text-[10px] text-dis-dark/40 font-bold uppercase tracking-widest">
            Question {currentProgress} of {totalQuestions || ASSESSMENT_QUESTIONS.length}
          </span>
        </div>
      </div>
    </div>
  );
}
