import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA, Project } from '../types';
import { Github, ExternalLink, Terminal, Cpu, Lightbulb, CheckCircle2, X, Play, Video } from 'lucide-react';

export default function ProjectShowcase({ projects = PORTFOLIO_DATA.projects }: { projects?: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div id="projects-showcase-container" className="w-full">
      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {/* Advanced Interactive Core Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectInspector
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* Individual Project Card rendering */
interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: () => void;
  key?: any;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden glass-panel border border-white/5 flex flex-col h-[460px] cursor-pointer"
      onClick={onSelect}
    >
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-t from-violet-600/5 via-cyan-500/0 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-100" />

      {/* Card Image banner */}
      <div className="relative h-48 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent z-10" />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
        />
        {/* Absolute tags inside header card */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <span className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-cyan-500/30 text-cyan-400 font-mono text-[9px] uppercase tracking-wider">
            AI Core
          </span>
        </div>
      </div>

      {/* Content wrapper */}
      <div className="p-6 flex-1 flex flex-col justify-between z-20">
        <div>
          <h3 className="font-display text-lg font-bold text-white mb-2 tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mb-4">
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.slice(0, 4).map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full bg-slate-900/80 border border-white/5 text-[10px] text-violet-300 font-mono"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-2 py-0.5 rounded-full bg-slate-900/80 text-[10px] text-gray-500 font-mono">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Action button */}
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-white/10 group-hover:border-cyan-500/40 text-xs font-mono uppercase tracking-widest text-cyan-400 transition-all duration-300 hover:bg-cyan-500/10">
            <Terminal className="w-3.5 h-3.5" />
            <span>Inspect System</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* Simulated Deep Diagnostic Terminal for Projects */
interface ProjectInspectorProps {
  project: Project;
  onClose: () => void;
}

function ProjectInspector({ project, onClose }: ProjectInspectorProps) {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Tab control: default to 'demo' tab if video exists, otherwise 'diagnostic'
  const [inspectorTab, setInspectorTab] = useState<'demo' | 'diagnostic'>(
    project.video ? 'demo' : 'diagnostic'
  );

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/embed/') || url.includes('player.vimeo.com/')) return url;
    
    // Check for youtube link patterns
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/);
    if (ytMatch && ytMatch[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }
    
    // Check for vimeo simple links
    const vimeoMatch = url.match(/(?:vimeo\.com\/)([^&\s?]+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }
    
    return url;
  };

  // Load diagnostic simulation sequence spec based on selected project
  const getSimulationSequence = () => {
    if (project.id === 'airsense-ai') {
      return [
        'SYSTEM: Booting AirSense AI analytics engine...',
        'NETWORK: Establishing proxy handshake with global meteorological grid...',
        'STATUS: Port 443 secure. Retrieving PM2.5, NO2, and CO sensor feeds.',
        'SENSORS: Loaded 14 active spatial telemetry nodes around HYD metropolitan...',
        'GEMINI_API: Prompting local inference agent with prompt: "AQI safety breakdown"',
        'SYSTEM: Inference output received inside 241ms.',
        'ANALYTICS: Re-plotting coordinates: Leaflet bounding arrays updated.',
        'MODEL COMPLETE: System diagnostic: 100% functional. Dashboard online.'
      ];
    } else if (project.id === 'bone-fracture-dl') {
      return [
        'IMAGE_CORE: Initializing fracture classification pipeline...',
        'TENSORFLOW: Loading weights from file: /models/fracture_cnn_v3.h5...',
        'INPUT_STREAM: Reading radiograph image standard TIFF format (256x256x1)...',
        'PREPROCESS: Equalizing histogram contrast (CLAHE), applying Gaussian de-noise...',
        'FORWARD_PROP: Running 24-layer convolutional grid prediction...',
        'EPOCH DIAGNOSTIC: Validation Loss: 0.082 | Acc: 94.6%',
        'CONFIDENCE: Joint Fissure detected (Confidence Matrix: 96.42% probability)...',
        'DIAGNOSTIC COMPLETE: Radiography output compiled.'
      ];
    } else {
      return [
        'DATA_ENGINE: Connecting to relational MySQL storage client...',
        'SCHEMA: Querying historically logged AQI records (last 180 days)...',
        'FORECAST_MODEL: Launching ARIMA time-series predictive array...',
        'EPOCH_SPAN: Plotting 7-day meteorological forecast bounds...',
        'CHART_SYS: Re-mapping line graphs inside ChartJS rendering thread...',
        'QUERY_RESOLVED: 450 rows ingested inside 12ms. Forecasting complete.'
      ];
    }
  };

  const startDiagnostic = () => {
    if (isDiagnosticRunning) return;
    setIsDiagnosticRunning(true);
    setTerminalLogs([]);

    const sequence = getSimulationSequence();
    let index = 0;

    const interval = setInterval(() => {
      if (index < sequence.length) {
        setTerminalLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${sequence[index]}`]);
        index++;
      } else {
        clearInterval(interval);
        setIsDiagnosticRunning(false);
      }
    }, 600);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Handle escape lock
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/70 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-4xl rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Product Specifications */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 bg-slate-950/40">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest block mb-1">
                  CORE SPECIFICATIONS
                </span>
                <h2 className="font-display text-2xl font-bold text-white tracking-wide">
                  {project.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="md:hidden p-1 rounded-full bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-300 text-xs leading-relaxed mb-6">
              {project.description}
            </p>

            {/* Core Features list */}
            <div className="space-y-3 mb-6">
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">
                FUNCTIONAL MODULES
              </span>
              {project.features.map(feature => (
                <div key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-gray-300 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Tech details */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tags.map(tag => (
                <span key={tag} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/5 text-[10px] text-gray-400 font-mono">
                  {tag}
                </span>
              ))}
            </div>

            {/* External Redirect Action button */}
            <div className="flex gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 border border-white/5 hover:border-white/20 text-xs font-mono uppercase tracking-widest text-slate-300 transition-all duration-300 hover:text-white"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
              <button
                className="p-3 rounded-xl bg-slate-900 border border-white/5 hover:border-cyan-500/40 text-cyan-400 transition-all duration-300"
                title="View active build deployment"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Simulated Terminal console & Walkthroughs */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-slate-950">
          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setInspectorTab('demo')}
                className={`flex items-center gap-1.5 font-mono text-[10px] uppercase pb-1.5 border-b-2 transition-all ${
                  inspectorTab === 'demo'
                    ? 'border-cyan-400 text-cyan-400 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>DEMO MEDIA</span>
              </button>
              <button
                type="button"
                onClick={() => setInspectorTab('diagnostic')}
                className={`flex items-center gap-1.5 font-mono text-[10px] uppercase pb-1.5 border-b-2 transition-all ${
                  inspectorTab === 'diagnostic'
                    ? 'border-cyan-400 text-cyan-400 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>DIAGNOSTICS</span>
              </button>
            </div>

            {/* Close button Desktop-only */}
            <button
              onClick={onClose}
              className="hidden md:block p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Active Inspector Screen */}
          <div className="flex-1 flex flex-col justify-between min-h-[260px] max-h-[300px]">
            {inspectorTab === 'demo' ? (
              <div className="flex-1 flex flex-col justify-between h-full">
                {project.video ? (
                  <div className="w-full h-44 rounded-xl bg-[#030014] border border-white/5 overflow-hidden relative flex items-center justify-center">
                    {/* Check if video source is embedded URL or local data payload */}
                    {project.video.startsWith('data:video') || project.video.endsWith('.mp4') || project.video.endsWith('.webm') || project.video.endsWith('.mov') || (!project.video.includes('youtube.com') && !project.video.includes('youtu.be') && !project.video.includes('vimeo.com')) ? (
                      <video
                        src={project.video}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <iframe
                        src={getEmbedUrl(project.video)}
                        title={`${project.title} walk-through`}
                        className="absolute inset-0 w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                ) : (
                  <div className="w-full h-44 rounded-xl relative overflow-hidden group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-slate-950/60 text-center select-none">
                      <Play className="w-8 h-8 text-cyan-400 mb-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="font-mono text-[9px] uppercase text-cyan-400 block tracking-widest font-bold">Image Preview Active</span>
                      <span className="text-[9px] text-gray-500 mt-1 max-w-[220px]">Upload a short video walk-through or configuration file in the settings panel to preview demo loops here.</span>
                    </div>
                  </div>
                )}
                
                <div className="mt-4 p-3 bg-white/5 border border-white/5 rounded-xl text-[9px] text-slate-400 font-mono leading-relaxed">
                  <span className="text-cyan-400 font-bold block mb-0.5">MEDIA INFRASTRUCTURE STATUS:</span>
                  {project.video ? "Live Demo stream connected. Playback loops initiated." : "Banner graphic rendering active. Frame loaded."}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between h-full">
                <div className="flex-1 h-44 rounded-xl bg-[#030014] border border-white/5 p-4 font-mono text-[10px] text-slate-400 overflow-y-auto flex flex-col gap-2" ref={scrollRef}>
                  {terminalLogs.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                      <Cpu className="w-8 h-8 text-slate-600 mb-2 animate-pulse" />
                      <span className="text-[9px] uppercase tracking-wider text-slate-500">
                        Diagnostics core loaded
                      </span>
                      <span className="text-[9px] text-slate-600">
                        Request diagnostic cycle to extract telemetry
                      </span>
                    </div>
                  ) : (
                    terminalLogs.map((log, lIdx) => (
                      <div key={lIdx} className="leading-relaxed border-b border-white/2 pb-1 last:border-0">
                        <span className={log.includes('COMPLETE') || log.includes('COMPLETE') ? 'text-emerald-400' : log.includes('ERROR') ? 'text-rose-400' : 'text-slate-400'}>
                          {log}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                {/* Interactive Core Trigger */}
                <div className="mt-4">
                  <button
                    disabled={isDiagnosticRunning}
                    onClick={startDiagnostic}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-xs font-mono uppercase tracking-widest text-white shadow-lg transition-all duration-300 disabled:opacity-50 hover:opacity-90"
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span>{isDiagnosticRunning ? 'RETRIEVING TELEMETRY...' : 'RUN CORE DIAGNOSTICS'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
