import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Course, MOCK_COURSES } from '../types';
import { motion } from 'motion/react';
import { Filter, Search } from 'lucide-react';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  title: string;
  type: 'course' | 'skill';
  group: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
}

export default function CourseGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 600;

    const nodes: Node[] = MOCK_COURSES.map(c => ({
      id: c.id,
      title: c.title,
      type: 'course',
      group: c.domainTags[0] || 'General'
    }));

    // Add some skill nodes for adjacencies
    const skills: Node[] = Array.from(new Set(MOCK_COURSES.flatMap(c => c.domainTags))).map(s => ({
      id: `skill-${s}`,
      title: s,
      type: 'skill',
      group: s
    }));

    // Add career nodes
    const careers: Node[] = [
      { id: 'career-data-scientist', title: 'Data Scientist', type: 'skill', group: 'Career' },
      { id: 'career-product-manager', title: 'Product Manager', type: 'skill', group: 'Career' },
      { id: 'career-ux-designer', title: 'UX Designer', type: 'skill', group: 'Career' },
    ];

    const allNodes: Node[] = [...nodes, ...skills, ...careers];

    const links: Link[] = [];
    MOCK_COURSES.forEach(c => {
      // Skill links
      c.domainTags.forEach(tag => {
        links.push({ source: c.id, target: `skill-${tag}`, value: 1 });
      });

      // Career links (mocked)
      if (c.domainTags.includes('AI') || c.domainTags.includes('Data')) {
        links.push({ source: c.id, target: 'career-data-scientist', value: 2 });
      }
      if (c.domainTags.includes('Design')) {
        links.push({ source: c.id, target: 'career-ux-designer', value: 2 });
      }
    });

    // Prerequisite links (mocked)
    if (nodes.length > 2) {
      links.push({ source: nodes[0].id, target: nodes[1].id, value: 3 }); // Mocked prereq
    }

    const svg = d3.select(svgRef.current)
      .attr('viewBox', [0, 0, width, height]);

    svg.selectAll('*').remove();

    const simulation = d3.forceSimulation<Node>(allNodes)
      .force('link', d3.forceLink<Node, Link>(links).id(d => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .attr('stroke', '#e5e5ea')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', d => Math.sqrt(d.value));

    const node = svg.append('g')
      .selectAll('g')
      .data(allNodes)
      .join('g')
      .call(d3.drag<SVGGElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended))
      .on('click', (event, d) => setSelectedNode(d));

    node.append('circle')
      .attr('r', d => d.type === 'course' ? 12 : 8)
      .attr('fill', d => d.type === 'course' ? '#0071e3' : '#34aadc')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2);

    node.append('text')
      .text(d => d.title)
      .attr('x', 15)
      .attr('y', 5)
      .attr('font-size', '10px')
      .attr('font-family', 'sans-serif')
      .attr('fill', '#1d1d1f');

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      node
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="bg-white rounded-3xl p-8 border border-black/10 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1d1d1f]">Course Intelligence Graph</h2>
          <p className="text-[#6e6e73]">Visualize prerequisites and skill adjacencies.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#86868b] w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter nodes..."
              className="pl-10 pr-4 py-2 bg-[#f5f5f7] rounded-full text-sm outline-none focus:ring-2 focus:ring-[#0071e3]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="aspect-video bg-[#fbfbfd] rounded-2xl overflow-hidden relative border border-black/5">
        <svg ref={svgRef} className="w-full h-full" />
        
        {selectedNode && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 right-4 w-64 bg-white/80 backdrop-blur-md p-4 rounded-xl border border-black/10 shadow-lg"
          >
            <h3 className="font-bold text-[#1d1d1f]">{selectedNode.title}</h3>
            <p className="text-xs text-[#6e6e73] mt-1 uppercase tracking-wider">{selectedNode.type}</p>
            <button 
              onClick={() => setSelectedNode(null)}
              className="mt-4 text-xs text-[#0071e3] font-medium"
            >
              Close
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
