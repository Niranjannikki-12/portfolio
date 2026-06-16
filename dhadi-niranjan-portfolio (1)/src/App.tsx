import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from './types';
import Background3D from './components/Background3D';
import { generateResumePDF } from './utils/resumeGenerator';
import ProfileImage from './components/ProfileImage';
import Loader3D from './components/Loader3D';
import SkillsGrid from './components/SkillsGrid';
import ProjectShowcase from './components/ProjectShowcase';
import EducationTimeline from './components/EducationTimeline';
import AchievementsAndCerts from './components/AchievementsAndCerts';
import ContactForm from './components/ContactForm';
import CoreConfigConsole from './components/CoreConfigConsole';
import {
  Github,
  Linkedin,
  Mail,
  Cpu,
  Layers,
  Award,
  BookOpen,
  Sparkles,
  ChevronRight,
  Download,
  ArrowDown,
  Globe,
  Terminal,
  ShieldAlert,
  Sliders
} from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [currentTime, setCurrentTime] = useState('');

  // Active dynamic portfolio configuration (localStorage backed)
  const [portfolioData, setPortfolioData] = useState(() => {
    try {
      const saved = localStorage.getItem('niranjan_portfolio_dynamic_data');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Robust fallback merge so any newly added structures (e.g. education, certifications, achievements) are backfilled if missing from cached local storage
          return {
            ...PORTFOLIO_DATA,
            ...parsed,
            profile: {
              ...PORTFOLIO_DATA.profile,
              ...(parsed.profile || {})
            },
            skills: parsed.skills || PORTFOLIO_DATA.skills,
            projects: parsed.projects || PORTFOLIO_DATA.projects,
            certifications: parsed.certifications || PORTFOLIO_DATA.certifications,
            education: parsed.education || PORTFOLIO_DATA.education,
            achievements: parsed.achievements || PORTFOLIO_DATA.achievements
          };
        } catch (e) {
          console.error('Failed parsing cached dynamic data', e);
        }
      }
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
    return PORTFOLIO_DATA;
  });

  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  const handleSaveData = (newData: any) => {
    setPortfolioData(newData);
    try {
      localStorage.setItem('niranjan_portfolio_dynamic_data', JSON.stringify(newData));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  };

  const handleResetData = () => {
    try {
      localStorage.removeItem('niranjan_portfolio_dynamic_data');
    } catch (e) {
      console.warn('Could not clear localStorage:', e);
    }
    setPortfolioData(PORTFOLIO_DATA);
  };

  // Live Clock tracking Hyderabad Timezone (matching portfolio user UTC+5:30 context)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setCurrentTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Monitor section scroll heights to sync Active Section Indicators
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'credentials', 'contact'];
      const scrollPosition = window.scrollY + 350;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper trigger to download resume
  const handleDownloadResume = () => {
    // Generate a beautiful, structured vector PDF using the dynamic local portfolio data state!
    generateResumePDF(portfolioData);
  };

  return (
    <div className="relative min-h-screen text-gray-200 overflow-x-hidden font-sans selection:bg-cyan-500/35 selection:text-white">
      {/* 1. Loading sequence overlay */}
      <Loader3D onComplete={() => setIsLoading(false)} />

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col min-h-screen"
          >
            {/* 3D Core Canvas Background */}
            <Background3D />

            {/* Custom glowing twilight blobs in back of segments */}
            <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-500 glowing-blob" />
            <div className="absolute top-[35%] right-[-10%] w-[450px] h-[450px] rounded-full bg-violet-600 glowing-blob" />
            <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] rounded-full bg-pink-500 glowing-blob" />

            {/* 2. Floating Navbar Bar */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-4xl rounded-full glass-panel border border-white/10 px-5 py-3 flex items-center justify-between shadow-2xl">
              {/* Logo / Monogram */}
              <a href="#home" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                  <span className="font-display font-bold text-xs text-white group-hover:scale-110 transition-transform">
                    {portfolioData.profile.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() || 'DN'}
                  </span>
                </div>
                <span className="font-display text-sm font-semibold tracking-wider text-white hidden sm:block">
                  {portfolioData.profile.name.split(' ')[0]} <span className="text-cyan-400 font-normal">{portfolioData.profile.name.split(' ').slice(1).join(' ') || ''}</span>
                </span>
              </a>

              {/* Jumper indices */}
              <div className="hidden md:flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                {[
                  { id: 'home', name: 'Home' },
                  { id: 'about', name: 'Identity' },
                  { id: 'skills', name: 'Skills' },
                  { id: 'projects', name: 'Projects' },
                  { id: 'education', name: 'Timeline' },
                  { id: 'contact', name: 'Signal' }
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`hover:text-cyan-400 transition-colors relative py-1 ${
                      activeSection === item.id ? 'text-cyan-400 font-semibold' : ''
                    }`}
                  >
                    <span>{item.name}</span>
                    {activeSection === item.id && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                ))}
              </div>

              {/* Action secure mail index */}
              <div className="flex items-center gap-2.5">
                {/* Time Indicator */}
                <div className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-950/40 border border-white/5 font-mono text-[10px] text-violet-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-1" />
                  <span>HYD Time: {currentTime || '00:00:00'}</span>
                </div>

                {/* Database Override console key */}
                <button
                  onClick={() => setIsConsoleOpen(true)}
                  className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 font-mono text-[10px] uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                  title="Database override console"
                >
                  <Sliders className="w-3 h-3 text-cyan-400" />
                  <span>Config Core</span>
                </button>

                <a
                  href="#contact"
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500/40 text-cyan-400 font-mono text-[10px] uppercase tracking-wider transition-all duration-300 shadow-[0_0_12px_rgba(6,182,212,0.1)]"
                >
                  Encrypt
                </a>
              </div>
            </nav>

            <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-32 space-y-32 pb-20">
              
              {/* 3. HERO SECTION */}
              <section id="home" className="min-h-[80vh] flex flex-col lg:flex-row items-center justify-between gap-12 pt-10 pb-6 relative">
                {/* Left side text columns */}
                <div className="flex-1 space-y-6 text-center lg:text-left">
                  <div className="space-y-2 select-none">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/60 border border-white/5 text-[10px] font-mono text-cyan-400 uppercase tracking-widest"
                    >
                      <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      <span>AI RESEARCH & SOFTWARE ARCHITECT</span>
                    </motion.div>
                    
                    <motion.h1
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] glow-text-cyan/10"
                    >
                      {portfolioData.profile.name.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-500 font-black">{portfolioData.profile.name.split(' ').slice(1).join(' ') || ''}</span>
                    </motion.h1>

                    <motion.h2
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="font-display text-lg sm:text-xl font-medium text-slate-300 tracking-wide"
                    >
                      {portfolioData.profile.title}
                    </motion.h2>
                  </div>

                  {/* Subtitles animated loops */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-wrap justify-center lg:justify-start gap-3 select-none"
                  >
                    {portfolioData.profile.subtitles.map((sub: string) => (
                      <span
                        key={sub}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-900/40 border border-white/5 font-mono text-xs text-violet-300 backdrop-blur-md"
                      >
                        {sub}
                      </span>
                    ))}
                  </motion.div>

                  {/* High level intro text */}
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-gray-400 text-sm max-w-xl leading-relaxed mx-auto lg:mx-0"
                  >
                    {portfolioData.profile.bio}
                  </motion.p>

                  {/* Action buttons */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
                  >
                    {/* Resume Download - WORKING */}
                    <button
                      onClick={handleDownloadResume}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-xs font-mono uppercase tracking-widest text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:brightness-110 active:scale-[0.98] transition-all duration-300"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume</span>
                    </button>

                    {/* Social profiles linking */}
                    <div className="flex gap-3 w-full sm:w-auto">
                      <a
                        href={portfolioData.profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 sm:flex-none p-3.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all flex justify-center items-center"
                        title="Explore GitHub Repositories"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a
                        href={portfolioData.profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 sm:flex-none p-3.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all flex justify-center items-center"
                        title="Connect on LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </motion.div>
                </div>

                {/* Right side portrait profile holder plus rotating spheres */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-1 flex items-center justify-center pt-8 lg:pt-0"
                >
                  <ProfileImage />
                </motion.div>
              </section>

              {/* Ambient stats strip */}
              <section className="py-8 border-y border-white/5 select-none bg-slate-950/25 rounded-3xl p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  {[
                    { label: 'ServiceNow Certs', value: `${portfolioData.certifications.filter((c: any) => c.status === 'Certified').length}`, unit: 'Credentials', icon: Award },
                    { label: 'Core AI projects', value: `${portfolioData.projects.length}`, unit: 'Active Grid', icon: Cpu },
                    { label: 'Primary College', value: 'VBIT', unit: 'VBITHYD CSE', icon: BookOpen },
                    { label: 'Core Skills', value: `${portfolioData.skills.length}+`, unit: 'Stack Modules', icon: Layers }
                  ].map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <div key={idx} className="space-y-1 group">
                        <div className="flex justify-center mb-1 text-cyan-400 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-display text-2xl font-black text-white leading-none">
                          {stat.value}
                        </h4>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                          {stat.label}
                        </p>
                        <p className="font-mono text-[9px] text-cyan-400/70">
                          {stat.unit}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. ABOUT SECTION */}
              <section id="about" className="space-y-12">
                {/* Section title */}
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-cyan-400 uppercase tracking-widest select-none">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>ENGINEERING ROOT IDENTITY</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Professional Core Purpose
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
                  {/* Career Objective box */}
                  <div className="lg:col-span-2 p-6 md:p-8 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-display text-lg font-bold text-white tracking-wide flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-cyan-400" />
                        Career Objective
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {portfolioData.profile.objective}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#030014]/60 border border-white/5 text-gray-400 text-xs leading-relaxed italic">
                      "I strive to push the computational boundaries of smart models and relational storage networks, refining software architectures to run faster, safer, and with perfect operational reliability."
                    </div>
                  </div>

                  {/* Passion Index Box */}
                  <div className="p-6 md:p-8 rounded-3xl glass-panel border border-white/10 flex flex-col justify-between space-y-6 bg-gradient-to-b from-slate-950/20 to-violet-950/20">
                    <div className="space-y-4">
                      <h3 className="font-display text-lg font-bold text-white tracking-wide flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-violet-400" />
                        Domain Passion
                      </h3>
                      <p className="text-gray-300 text-xs leading-relaxed">
                        Designing robust, functional pipelines and deep learning grids to resolve scientific indices—all wrapped in fast, accessible responsive web frames.
                      </p>
                    </div>

                    {/* Quick domain capsules */}
                    <div className="space-y-2 select-none">
                      {portfolioData.skills.slice(0, 4).map((item: any) => (
                        <div key={item.name} className="flex justify-between items-center px-3.5 py-2 rounded-xl bg-slate-950/80 border border-white/5">
                          <span className="font-mono text-[10px] text-gray-400">{item.name}</span>
                          <span className="font-mono text-[10px] text-cyan-400 font-semibold">{item.level}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. SKILLS SECTION */}
              <section id="skills" className="space-y-12">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-violet-400 uppercase tracking-widest select-none">
                    <Layers className="w-3.5 h-3.5 text-violet-400" />
                    <span>MODULAR STUDY LEVEL</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Technical Stack Overview
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
                </div>

                <SkillsGrid skills={portfolioData.skills} />
              </section>

              {/* 6. PROJECTS SECTION */}
              <section id="projects" className="space-y-12">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-cyan-400 uppercase tracking-widest select-none">
                    <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                    <span>COMPLETED ARCHITECTURES</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Interactive Project Case Studies
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
                </div>

                <ProjectShowcase projects={portfolioData.projects} />
              </section>

              {/* 7. CREDENTIALS AND ACTIONS */}
              <section id="credentials" className="space-y-12">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-violet-400 uppercase tracking-widest select-none">
                    <Award className="w-3.5 h-3.5 text-violet-400" />
                    <span>VETTED MILESTONES</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Certifications & Achievements
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
                </div>

                <AchievementsAndCerts certifications={portfolioData.certifications} achievements={portfolioData.achievements} />
              </section>

              {/* 8. EDUCATION TIMELINE */}
              <section id="education" className="space-y-12">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-cyan-400 uppercase tracking-widest select-none">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>ACADEMIC TRACK HISTORY</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Educational Timeline
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
                </div>

                <EducationTimeline education={portfolioData.education} />
              </section>

              {/* 9. CONTACT SECTION */}
              <section id="contact" className="space-y-12 pt-10">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/5 font-mono text-[10px] text-pink-400 uppercase tracking-widest select-none">
                    <Mail className="w-3.5 h-3.5 text-pink-400" />
                    <span>DISCHARGE TRANSMISSION</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
                    Secure Signal Communication
                  </h2>
                  <span className="w-12 h-1 bg-gradient-to-r from-violet-600 to-pink-500 rounded-full" />
                </div>

                <ContactForm />
              </section>

            </main>

            {/* 10. SYSTEM FOOTER */}
            <footer className="w-full bg-[#030014]/90 border-t border-white/5 py-10 mt-auto px-6 sm:px-8">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2 select-none">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center">
                      <span className="font-display font-black text-[9px] text-white">
                        {portfolioData.profile.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase() || 'DN'}
                      </span>
                    </div>
                    <span className="font-display text-xs font-semibold tracking-wider text-white">
                      {portfolioData.profile.name.split(' ')[0]} <span className="text-cyan-400 font-normal">{portfolioData.profile.name.split(' ').slice(1).join(' ') || ''}</span>
                    </span>
                  </div>
                  <p className="text-slate-500 font-mono text-[10px] select-none">
                    {portfolioData.profile.title}
                  </p>
                </div>

                {/* Micro watermark */}
                <div className="text-center font-mono text-[10px] text-slate-600 selection:bg-transparent">
                  <p>&copy; {new Date().getFullYear()} {portfolioData.profile.name}. All rights reserved.</p>
                  <p className="text-[9px] text-slate-700 mt-1 uppercase">
                    Designed with precision. Embedded in Cloud Run architectures.
                  </p>
                </div>

                {/* Secondary navigation indices */}
                <div className="flex gap-4 text-[10px] font-mono text-slate-400">
                  <a href="#home" className="hover:text-cyan-400">HOME</a>
                  <span className="text-slate-700">&bull;</span>
                  <a href="#about" className="hover:text-cyan-400">IDENTITY</a>
                  <span className="text-slate-700">&bull;</span>
                  <a href="#projects" className="hover:text-cyan-400">PROJECTS</a>
                </div>
              </div>
            </footer>

            {/* Quick Access Floating Live Config Override Key */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsConsoleOpen(true)}
              className="fixed bottom-6 right-6 z-40 bg-gradient-to-tr from-cyan-500 via-violet-600 to-pink-500 p-4 rounded-full border border-white/20 shadow-2xl flex items-center gap-2 text-white group"
              title="Identity & Portfolio Dynamic Live Editor Console"
            >
              <Sliders className="w-5 h-5 text-white" />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-mono text-[10px] uppercase tracking-widest font-bold hidden sm:inline-block">
                LIVE EDIT
              </span>
            </motion.button>

            {/* Dynamic Customizers Panel */}
            <CoreConfigConsole
              isOpen={isConsoleOpen}
              onClose={() => setIsConsoleOpen(false)}
              data={portfolioData}
              onSave={handleSaveData}
              onReset={handleResetData}
            />

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
