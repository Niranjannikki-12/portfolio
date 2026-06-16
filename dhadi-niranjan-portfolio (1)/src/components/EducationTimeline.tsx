import { motion } from 'motion/react';
import { Education, PORTFOLIO_DATA } from '../types';
import { Award, BookOpen, GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function EducationTimeline({ education = PORTFOLIO_DATA.education }: { education?: Education[] }) {
  return (
    <div id="education-timeline-vertical" className="relative w-full max-w-3xl mx-auto pl-4 md:pl-0">
      
      {/* Central Connector wire line */}
      <span className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-violet-600 to-pink-500 opacity-60" />

      {/* Course Timelines List */}
      <div className="space-y-12">
        {education.map((edu, index) => (
          <TimelineItem key={edu.degree} edu={edu} index={index} />
        ))}
      </div>
    </div>
  );
}

function TimelineItem({ edu, index }: { edu: any; index: number; key?: any }) {
  // Determine left vs right alignment for desktop timelines
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
      
      {/* Outer timeline checkpoint node */}
      <div className="absolute left-6 md:left-1/2 -translate-x-[11px] md:-translate-x-1/2 z-20">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="w-5 h-5 rounded-full bg-[#030014] border-2 border-cyan-400 flex items-center justify-center cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.8)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        </motion.div>
      </div>

      {/* Content tile box */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full md:w-[45%] ml-12 md:ml-0 rounded-2xl p-6 glass-panel border border-white/5 glow-border-cyan/5 relative group hover:border-violet-500/20`}
      >
        {/* Absolute diagonal pointer accent */}
        <span className={`hidden md:block absolute top-10 border-t-8 border-r-8 border-b-8 border-l-8 border-transparent ${
          isEven
            ? 'right-[-16px] border-l-slate-900/40 rotate-[135deg]'
            : 'left-[-16px] border-r-slate-900/40 rotate-[-45deg]'
        }`} />

        {/* Header academic info */}
        <div className="flex flex-col gap-1 mb-4 select-none">
          <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>PRIMARY SPECIALIZATION</span>
          </div>
          <h3 className="font-display text-base font-bold text-white leading-snug group-hover:text-cyan-400 transition-colors">
            {edu.degree}
          </h3>
          <p className="text-violet-400 font-mono text-xs flex items-center gap-1.5 mt-1">
            <BookOpen className="w-3.5 h-3.5 text-violet-400" />
            <span>{edu.institution}</span>
          </p>
        </div>

        {/* Details timeline stats */}
        <div className="flex flex-wrap gap-4 items-center mb-4 text-gray-400 text-xs font-mono select-none">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{edu.period}</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>{edu.gpa}</span>
          </div>
        </div>

        {/* Narrative text block */}
        <p className="text-gray-300 text-xs leading-relaxed mb-4">
          {edu.description}
        </p>

        {/* Secondary Syllabus blocks */}
        <div className="pt-4 border-t border-white/5 space-y-2 select-none">
          <span className="font-display text-[9px] uppercase tracking-widest text-slate-500 font-bold block">
            CORE LEARNING FOCUS
          </span>
          <div className="flex flex-wrap gap-2">
            {['Deep Learning', 'Neural Nets', 'Full-Stack JS/TS', 'Relational Databases', 'ITSM ServiceNow'].map((sub) => (
              <span
                key={sub}
                className="px-2 py-0.5 rounded-md bg-slate-950 border border-white/5 text-[9px] text-slate-400 font-mono"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
