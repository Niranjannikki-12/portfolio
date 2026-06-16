import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Shield, Cpu, RefreshCw } from 'lucide-react';

interface Loader3DProps {
  onComplete: () => void;
}

export default function Loader3D({ onComplete }: Loader3DProps) {
  const [progress, setProgress] = useState(0);
  const [logText, setLogText] = useState('Initializing quantum core...');
  const [show, setShow] = useState(true);

  const logs = [
    'Initializing quantum core...',
    'Mounting Three.js render pipeline...',
    'Syncing neural model weights...',
    'Pre-compiling glassmorphic shaders...',
    'Establishing secure port ingress...',
    'Resolving Dhadi Niranjan profile...',
    'ServiceNow instance synchronized...',
    'Full-stack architecture optimized...',
    'Boot sequence complete.'
  ];

  useEffect(() => {
    // Progress counter
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setShow(false);
            onComplete();
          }, 600);
          return 100;
        }
        
        // Dynamic logging
        const logIndex = Math.min(Math.floor((prev / 100) * logs.length), logs.length - 1);
        setLogText(logs[logIndex]);
        
        // Random increments for a real compile-loading feel
        const rand = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + rand, 100);
      });
    }, 45);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="global-system-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[1000] bg-[#030014] flex flex-col items-center justify-center p-6 text-white overflow-hidden"
        >
          {/* Ambient matrix style glows */}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/10 filter blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/10 filter blur-[150px]" />

          {/* Glowing central orb */}
          <div className="relative w-40 h-40 flex items-center justify-center mb-8">
            {/* Outer spinning dash layer */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/40"
            />
            {/* Inner counter-rotating violet ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border border-violet-500/30"
            />
            {/* Pulsing center microchip */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-xl bg-slate-900 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center"
            >
              <Cpu className="w-8 h-8 text-cyan-400" />
            </motion.div>
          </div>

          <div className="w-full max-w-md text-center">
            {/* Main Title */}
            <h2 className="font-display text-xl tracking-widest uppercase font-semibold text-white mb-2">
              Dhadi Niranjan <span className="text-cyan-400">Core</span>
            </h2>
            <p className="font-mono text-xs text-violet-400 flex items-center justify-center gap-2 mb-8">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> LOAD_SEQUENCE: ENGAGED
            </p>

            {/* Standard Progress bar */}
            <div className="h-1.5 w-full bg-slate-950 rounded-full border border-white/5 overflow-hidden mb-4 relative p-px">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-violet-600 via-cyan-400 to-pink-500 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
              />
            </div>

            {/* Terminal logs readout */}
            <div className="h-16 flex flex-col justify-center items-center">
              <p className="font-mono text-[11px] text-cyan-400/90 tracking-wide select-none max-w-sm overflow-hidden text-ellipsis whitespace-nowrap">
                {`> ${logText}`}
              </p>
              <p className="font-mono text-xs text-slate-500 mt-1 select-none">
                {progress}% INST_STACK
              </p>
            </div>
          </div>

          {/* Secure watermark */}
          <div className="absolute bottom-6 font-mono text-[10px] text-slate-600 flex items-center gap-1.5">
            <Shield className="w-3 h-3" />
            <span>SECURE INGRESS INTERFACE v2026.1</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
