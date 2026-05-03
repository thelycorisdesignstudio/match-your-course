import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { motion } from 'motion/react';
import { UserProfile, DimensionScores } from '../types';
import { ChevronRight, Share2, Download, UserPlus } from 'lucide-react';
import html2canvas from 'html2canvas';

interface ProfileRevealProps {
  profile: UserProfile;
  onContinue: () => void;
  onSave: () => Promise<void>;
  isLoggedIn: boolean;
}

export default function ProfileReveal({ profile, onContinue, onSave, isLoggedIn }: ProfileRevealProps) {
  const radarRef = useRef<SVGSVGElement>(null);
  const graphRef = useRef<SVGSVGElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = React.useState(false);

  useEffect(() => {
    if (radarRef.current) {
      drawRadarChart(radarRef.current, profile.scores);
    }
    if (graphRef.current) {
      drawInterestGraph(graphRef.current, profile.interestNodes, profile.interestLinks);
    }
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave();
    } finally {
      setSaving(false);
    }
  };

  const drawRadarChart = (svgElement: SVGSVGElement, scores: DimensionScores) => {
    const width = 300;
    const height = 300;
    const margin = 40;
    const radius = Math.min(width, height) / 2 - margin;
    const svg = d3.select(svgElement);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const dimensions = [
      { key: "cognitiveDepth", label: "Cognitive Depth" },
      { key: "motivationalClarity", label: "Motivational Clarity" },
      { key: "socialLearningAffinity", label: "Social Learning Affinity" },
      { key: "challengeAppetite", label: "Challenge Appetite" },
      { key: "interestCoherence", label: "Interest Coherence" }
    ];

    const angleStep = (Math.PI * 2) / dimensions.length;

    // Draw background circles
    const levels = 5;
    for (let i = 1; i <= levels; i++) {
      const r = (radius / levels) * i;
      g.append("circle")
        .attr("r", r)
        .attr("fill", "none")
        .attr("stroke", "#f5f5f7")
        .attr("stroke-width", 1);
    }

    // Draw axes
    dimensions.forEach((d, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", x)
        .attr("y2", y)
        .attr("stroke", "#f5f5f7")
        .attr("stroke-width", 1);

      // Labels
      const labelX = Math.cos(angle) * (radius + 20);
      const labelY = Math.sin(angle) * (radius + 20);
      g.append("text")
        .attr("x", labelX)
        .attr("y", labelY)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "middle")
        .attr("fill", "#6e6e73")
        .attr("font-size", "10px")
        .attr("font-weight", "600")
        .attr("text-transform", "uppercase")
        .text(d.label);
    });

    // Draw data polygon with animation
    const line = d3.lineRadial<any>()
      .angle((d, i) => i * angleStep)
      .radius(d => (d.value / 100) * radius)
      .curve(d3.curveLinearClosed);

    const data = dimensions.map(d => ({ value: scores[d.key as keyof DimensionScores] }));

    const path = g.append("path")
      .datum(data)
      .attr("d", line)
      .attr("fill", "var(--color-dis-red)")
      .attr("fill-opacity", 0)
      .attr("stroke", "var(--color-dis-red)")
      .attr("stroke-width", 2)
      .attr("transform", "rotate(-90)");

    path.transition()
      .duration(1500)
      .attr("fill-opacity", 0.1);
  };

  const drawInterestGraph = (svgElement: SVGSVGElement, nodes: any[], links: any[]) => {
    const width = 400;
    const height = 300;
    const svg = d3.select(svgElement);
    svg.selectAll("*").remove();

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(80))
      .force("charge", d3.forceManyBody().strength(-150))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(40));

    const g = svg.append("g");

    const link = g.selectAll("line")
      .data(links)
      .enter()
      .append("line")
      .attr("stroke", "#e5e5e7")
      .attr("stroke-width", 1.5)
      .attr("stroke-dasharray", "4,4");

    const nodeGroups = g.selectAll("g.node")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "node")
      .call(d3.drag<any, any>()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }) as any);

    nodeGroups.append("circle")
      .attr("r", 8)
      .attr("fill", "var(--color-dis-red)")
      .attr("stroke", "white")
      .attr("stroke-width", 2)
      .attr("class", "shadow-sm");

    nodeGroups.append("text")
      .attr("dy", 24)
      .attr("text-anchor", "middle")
      .attr("fill", "#1d1d1f")
      .attr("font-size", "10px")
      .attr("font-weight", "600")
      .text(d => d.label);

    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as any).x)
        .attr("y1", d => (d.source as any).y)
        .attr("x2", d => (d.target as any).x)
        .attr("y2", d => (d.target as any).y);

      nodeGroups
        .attr("transform", d => `translate(${d.x},${d.y})`);
    });
  };

  const exportProfile = async () => {
    if (!profileRef.current) return;
    const canvas = await html2canvas(profileRef.current, {
      backgroundColor: '#fdfcf7',
      scale: 2,
    });
    const link = document.createElement('a');
    link.download = `CourseMatch-Profile-${profile.archetype.name}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="min-h-screen bg-dis-cream py-20 px-6 font-sans relative overflow-hidden">
      {/* Liquid Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 150, 0], 
            y: [0, -100, 0],
            scale: [1, 1.4, 1]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-48 -left-48 w-[500px] h-[500px] bg-dis-coral/15 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -150, 0], 
            y: [0, 150, 0],
            scale: [1, 1.5, 1]
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 -right-48 w-[450px] h-[450px] bg-dis-green/15 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 200, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-48 left-1/4 w-[400px] h-[400px] bg-dis-red/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10" ref={profileRef}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-dis-red font-bold uppercase tracking-[0.2em] text-[10px] mb-6 block">
            Your Learner Identity
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-dis-dark mb-8 tracking-tighter uppercase leading-none">
            {profile.archetype.name}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {profile.age && (
              <span className="px-3 sm:px-4 py-2 bg-dis-dark/5 rounded-lg text-[9px] sm:text-[10px] font-bold text-dis-dark/60 uppercase tracking-widest">
                Age {profile.age}
              </span>
            )}
            {profile.occupation && (
              <span className="px-3 sm:px-4 py-2 bg-dis-dark/5 rounded-lg text-[9px] sm:text-[10px] font-bold text-dis-dark/60 uppercase tracking-widest">
                {profile.occupation}
              </span>
            )}
          </div>
          <p className="text-xl sm:text-2xl text-dis-dark max-w-2xl mx-auto leading-relaxed font-medium font-serif">
            "{profile.archetype.description}"
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Dimension Scores */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col items-center overflow-hidden"
          >
            <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-8 sm:mb-12">
              Dimension Scores
            </h3>
            <div className="w-full flex justify-center">
              <svg ref={radarRef} viewBox="0 0 300 300" className="w-full max-w-[300px] h-auto" />
            </div>
          </motion.div>

          {/* AI Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass-card liquid-glass rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 bg-dis-cream px-3 py-1.5 rounded-full border border-dis-dark/5">
              <div className="w-2 h-2 rounded-full bg-dis-red animate-pulse" />
              <span className="text-[8px] font-bold text-dis-dark uppercase tracking-widest">Precision Resonance</span>
            </div>
            <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6 sm:mb-8">
              Recognition Moment
            </h3>
            <p className="text-2xl sm:text-3xl font-black text-dis-dark leading-tight uppercase tracking-tight font-serif normal-case">
              "{profile.summary}"
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Interest Graph */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col items-center overflow-hidden"
          >
            <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-8 sm:mb-12">
              Interest Graph
            </h3>
            <div className="w-full h-[250px] sm:h-[300px] flex items-center justify-center">
              <svg ref={graphRef} viewBox="0 0 400 300" className="w-full max-w-[400px] h-auto" />
            </div>
            <p className="text-[10px] text-dis-dark/40 mt-6 font-bold uppercase tracking-widest text-center">Interactive: Drag nodes to explore connections</p>
          </motion.div>

          {/* Growth Edges & Archetype Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="space-y-12"
          >
            <div className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl">
              <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6 sm:mb-8">
                Growth Edges
              </h3>
              <ul className="space-y-4 sm:space-y-6">
                {profile.growthEdges.map((edge, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-dis-red mt-2 shrink-0" />
                    <span className="text-dis-dark font-medium text-base sm:text-lg leading-relaxed">{edge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl">
              <h3 className="text-[10px] font-bold text-dis-dark/40 uppercase tracking-[0.2em] mb-6 sm:mb-8">
                Strengths & Blind Spots
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-[10px] font-bold text-dis-green uppercase tracking-widest mb-4">Strengths</h4>
                  <ul className="text-xs sm:text-sm text-dis-dark space-y-2 font-bold uppercase tracking-tight">
                    {profile.archetype.strengths.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-dis-coral uppercase tracking-widest mb-4">Blind Spots</h4>
                  <ul className="text-xs sm:text-sm text-dis-dark space-y-2 font-bold uppercase tracking-tight">
                    {profile.archetype.blindSpots.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-6 mb-24"
        >
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `My Learner Archetype: ${profile.archetype.name}`,
                  text: profile.summary,
                  url: window.location.href,
                });
              }
            }}
            className="flex items-center gap-3 px-8 py-4 bg-white rounded-full border border-gray-200 text-dis-dark text-xs font-bold uppercase tracking-widest hover:bg-dis-cream transition-all"
          >
            <Share2 className="w-4 h-4" /> Share Archetype
          </button>
          <button 
            onClick={exportProfile}
            className="flex items-center gap-3 px-8 py-4 bg-white rounded-full border border-gray-200 text-dis-dark text-xs font-bold uppercase tracking-widest hover:bg-dis-cream transition-all"
          >
            <Download className="w-4 h-4" /> Download Profile
          </button>
          <button 
            onClick={handleSave}
            disabled={saving || isLoggedIn}
            className={`flex items-center gap-3 px-8 py-4 rounded-full border border-gray-200 text-xs font-bold uppercase tracking-widest transition-all ${
              isLoggedIn 
                ? 'bg-dis-green/20 text-dis-green border-dis-green/30 cursor-default' 
                : 'bg-white text-dis-dark hover:bg-dis-cream'
            }`}
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-dis-red border-t-transparent rounded-full animate-spin" />
            ) : isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-dis-green" />
                Profile Saved
              </div>
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Save Account
              </>
            )}
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button 
            onClick={onContinue}
            className="inline-flex items-center gap-4 px-12 py-6 bg-dis-dark text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-dis-red transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            See Your Course Matches <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
