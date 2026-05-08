"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Brain, Zap, Activity, Shield, Sparkles, Star, Target } from "lucide-react";
import { useAppStore } from "@/lib/store";

interface Node {
  id: string;
  label: string;
  icon: React.ReactNode;
  x: number;
  y: number;
  value: number;
  color: string;
}

export function ConstellationMap() {
  const { twin } = useAppStore();
  const [nodes, setNodes] = useState<Node[]>([]);

  useEffect(() => {
    setNodes([
      { id: 'stress', label: 'Stress', icon: <Activity />, x: 20, y: 30, value: twin.stress, color: '#f43f5e' },
      { id: 'focus', label: 'Focus', icon: <Zap />, x: 70, y: 20, value: twin.focus, color: '#0ea5e9' },
      { id: 'energy', label: 'Energy', icon: <Activity />, x: 50, y: 50, value: twin.energy, color: '#10b981' },
      { id: 'cognitive', label: 'Cognitive', icon: <Brain />, x: 30, y: 70, value: twin.cognitiveLoad, color: '#a855f7' },
      { id: 'motivation', label: 'Motivation', icon: <Sparkles />, x: 80, y: 60, value: 85, color: '#eab308' },
      { id: 'discipline', label: 'Discipline', icon: <Shield />, x: 50, y: 85, value: 78, color: '#6366f1' },
    ]);
  }, [twin]);

  return (
    <div className="relative w-full aspect-square bg-background/20 rounded-[3rem] border border-border/50 overflow-hidden glass group">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)] opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-700" />
      
      {/* Connections (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {nodes.map((node, i) => (
          nodes.slice(i + 1).map((target) => (
            <motion.line
              key={`${node.id}-${target.id}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${target.x}%`}
              y2={`${target.y}%`}
              stroke="currentColor"
              strokeWidth="0.5"
              strokeOpacity="0.2"
              className="text-primary/30"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: i * 0.1 }}
            />
          ))
        ))}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute flex flex-col items-center gap-2"
          style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          <motion.div
            className="w-14 h-14 rounded-full flex items-center justify-center relative cursor-pointer"
            style={{ backgroundColor: `${node.color}15`, border: `1px solid ${node.color}40` }}
            whileHover={{ scale: 1.1, boxShadow: `0 0 20px ${node.color}40` }}
          >
            <div style={{ color: node.color }}>
              {node.icon}
            </div>
            
            {/* Animated Pulse Ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2"
              style={{ borderColor: node.color }}
              animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
          </motion.div>
          
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{node.label}</span>
            <div className="text-xs font-mono font-bold" style={{ color: node.color }}>{node.value}%</div>
          </div>
        </motion.div>
      ))}

      {/* Center Intelligence Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div 
          className="w-32 h-32 rounded-full border border-primary/20 flex items-center justify-center relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-0 rounded-full bg-primary/5 blur-xl" />
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          
          {/* Orbital Nodes */}
          {[0, 90, 180, 270].map((angle, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_var(--primary)]"
              style={{
                top: `${50 + 45 * Math.sin(angle * Math.PI / 180)}%`,
                left: `${50 + 45 * Math.cos(angle * Math.PI / 180)}%`,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
