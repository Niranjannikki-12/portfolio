import { motion } from 'motion/react';
import { Certification, PORTFOLIO_DATA } from '../types';
import { Award, Brain, Code, ExternalLink, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function AchievementsAndCerts({
  certifications = PORTFOLIO_DATA.certifications,
  achievements = PORTFOLIO_DATA.achievements
}: {
  certifications?: Certification[];
  achievements?: any[];
}) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return Award;
      case 'Brain': return Brain;
      case 'Code': return Code;
      default: return Sparkles;
    }
  };

  return (
    <div id="achievements-certs-grid" className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
      
      {/* Certifications Sub-Pane */}
      <div className="space-y-6">
        <h3 className="font-display text-lg font-semibold text-white tracking-widest uppercase flex items-center gap-2 mb-8 select-none">
          <Award className="w-5 h-5 text-cyan-400" />
          <span>Active Credentials</span>
        </h3>
        
        <div className="space-y-4">
          {certifications.map((cert) => {
            const isCompleted = cert.status === 'Certified';
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group p-5 rounded-2xl glass-panel border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div>
                  <h4 className="font-display text-sm font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                    {cert.name}
                  </h4>
                  <p className="text-gray-400 font-mono text-[10px] mt-1">
                    ISSUER: <span className="text-violet-300">{cert.issuer}</span> &bull; DATE: <span className="text-violet-300">{cert.date}</span>
                  </p>
                  {cert.id !== 'PENDING' && (
                    <p className="text-slate-500 font-mono text-[9px] mt-1.5 uppercase">
                      ID: {cert.id}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono tracking-wider transition-all duration-300 ${
                    isCompleted
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    <span>{cert.status}</span>
                  </span>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      title="Verify credential"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Technical Achievements Sub-Pane */}
      <div className="space-y-6">
        <h3 className="font-display text-lg font-semibold text-white tracking-widest uppercase flex items-center gap-2 mb-8 select-none">
          <Sparkles className="w-5 h-5 text-violet-400" />
          <span>Milestones & Impact</span>
        </h3>

        <div className="space-y-4">
          {achievements.map((ach) => {
            const Icon = getIcon(ach.icon);
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group p-5 rounded-2xl glass-panel border border-white/5 flex gap-4 hover:border-violet-500/30 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-white/5 group-hover:border-violet-500/30 text-violet-400 flex-shrink-0 self-start shadow-inner">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-white tracking-wide group-hover:text-violet-400 transition-colors">
                    {ach.title}
                  </h4>
                  <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
