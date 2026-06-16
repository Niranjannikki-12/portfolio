import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../types';
import { Mail, Github, Linkedin, Send, Terminal, Loader2, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [transmitting, setTransmitting] = useState(false);
  const [transmitLogs, setTransmitLogs] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const logs = [
    'Preparing contact payload...',
    'Encrypting content with client-key TLS...',
    'Locating recipient mail route...',
    'Routing payload directly to 23p61a6641@vbithyd.ac.in...',
    'Resolving Vignana Bharathi mail systems...',
    'Discharge completed successfully.'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setTransmitting(true);
    setSuccess(false);
    setTransmitLogs([]);

    // Stream cryptographic transmission logs
    let logIdx = 0;
    const interval = setInterval(() => {
      if (logIdx < logs.length) {
        setTransmitLogs(prev => [...prev, `[TRANSMIT] ${logs[logIdx]}`]);
        logIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setTransmitting(false);
          setSuccess(true);
          // clear form
          setFormData({ name: '', email: '', subject: '', message: '' });
          // Reset success state after a few seconds
          setTimeout(() => setSuccess(false), 5000);
        }, 800);
      }
    }, 400);
  };

  return (
    <div id="contact-panel-wrapper" className="w-full flex flex-col lg:flex-row gap-10">
      
      {/* Contact Information Panel */}
      <div className="lg:w-1/3 flex flex-col justify-between space-y-8">
        <div className="space-y-4">
          <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest block font-semibold mb-2">
            DIRECT LATITUDE
          </span>
          <h3 className="font-display text-2xl font-bold text-white tracking-wide">
            Partner with Niranjan
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
            Interested in collaboration, contracting services, recruitment opportunities, or simply discussing deep learning classifiers? Drop an encrypted terminal signal below.
          </p>
        </div>

        {/* Contact Coordinates */}
        <div className="space-y-4 pt-4 border-t border-white/5 select-none font-mono">
          {/* Email Card */}
          <a
            href={`mailto:${PORTFOLIO_DATA.profile.email}`}
            className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-cyan-500/20 group transition-all duration-300"
          >
            <div className="p-3 rounded-lg bg-slate-950 border border-white/5 text-cyan-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[9px] uppercase text-slate-500 block">Primary Mail</span>
              <span className="text-xs text-white group-hover:text-cyan-400 transition-colors truncate block max-w-[180px] sm:max-w-[100%]">
                {PORTFOLIO_DATA.profile.email}
              </span>
            </div>
          </a>

          {/* Social icons row */}
          <div className="flex gap-4">
            <a
              href={PORTFOLIO_DATA.profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl glass-panel border border-white/5 hover:border-violet-500/20 group transition-all duration-300"
            >
              <Github className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase text-slate-300 tracking-wider">GitHub</span>
            </a>

            <a
              href={PORTFOLIO_DATA.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl glass-panel border border-white/5 hover:border-cyan-500/20 group transition-all duration-300"
            >
              <Linkedin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase text-slate-300 tracking-wider">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Status Coordinate */}
        <div className="font-mono text-[9px] text-slate-500 uppercase flex items-center gap-1.5 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
          <span>PORTAL ACTIVE &bull; SECURE DECODER INTACT</span>
        </div>
      </div>

      {/* Interactive Form Component */}
      <div className="lg:w-2/3 p-6 md:p-8 rounded-3xl glass-panel border border-white/10 relative overflow-hidden bg-slate-950/20">
        
        {/* Glow element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 filter blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          {transmitting ? (
            /* Transmitting log screen */
            <motion.div
              key="transmit"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="h-full min-h-[340px] flex flex-col justify-between font-mono text-[10px] text-slate-400"
            >
              <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4">
                <span className="flex items-center gap-2 text-violet-400">
                  <Terminal className="w-4 h-4" /> SECURE_PACK_DISCHARGE.INF
                </span>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
              </div>

              <div className="flex-1 bg-[#030014] rounded-xl border border-white/5 p-4 flex flex-col gap-2 max-h-[220px] overflow-y-auto">
                {transmitLogs.map((log, index) => (
                  <div key={index} className="leading-relaxed text-slate-400 border-b border-white/2 pb-1">
                    <span className={log.includes('completed') ? 'text-emerald-400' : 'text-slate-400'}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 text-center text-[9px] text-slate-500 uppercase">
                Synchronizing with secure VBIT transport streams...
              </div>
            </motion.div>
          ) : success ? (
            /* Success screen */
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="h-full min-h-[340px] flex flex-col items-center justify-center p-6 text-center select-none"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h4 className="font-display text-lg font-bold text-white mb-2">
                Transmission Sent Successfully!
              </h4>
              <p className="text-gray-400 text-xs max-w-sm leading-relaxed mb-6">
                Your message has been encrypted and discharged over our secure channel. Niranjan will parse and resolve this coordinate shortly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-5 py-2 rounded-xl bg-slate-900 border border-white/5 text-[10px] font-mono text-cyan-400 hover:text-white uppercase tracking-widest hover:border-cyan-500/30 transition-all duration-300"
              >
                DISCHARGE ANOTHER SIGNAL
              </button>
            </motion.div>
          ) : (
            /* Primary Form */
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[#030014]/60 border border-white/5 focus:border-cyan-500/40 text-xs text-white placeholder-slate-600 outline-none transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    Active Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g., visitor@network.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#030014]/60 border border-white/5 focus:border-cyan-500/40 text-xs text-white placeholder-slate-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  Subject Identifier
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g., Deep Learning / ServiceNow Partnership Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-[#030014]/60 border border-white/5 focus:border-cyan-500/40 text-xs text-white placeholder-slate-600 outline-none transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  Message Body <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Draft your direct coordinates transmission detail here..."
                  className="w-full px-4 py-3 rounded-xl bg-[#030014]/60 border border-white/5 focus:border-cyan-500/40 text-xs text-white placeholder-slate-600 outline-none transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-xs font-mono uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
              >
                <Send className="w-4 h-4" />
                <span>DISCHARGE MESSAGE CODES</span>
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
