/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'motion/react';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Assessment from './components/Assessment';
import Processing from './components/Processing';
import ProfileReveal from './components/ProfileReveal';
import CourseMatchList from './components/CourseMatchList';
import MatchYourCourseLogo from './components/MatchYourCourseLogo';
import LegalPage, { PRIVACY_CONTENT, TERMS_CONTENT, LEGAL_CONTENT } from './pages/LegalPages';
import GenericPage from './pages/GenericPage';
import AdvisorTools from './pages/AdvisorTools';
import Portfolio from './pages/Portfolio';
import { DimensionScores, UserProfile, ARCHETYPES } from './types';
import { generateProfileSummary } from './services/aiService';
import { useAuth } from './context/AuthContext';
import api from './utils/api';

import CourseGraph from './components/CourseGraph';

function MainFlow() {
  const [step, setStep] = useState<'landing' | 'assessment' | 'processing' | 'profile' | 'matches'>('landing');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const { user, loading, logout, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const { login, register } = useAuth();

  useEffect(() => {
    // If user is authenticated, try to load existing profile
    if (user) {
      loadProfile();
    }
  }, [user]);

  useEffect(() => {
    const handleStartAssessment = () => {
      setStep('assessment');
      window.scrollTo(0, 0);
    };

    window.addEventListener('start-assessment', handleStartAssessment);
    return () => {
      window.removeEventListener('start-assessment', handleStartAssessment);
    };
  }, []);

  const loadProfile = async () => {
    try {
      const { data } = await api.get('/profile/me');
      if (data.profile) {
        setUserProfile(data.profile);
        setStep('profile');
      }
    } catch {
      // No profile yet, that's fine
    }
  };

  const startAssessment = () => setStep('assessment');

  const handleAssessmentComplete = async (
    scores: DimensionScores, 
    archetypeHint?: string, 
    interestGraph?: { nodes: any[], links: any[] },
    demographics?: { age: number; occupation: string }
  ) => {
    setStep('processing');
    
    // Advanced Archetype Selection Logic
    let archetype = ARCHETYPES.find(a => a.name === archetypeHint);
    
    if (!archetype) {
      if (scores.cognitiveDepth > 80 && scores.challengeAppetite > 80) archetype = ARCHETYPES.find(a => a.name === "The Sage");
      else if (scores.socialLearningAffinity > 80 && scores.motivationalClarity > 70) archetype = ARCHETYPES.find(a => a.name === "The Catalyst");
      else if (scores.interestCoherence < 40 && scores.challengeAppetite > 70) archetype = ARCHETYPES.find(a => a.name === "The Explorer");
      else if (scores.cognitiveDepth > 70 && scores.interestCoherence > 80) archetype = ARCHETYPES.find(a => a.name === "The Architect");
      else if (scores.socialLearningAffinity > 70) archetype = ARCHETYPES.find(a => a.name === "The Connector");
      else if (scores.challengeAppetite > 80) archetype = ARCHETYPES.find(a => a.name === "The Pioneer");
      else if (scores.motivationalClarity > 80) archetype = ARCHETYPES.find(a => a.name === "The Strategist");
      else archetype = ARCHETYPES[0];
    }
    
    if (!archetype) archetype = ARCHETYPES[0];

    // Generate AI summary
    const summary = await generateProfileSummary(scores, archetype);
    
    const profile: UserProfile = {
      id: user?._id || Math.random().toString(36).substr(2, 9),
      name: user?.name || "New Learner",
      age: demographics?.age,
      occupation: demographics?.occupation,
      archetype,
      scores,
      summary,
      growthEdges: [
        `Developing a more nuanced understanding of ${scores.socialLearningAffinity < 50 ? 'collaborative dynamics' : 'solitary deep-work'}.`,
        `Balancing ${scores.cognitiveDepth > 70 ? 'theoretical precision' : 'practical execution'} with ${scores.cognitiveDepth > 70 ? 'real-world application' : 'abstract modeling'}.`,
        `Exploring ${scores.interestCoherence > 70 ? 'diverse, unrelated domains' : 'deeper specializations'} to expand cognitive flexibility.`
      ],
      interestNodes: interestGraph?.nodes || [],
      interestLinks: interestGraph?.links || [],
      learnerModel: {
        demographics,
        cognitiveStyle: { 
          systems: scores.cognitiveDepth, 
          narrative: 100 - scores.cognitiveDepth, 
          data: (scores.cognitiveDepth + scores.interestCoherence) / 2, 
          abstraction: scores.cognitiveDepth 
        },
        motivationTopology: { 
          mastery: scores.motivationalClarity, 
          socialValidation: scores.socialLearningAffinity, 
          careerOutcome: (scores.motivationalClarity + scores.interestCoherence) / 2, 
          curiosity: scores.challengeAppetite 
        },
        challengeCalibration: { 
          comfort: Math.max(0, 100 - scores.challengeAppetite), 
          productiveStruggle: scores.challengeAppetite, 
          overwhelmed: Math.max(0, scores.challengeAppetite - 80) 
        }
      },
      portfolio: {
        skills: [],
        competencies: []
      }
    };

    setUserProfile(profile);
    
    // If logged in, save automatically
    if (user) {
      try {
        await api.put('/profile/me', { profile });
      } catch (err) {
        console.error("Failed to save profile:", err);
      }
    }
  };

  const handleSaveProfile = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    if (userProfile) {
      try {
        await api.put('/profile/me', { profile: userProfile });
      } catch (err) {
        console.error("Failed to save profile:", err);
      }
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        await login(authForm.email, authForm.password);
      } else {
        await register(authForm.name, authForm.email, authForm.password);
      }
      setShowAuthModal(false);
      // Save profile after auth
      if (userProfile) {
        try {
          await api.put('/profile/me', { profile: userProfile });
        } catch (err) {
          console.error("Failed to save profile:", err);
        }
      }
    } catch (err: any) {
      setAuthError(err.response?.data?.message || 'Authentication failed');
    }
  };

  const handleProcessingComplete = () => {
    setStep('profile');
  };

  const showMatches = () => setStep('matches');

  if (loading) {
    return (
      <div className="min-h-screen bg-dis-cream flex flex-col items-center justify-center">
        <div className="relative mb-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 scale-150 opacity-10"
          >
            <MatchYourCourseLogo size={120} />
          </motion.div>
          <MatchYourCourseLogo size={64} className="relative z-10" />
        </div>
        <div className="animate-pulse text-dis-dark font-black text-xs uppercase tracking-[0.3em]">Precision Engine Initializing...</div>
      </div>
    );
  }

  return (
    <>
      {step === 'landing' && <LandingPage onStart={startAssessment} />}
      {step === 'assessment' && <Assessment onComplete={handleAssessmentComplete} />}
      {step === 'processing' && <Processing onComplete={handleProcessingComplete} />}
      {step === 'profile' && userProfile && (
        <ProfileReveal 
          profile={userProfile} 
          onContinue={showMatches} 
          onSave={handleSaveProfile}
          isLoggedIn={isAuthenticated}
        />
      )}
      {step === 'matches' && userProfile && (
        <div className="min-h-screen bg-dis-cream py-20 px-6">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-dis-red mb-2">CURATED FOR YOU</div>
                <h1 className="text-5xl font-black text-dis-dark uppercase tracking-tighter">Your Precision Matches</h1>
              </div>
              {isAuthenticated ? (
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-dis-red flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-dis-dark uppercase tracking-tight">{user?.name}</span>
                    <button onClick={logout} className="text-[10px] font-bold text-dis-coral uppercase tracking-widest hover:underline text-left">Sign Out</button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setShowAuthModal(true)} 
                  className="px-8 py-4 bg-dis-dark text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-dis-red transition-all shadow-lg"
                >
                  Sign In to Save
                </button>
              )}
            </div>
            
            <CourseMatchList userScores={userProfile.scores} archetype={userProfile.archetype} learnerModel={userProfile.learnerModel} />
            
            <div className="pt-24 border-t-2 border-dis-dark/5">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-dis-dark uppercase tracking-tight mb-4">The Knowledge Map</h2>
                <p className="text-dis-dark/40 font-bold uppercase text-[10px] tracking-[0.2em]">Visualizing your intellectual trajectory</p>
              </div>
              <CourseGraph />
            </div>

            <div className="text-center pt-24">
              <button 
                onClick={() => setStep('landing')}
                className="text-dis-dark/40 font-bold uppercase text-xs tracking-[0.3em] hover:text-dis-red transition-colors"
              >
                ← Back to Start
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-dis-dark/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-10 max-w-md w-full shadow-2xl border border-dis-dark/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-dis-red" />
              <h3 className="text-xl font-black uppercase tracking-tight text-dis-dark">
                {authMode === 'login' ? 'Sign In' : 'Create Account'}
              </h3>
            </div>
            
            {authError && (
              <div className="mb-4 p-3 bg-dis-coral/20 rounded-lg text-sm text-dis-dark font-medium">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <input
                  type="text"
                  placeholder="Your Name"
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  className="w-full p-4 bg-dis-cream rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-dis-red/20 border border-dis-dark/5"
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                className="w-full p-4 bg-dis-cream rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-dis-red/20 border border-dis-dark/5"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                className="w-full p-4 bg-dis-cream rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-dis-red/20 border border-dis-dark/5"
                required
              />
              
              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAuthModal(false)} 
                  className="flex-1 py-4 bg-dis-cream text-dis-dark rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-dis-dark/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-dis-dark text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-dis-red transition-all shadow-lg shadow-dis-red/20"
                >
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-widest hover:text-dis-red transition-colors"
              >
                {authMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<MainFlow />} />
          
          {/* Legal Routes */}
          <Route path="/privacy" element={<LegalPage title="Privacy Policy" content={PRIVACY_CONTENT} />} />
          <Route path="/terms" element={<LegalPage title="Terms of Use" content={TERMS_CONTENT} />} />
          <Route path="/legal" element={<LegalPage title="Legal" content={LEGAL_CONTENT} />} />
          
          {/* Generic Routes - Detailed Content */}
          <Route path="/overview" element={
            <GenericPage 
              title="Overview" 
              subtitle="The definitive academic intelligence platform."
              content="Match Your Course is an AI-powered learner identity platform. We believe that the future of education is not found in a catalog, but in a mirror. By understanding your psychological architecture — how you think, what motivates you, and how you learn socially — we can match you to courses with a precision score that reflects your true potential. Our platform is built on the intersection of psychometrics and advanced precision matching, providing a personalized roadmap for every learner on the planet."
            />
          } />
          <Route path="/features" element={
            <GenericPage 
              title="Features" 
              subtitle="Advanced tools for self-discovery."
              content="Our feature set is designed to reveal, not just recommend. The Adaptive Assessment uses conversational AI to build your Cognitive Archetype. The Dimension Score visualization provides a 360-degree view of your learning style. The Interest Graph maps your intellectual curiosities in real-time. Finally, our Precision Match engine calculates Fit, Stretch, and Readiness scores for thousands of courses across the global learning ecosystem."
            />
          } />
          <Route path="/universities" element={
            <GenericPage 
              title="For Universities" 
              subtitle="Empower your students with learner identity."
              content="Match Your Course for Universities provides institutional tools to help advisors and educators understand their students at a deeper level. By integrating our learner identity profiles into your existing LMS, you can improve student retention, optimize course enrollment, and provide truly personalized academic support. Our platform helps bridge the gap between institutional goals and student success."
            />
          } />
          <Route path="/enterprise" element={
            <GenericPage 
              title="For Enterprise" 
              subtitle="Upskill your workforce with psychological precision."
              content="Skills are the new currency. Match Your Course for Enterprise helps organizations identify the latent potential in their workforce. We map employee cognitive profiles to the best external courses and certification paths, ensuring that your team is always at the cutting edge of their fields. Our precision matching reduces training waste and maximizes human capital."
            />
          } />
          <Route path="/pricing" element={
            <GenericPage 
              title="Pricing" 
              subtitle="Transparent plans for every stage of growth."
              content="Match Your Course is free for individual learners to discover their identity and explore matches. For institutions and enterprises, we offer scalable licensing models based on the number of active learners and the depth of integration required. We believe that self-knowledge should be accessible to all, while providing powerful tools for organizations to manage talent at scale."
            />
          } />
          <Route path="/about" element={
            <GenericPage 
              title="About Match Your Course" 
              subtitle="A Lycoris Labs Project."
              content="Founded in 2024, Match Your Course was born out of a simple idea: that education should be as unique as the person receiving it. Our team of psychologists, data scientists, and educators is dedicated to building the future of academic intelligence. Lycoris Labs is a leader in human-centric cognitive architecture development."
            />
          } />
          <Route path="/whats-new" element={
            <GenericPage 
              title="What's New" 
              subtitle="The latest updates from our research labs."
              content="We've introduced our most advanced precision matching engine yet. We've also expanded our Interest Graph to include over 100,000 unique knowledge domains. Our latest update includes enhanced 'Growth Edge' analysis, providing even more actionable insights for your learning journey."
            />
          } />
          <Route path="/integrations" element={
            <GenericPage 
              title="Integrations" 
              subtitle="A unified learning ecosystem."
              content="Match Your Course integrates seamlessly with major Learning Management Systems and content providers. Whether you're taking a course on Coursera, edX, or your university's internal platform, our profile follows you, ensuring a consistent and personalized experience across the entire web."
            />
          } />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/profile" element={
            <GenericPage 
              title="My Profile" 
              subtitle="Your learner identity at a glance."
              content="Your profile is a living document of your intellectual growth. It combines your psychometric data, course history, and peer feedback to create a comprehensive picture of who you are as a learner. Use this space to reflect on your journey and plan your next steps."
            />
          } />
          <Route path="/search" element={
            <GenericPage 
              title="Course Search" 
              subtitle="Find your next intellectual challenge."
              content="Our search engine is powered by the Precision Matching Engine, which looks beyond keywords to find courses that align with your cognitive style and motivational drivers. Filter by field, level, or institution to find the perfect match."
            />
          } />
          <Route path="/benefits" element={
            <GenericPage 
              title="Benefits" 
              subtitle="Why Match Your Course is the future of learning."
              content="By aligning your academic path with your psychological profile, you reduce the risk of burnout, increase engagement, and unlock a deeper sense of purpose in your studies. Our platform provides the clarity you need to make confident decisions about your future, ensuring that every hour you spend learning is an investment in your true self."
            />
          } />
          <Route path="/peer-groups" element={
            <GenericPage 
              title="Peer Groups" 
              subtitle="Learn together, grow together."
              content="Social learning is at the heart of the Match Your Course experience. Our platform identifies peers who share your learning style and academic goals, making it easy to form study groups and collaborative cohorts that actually work."
            />
          } />
          <Route path="/career-map" element={
            <GenericPage 
              title="Career Map" 
              subtitle="Navigate your professional future."
              content="Our Career Arc Modeling tool uses advanced AI to map your current academic choices to future professional outcomes. See how specific courses unlock new opportunities and understand the skill requirements for your dream job in the modern economy."
            />
          } />
          <Route path="/api-access" element={
            <GenericPage 
              title="API Access" 
              subtitle="Build on the Match Your Course platform."
              content="Lycoris Labs offers robust API access for developers and institutions who want to leverage our academic intelligence engine. Build custom integrations and applications powered by our psychometric data and matching logic."
            />
          } />
          <Route path="/advisor-tools" element={<AdvisorTools />} />
          <Route path="/research" element={
            <GenericPage 
              title="Research" 
              subtitle="Advancing cognitive architecture."
              content="At Lycoris Labs, we are pioneering Neural Resonance and GEO (Global Educational Optimization) matching. Our team of cognitive scientists and AI researchers publishes regularly on neuro-precision matching and human-AI collaborative learning architectures."
            />
          } />
          <Route path="/careers" element={
            <GenericPage 
              title="Careers" 
              subtitle="Build the future of education with us."
              content="We're looking for passionate individuals to join our team in London and around the world. Help us build the tools that empower people to reach their full potential."
            />
          } />
          <Route path="/press" element={
            <GenericPage 
              title="Press" 
              subtitle="Match Your Course in the news."
              content="Stay up-to-date with the latest news and announcements from Lycoris Labs. Our press room features our latest press releases, media coverage, and brand assets."
            />
          } />
          <Route path="/platforms" element={
            <GenericPage 
              title="Learning Platforms" 
              subtitle="A world of knowledge at your fingertips."
              content="Match Your Course integrates with thousands of learning platforms, from global giants to niche providers. Explore our directory of integrated platforms and see how we're building a unified ecosystem for the global learner."
            />
          } />
          <Route path="/platforms/coursera" element={
            <GenericPage 
              title="Coursera" 
              subtitle="World-class learning from top universities."
              content="Coursera partners with more than 275 leading universities and companies to bring flexible, affordable, job-relevant online learning to individuals and organizations worldwide. Match Your Course helps you navigate their vast catalog with psychological precision."
            />
          } />
          <Route path="/platforms/edx" element={
            <GenericPage 
              title="edX" 
              subtitle="Accelerate your future with online courses."
              content="edX is the trusted platform for education and learning. Founded by Harvard and MIT, edX is home to more than 20 million learners, the majority of top-ranked universities in the world, and industry-leading companies. We match you to the edX courses that fit your learning style."
            />
          } />
          <Route path="/platforms/mit-ocw" element={
            <GenericPage 
              title="MIT OpenCourseWare" 
              subtitle="Free lecture notes, exams, and videos from MIT."
              content="MIT OpenCourseWare (OCW) is a free and open publication of material from thousands of MIT courses, covering the entire MIT curriculum. Match Your Course helps you find the OCW materials that best support your self-directed learning journey."
            />
          } />
          <Route path="/platforms/linkedin" element={
            <GenericPage 
              title="LinkedIn Learning" 
              subtitle="Develop the skills you need to succeed."
              content="LinkedIn Learning is an online learning platform that helps anyone learn business, software, technology, and creative skills to achieve personal and professional goals. We map your LinkedIn Learning path to your career goals with precision."
            />
          } />
          <Route path="/contact" element={
            <GenericPage 
              title="Contact Us" 
              subtitle="We're here to help you find your path."
              content="Email us at support@matchyourcourse.com or call us at +44 (0) 20 7377 8000. Our team is available 24/7 to assist you with any questions or feedback."
            />
          } />
          
          {/* Fallback for other routes - Redirect to home */}
          <Route path="*" element={<MainFlow />} />
        </Routes>
      </Layout>
    </Router>
  );
}
