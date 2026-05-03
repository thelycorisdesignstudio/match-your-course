import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Globe, User } from 'lucide-react';
import MatchYourCourseLogo from './MatchYourCourseLogo';

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { name: "Overview", path: "/overview" },
      { name: "Features", path: "/features" },
      { name: "What's New", path: "/whats-new" },
      { name: "Integrations", path: "/integrations" },
      { name: "Pricing", path: "/pricing" }
    ]
  },
  {
    title: "For Learners",
    links: [
      { name: "My Profile", path: "/profile" },
      { name: "Course Search", path: "/search" },
      { name: "My Portfolio", path: "/portfolio" },
      { name: "Peer Groups", path: "/peer-groups" },
      { name: "Career Map", path: "/career-map" }
    ]
  },
  {
    title: "For Institutions",
    links: [
      { name: "Universities", path: "/universities" },
      { name: "Enterprise", path: "/enterprise" },
      { name: "API Access", path: "/api-access" },
      { name: "Advisor Tools", path: "/advisor-tools" }
    ]
  },
  {
    title: "Platforms",
    links: [
      { name: "Coursera", path: "/platforms/coursera" },
      { name: "edX", path: "/platforms/edx" },
      { name: "MIT OCW", path: "/platforms/mit-ocw" },
      { name: "LinkedIn Learning", path: "/platforms/linkedin" },
      { name: "All Platforms", path: "/platforms" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About", path: "/about" },
      { name: "Research", path: "/research" },
      { name: "Careers", path: "/careers" },
      { name: "Press", path: "/press" },
      { name: "Contact", path: "/contact" }
    ]
  }
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === '/';

  const handleJoinNow = () => {
    if (location.pathname === '/') {
      window.dispatchEvent(new CustomEvent('start-assessment'));
    } else {
      navigate('/');
      // Small delay to ensure navigation completes before triggering
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('start-assessment'));
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-dis-cream flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white/40 backdrop-blur-xl py-4 px-6 md:px-12 flex items-center justify-between border-b border-white/30 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <MatchYourCourseLogo size="1.1rem" className="shrink-0" />
          </Link>
          
          <div className="hidden lg:flex items-center gap-6 border-l border-gray-200 pl-8">
            <button className="hover:opacity-60 transition-opacity"><User size={18} /></button>
            <button className="hover:opacity-60 transition-opacity"><Globe size={18} /></button>
            <button className="flex items-center gap-2 text-[10px] md:text-[11px] font-bold tracking-widest uppercase hover:opacity-60 transition-opacity">
              <Search size={16} /> <span className="hidden sm:inline">SEARCH</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/benefits" className="hidden md:block text-[11px] font-bold tracking-widest uppercase hover:opacity-60 transition-opacity">BENEFITS</Link>
          <Link to="/overview" className="hidden md:block text-[11px] font-bold tracking-widest uppercase hover:opacity-60 transition-opacity underline decoration-2 underline-offset-4">EXPLORE</Link>
          <button 
            onClick={handleJoinNow}
            className="bg-dis-dark text-white px-8 py-3 text-[11px] font-bold tracking-widest uppercase hover:bg-dis-red transition-colors"
          >
            JOIN NOW
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-dis-sage pt-24 pb-12 px-6 md:px-24 border-t border-dis-dark/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-16 mb-24">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-bold tracking-widest uppercase text-dis-dark/40 mb-8">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-dis-dark text-sm font-medium hover:text-dis-red transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto pt-12 border-t border-dis-dark/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap gap-8">
            <Link to="/terms" className="text-[11px] font-bold tracking-widest uppercase text-dis-red hover:text-dis-dark transition-colors">Terms & Policies</Link>
            <Link to="/privacy" className="text-[11px] font-bold tracking-widest uppercase text-dis-red hover:text-dis-dark transition-colors">Privacy</Link>
            <Link to="/legal" className="text-[11px] font-bold tracking-widest uppercase text-dis-red hover:text-dis-dark transition-colors">Legal</Link>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-dis-dark font-black text-xl tracking-tighter">LYCORIS LABS</div>
            <span className="text-[10px] text-dis-dark/40 font-medium uppercase tracking-widest">© Lycoris Labs 2025</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
