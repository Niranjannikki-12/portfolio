import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, Skill } from '../types';
import { Code, Layout, Database, Terminal, Star, ArrowUpRight } from 'lucide-react';

export default function SkillsGrid({ skills = PORTFOLIO_DATA.skills }: { skills?: Skill[] }) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'programming' | 'webDev' | 'database' | 'tools'>('all');
  
  // Group details
  const categories = [
    { id: 'all', name: 'All Stack', icon: Star },
    { id: 'programming', name: 'Programming', icon: Code },
    { id: 'webDev', name: 'Web Dev', icon: Layout },
    { id: 'database', name: 'Databases', icon: Database },
    { id: 'tools', name: 'Dev Tools', icon: Terminal },
  ];

  const filteredSkills = skills.filter(
    skill => activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <div id="skills-interactive-grid" className="w-full">
      {/* Category selector / Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl font-display text-xs uppercase tracking-wider transition-all duration-300 border ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-white border-transparent shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                  : 'bg-slate-900/45 text-gray-400 border-white/5 hover:border-cyan-500/20 hover:text-white'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of 3D-styled Interactive Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {filteredSkills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </motion.div>
    </div>
  );
}

/* Individual 3D Interactivity Card with holographic tilt effects */
function SkillCard({ skill, index }: { skill: Skill; index: number; key?: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shimmer, setShimmer] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalize coordinates coordinates
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Map to rotation degrees (-12 to 12 degrees)
    const rotateX = ((rect.height / 2 - y) / (rect.height / 2)) * 10;
    const rotateY = -((rect.width / 2 - x) / (rect.width / 2)) * 10;

    // Percentages for gradient sweep spotlight helper
    const shimmerX = (x / rect.width) * 100;
    const shimmerY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY });
    setShimmer({ x: shimmerX, y: shimmerY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setShimmer({ x: 50, y: 50 }); // Reset spotlight to center
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'programming': return 'from-amber-400 to-orange-500 text-amber-400';
      case 'webDev': return 'from-cyan-400 to-blue-500 text-cyan-400';
      case 'database': return 'from-emerald-400 to-teal-500 text-emerald-400';
      case 'tools': return 'from-violet-400 to-fuchsia-500 text-violet-400';
      default: return 'from-slate-400 to-gray-500 text-white';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: tilt.x === 0 ? 'all 0.5s ease-out' : 'transform 0.05s ease-out'
      }}
      className="relative rounded-2xl p-5 glass-panel border border-white/5 overflow-hidden group select-none flex flex-col justify-between h-44 glow-border-cyan/10"
    >
      {/* Spotlight Hover Hologram Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 120px at ${shimmer.x}% ${shimmer.y}%, rgba(6, 182, 212, 0.4) 0%, transparent 80%)`,
        }}
      />

      {/* Cyberpunk circuit line decorations */}
      <span className="absolute top-0 right-10 w-8 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="absolute left-0 bottom-4 w-px h-8 bg-gradient-to-b from-transparent via-violet-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Header Info */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-semibold mb-1">
            {skill.category}
          </span>
          <h3 className="font-display text-base font-semibold text-white tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
            {skill.name}
          </h3>
        </div>
        <div className={`p-2 rounded-lg bg-slate-950/70 border border-white/5`}>
          <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${getCategoryColor(skill.category)} shadow-[0_0_8px_currentColor]`} />
        </div>
      </div>

      {/* Level indicators */}
      <div className="mt-4">
        {/* Progress level digits */}
        <div className="flex justify-between items-end mb-2">
          <span className="font-mono text-[10px] text-slate-400">PROFICIENCY</span>
          <span className="font-mono text-xs font-semibold text-cyan-400 group-hover:scale-105 transition-transform duration-300">
            {skill.level}%
          </span>
        </div>

        {/* Level Track and Active Gauge */}
        <div className="h-2 w-full bg-slate-950/90 rounded-full border border-white/5 overflow-hidden relative p-px">
          <motion.div
            initial={{ width: '0%' }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
            className={`h-full rounded-full bg-gradient-to-r ${getCategoryColor(skill.category)} shadow-[0_0_8px_rgba(6,182,212,0.4)]`}
          />
        </div>
      </div>

      {/* Interactive small arrow showing clickable metrics */}
      <div className="absolute bottom-2 right-3 opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none">
        <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
      </div>
    </motion.div>
  );
}
