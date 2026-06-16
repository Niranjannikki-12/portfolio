import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cpu, ShieldCheck, Terminal, Disc, Activity } from 'lucide-react';

export default function ProfileImage() {
  const [activeLog, setActiveLog] = useState(0);
  const [pulseScale, setPulseScale] = useState(1);

  const logs = [
    'SYS_STATUS // SECURE',
    'COGNITIVE GRID // ONLINE',
    'SERVICENOW // SYNCHRONIZED',
    'VBIT CSE // ACCESS_GRANTED',
    'DEVELOPER PORT // NOMINAL',
    'AI CORE INTEL // ENGAGED'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLog((prev) => (prev + 1) % logs.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="cyber-core-container" className="relative flex items-center justify-center w-72 h-72 md:w-80 md:h-80 select-none">
      {/* 3D Rotating Rings around Core */}
      {/* Ring 1 - Fast outer dashed cyan line */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[105%] h-[105%] rounded-full border border-dashed border-cyan-500/25 pointer-events-none"
      />

      {/* Ring 2 - Slow reverse violet ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[114%] h-[114%] rounded-full border border-violet-500/15 pointer-events-none flex items-center justify-center"
      >
        <span className="w-2 h-2 rounded-full bg-violet-400 absolute top-0 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute bottom-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
      </motion.div>

      {/* Ring 3 - Orbit code markings */}
      <motion.div
        animate={{ rotate: 180 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[95%] h-[95%] rounded-full border border-cyan-500/10 pointer-events-none flex items-center justify-center"
      >
        <span className="w-1 h-3 bg-cyan-500/50 absolute left-0" />
        <span className="w-1 h-3 bg-violet-500/50 absolute right-0" />
      </motion.div>

      {/* Main Terminal Shell Card */}
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden glass-panel border border-white/10 bg-slate-950/75 shadow-2xl flex flex-col items-center justify-between p-6 transition-all duration-300 hover:border-cyan-500/30 font-mono"
      >
        {/* Pulsing scan lines across terminal */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_0%,rgba(6,182,212,0.05)_50%,rgba(18,16,16,0)_100%)] bg-[length:100%_15px] pointer-events-none opacity-50 animate-pulse z-10" />

        {/* Dynamic design corners */}
        <span className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-cyan-500/80" />
        <span className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-cyan-500/80" />
        <span className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-cyan-500/80" />
        <span className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-cyan-500/80" />

        {/* Terminal Header */}
        <div className="w-full flex items-center justify-between border-b border-white/5 pb-2.5 text-[10px] tracking-wider text-slate-400 z-10">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-bold text-emerald-400">SECURE SHELL</span>
          </div>
          <div className="flex items-center gap-1">
            <Terminal className="w-3.5 h-3.5 text-cyan-500" />
            <span className="text-cyan-400">DN_PORT_80</span>
          </div>
        </div>

        {/* Middle Core - Stylized Monogram DN */}
        <div className="flex-1 flex flex-col items-center justify-center relative w-full my-4 z-10">
          {/* Circular ripple rings pulsing behind letters */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-32 h-32 rounded-full border border-cyan-500/5 animate-ping absolute duration-1000" />
            <div className="w-40 h-40 rounded-full border border-violet-500/5 animate-pulse absolute" />
          </div>

          <motion.div
            animate={{
              scale: [1, 1.04, 1],
              textShadow: [
                '0 0 10px rgba(6,182,212,0.5)',
                '0 0 22px rgba(139,92,246,0.6)',
                '0 0 10px rgba(6,182,212,0.5)'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl md:text-7xl font-sans font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-100 to-violet-400 select-none cursor-default"
          >
            DN
          </motion.div>

          <span className="text-[9px] tracking-[0.25em] text-cyan-400/80 font-bold uppercase mt-1">
            DHADI NIRANJAN
          </span>
          <span className="text-[7.5px] tracking-widest text-slate-500 mt-0.5">
            CLASS: SOFTWARE ENGINEER
          </span>
        </div>

        {/* Terminal Telemetry / Rotating Logs */}
        <div className="w-full bg-slate-950/90 border border-white/5 rounded-xl p-3 text-center min-h-[48px] flex flex-col justify-center items-center relative overflow-hidden z-10 shadow-inner">
          <div className="absolute top-1.5 left-2 flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
          </div>

          <motion.div
            key={activeLog}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1.5 text-[9px] font-bold text-cyan-400 tracking-wider"
          >
            <Activity className="w-3 h-3 text-cyan-500 animate-pulse" />
            <span>{logs[activeLog]}</span>
          </motion.div>
        </div>

        {/* Laser scanner effect */}
        <motion.div
          animate={{
            y: ['-100%', '100%']
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_8px_rgba(6,182,212,0.9)] opacity-35 pointer-events-none"
        />
      </div>

      {/* Floating Indicators */}
      <div className="absolute -right-4 bottom-8 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.3)] pointer-events-none">
        <ShieldCheck className="w-4 h-4 text-violet-400" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
          Vetted Dev
        </span>
      </div>

      <div className="absolute -left-6 top-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.3)] pointer-events-none">
        <Cpu className="w-4 h-4 text-cyan-400 animate-spin" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
          AI Modeler
        </span>
      </div>
    </div>
  );
}
