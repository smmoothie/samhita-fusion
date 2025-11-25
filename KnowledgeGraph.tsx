import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { GraphNode, GraphLink } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Network, PieChart as PieIcon, BarChart2 } from 'lucide-react';

interface KnowledgeGraphProps {
  width?: number;
  height?: number;
  transparent?: boolean;
}

type ViewMode = 'GRAPH' | 'PIE' | 'BAR';

const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ width = 800, height = 600, transparent = false }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('GRAPH');

  // Static Data definition
  const nodes: GraphNode[] = [
    { id: "Diabetes T2", group: 1, val: 25 },
    { id: "Insulin", group: 2, val: 15 },
    { id: "Metformin", group: 2, val: 15 },
    { id: "Karela Juice", group: 2, val: 15 },
    { id: "Jamun Seed", group: 2, val: 15 },
    { id: "Patient A", group: 3, val: 20 },
    { id: "Patient B", group: 3, val: 20 },
    { id: "High Glucose", group: 4, val: 12 },
    { id: "Fatigue", group: 4, val: 12 },
    { id: "Yoga (Mandukasana)", group: 2, val: 18 },
  ];

  const links: GraphLink[] = [
    { source: "Diabetes T2", target: "Insulin" },
    { source: "Diabetes T2", target: "Metformin" },
    { source: "Diabetes T2", target: "Karela Juice" },
    { source: "Diabetes T2", target: "Jamun Seed" },
    { source: "Diabetes T2", target: "Yoga (Mandukasana)" },
    { source: "Patient A", target: "Diabetes T2" },
    { source: "Patient B", target: "Diabetes T2" },
    { source: "Patient A", target: "Fatigue" },
    { source: "Patient B", target: "High Glucose" },
    { source: "Karela Juice", target: "High Glucose" },
  ];

  const pieData = [
    { name: 'Disease', value: nodes.filter(n => n.group === 1).length, color: '#ef4444' },
    { name: 'Remedy', value: nodes.filter(n => n.group === 2).length, color: '#34d399' },
    { name: 'Patient', value: nodes.filter(n => n.group === 3).length, color: '#2dd4bf' },
    { name: 'Symptom', value: nodes.filter(n => n.group === 4).length, color: '#fbbf24' },
  ];

  const barData = [...nodes].sort((a, b) => b.val - a.val);

  useEffect(() => {
    if (!svgRef.current || viewMode !== 'GRAPH') return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); 

    const defs = svg.append("defs");
    const createGradient = (id: string, colorLight: string, colorDark: string) => {
      const grad = defs.append("radialGradient")
        .attr("id", id)
        .attr("cx", "30%")
        .attr("cy", "30%")
        .attr("r", "70%")
        .attr("fx", "30%") 
        .attr("fy", "30%");

      grad.append("stop").attr("offset", "0%").attr("stop-color", colorLight).attr("stop-opacity", 1);
      grad.append("stop").attr("offset", "100%").attr("stop-color", colorDark).attr("stop-opacity", 1);
    };

    createGradient("grad-disease", "#ef4444", "#7f1d1d"); 
    createGradient("grad-remedy", "#34d399", "#064e3b");   
    createGradient("grad-patient", "#2dd4bf", "#115e59");  
    createGradient("grad-symptom", "#fbbf24", "#b45309");  

    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.val + 10));

    const linkGroup = svg.append("g").attr("class", "links");
    const link = linkGroup
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 1.5)
      .attr("stroke", "rgba(52, 211, 153, 0.3)") 
      .attr("filter", "drop-shadow(0 0 2px rgba(52,211,153,0.5))");

    const nodeGroup = svg.append("g").attr("class", "nodes");
    
    const node = nodeGroup
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => d.val)
      .attr("fill", (d) => {
        if (d.group === 1) return "url(#grad-disease)";
        if (d.group === 2) return "url(#grad-remedy)";
        if (d.group === 3) return "url(#grad-patient)";
        return "url(#grad-symptom)";
      })
      .attr("stroke", "rgba(255,255,255,0.1)")
      .attr("stroke-width", 1)
      .attr("cursor", "pointer")
      .style("filter", "drop-shadow(0 0 5px rgba(0,0,0,0.8))") 
      .call(drag(simulation) as any)
      .on("click", (event, d) => {
        setSelectedNode(d);
        event.stopPropagation();
      });

    const text = svg.append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .text((d) => d.id)
      .attr("font-size", 10)
      .attr("fill", "#ecfdf5") 
      .attr("dx", (d) => d.val + 2)
      .attr("dy", 4)
      .style("text-shadow", "0 1px 2px black")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);

      text
        .attr("x", (d: any) => d.x)
        .attr("y", (d: any) => d.y);
    });

    function drag(simulation: d3.Simulation<d3.SimulationNodeDatum, undefined>) {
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

      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

  }, [width, height, viewMode]);

  const containerClass = transparent 
    ? "relative w-full h-[700px]"
    : "relative border border-fusion-main/30 rounded-xl overflow-hidden bg-dark-surface/90 shadow-2xl shadow-fusion-main/10 backdrop-blur-sm flex flex-col h-[700px]";

  return (
    <div className={containerClass}>
      {/* Control Header */}
      <div className="absolute top-4 right-4 z-20 flex gap-2 bg-black/60 backdrop-blur p-1 rounded-lg border border-gray-700">
        <button 
          onClick={() => setViewMode('GRAPH')}
          className={`p-2 rounded ${viewMode === 'GRAPH' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-white'}`}
          title="Network Graph"
        >
          <Network size={20} />
        </button>
        <button 
          onClick={() => setViewMode('PIE')}
          className={`p-2 rounded ${viewMode === 'PIE' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-white'}`}
          title="Entity Distribution"
        >
          <PieIcon size={20} />
        </button>
        <button 
          onClick={() => setViewMode('BAR')}
          className={`p-2 rounded ${viewMode === 'BAR' ? 'bg-fusion-main text-white' : 'text-gray-400 hover:text-white'}`}
          title="Impact Analysis"
        >
          <BarChart2 size={20} />
        </button>
      </div>

      {/* Info Panel (Only for Graph) */}
      {viewMode === 'GRAPH' && (
        <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur p-3 rounded border border-gray-800 shadow-lg text-xs text-fusion-light font-mono">
          <h3 className="font-bold mb-2 border-b border-gray-700 pb-1">Multi-Dimensional Entity Graph</h3>
          <div className="flex gap-2 mt-2 text-[10px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span>Disease</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-fusion-main"></span>Remedy</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-400"></span>Patient</span>
          </div>
          {selectedNode && (
            <div className="mt-3 p-3 bg-fusion-main/10 border border-fusion-main/30 rounded animate-in fade-in slide-in-from-left-2">
              <span className="text-white font-bold text-lg">{selectedNode.id}</span>
              <div className="h-px bg-fusion-main/30 my-2"></div>
              <span className="text-gray-300">Class: {selectedNode.group === 1 ? 'Pathogen/Disease' : selectedNode.group === 2 ? 'Therapeutic Agent' : 'Bio-Entity'}</span>
              <br/>
              <span className="text-fusion-accent text-[10px]">● CONNECTED</span>
            </div>
          )}
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 relative w-full h-full">
        {viewMode === 'GRAPH' && (
          <svg 
            ref={svgRef} 
            width="100%" 
            height="100%" 
            viewBox={`0 0 ${width} ${height}`} 
            className="w-full h-full" 
            style={{background: transparent ? 'transparent' : 'radial-gradient(circle at center, #064e3b 0%, #022c22 100%)'}} 
          />
        )}

        {viewMode === 'PIE' && (
          <div className="w-full h-full bg-dark-bg/80 flex flex-col items-center justify-center p-8">
             <h3 className="text-xl font-bold text-white mb-4">Entity Type Distribution</h3>
             <ResponsiveContainer width="100%" height="80%">
               <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={150} label>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.5)" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff'}} />
                  <Legend />
               </PieChart>
             </ResponsiveContainer>
          </div>
        )}

        {viewMode === 'BAR' && (
          <div className="w-full h-full bg-dark-bg/80 flex flex-col items-center justify-center p-8">
             <h3 className="text-xl font-bold text-white mb-4">Top Impact Nodes (By Weight)</h3>
             <ResponsiveContainer width="100%" height="80%">
               <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis dataKey="id" type="category" width={120} stroke="#94a3b8" tick={{fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff'}} />
                  <Bar dataKey="val" fill="#34d399" radius={[0, 4, 4, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.group === 1 ? '#ef4444' : entry.group === 2 ? '#34d399' : '#2dd4bf'} />
                    ))}
                  </Bar>
               </BarChart>
             </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeGraph;