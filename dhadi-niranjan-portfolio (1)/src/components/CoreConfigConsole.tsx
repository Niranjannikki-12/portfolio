import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sliders,
  User,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  FileJson,
  Upload,
  Cpu,
  GraduationCap,
  Award,
  Terminal,
  Heading,
  Briefcase,
  Layers,
  Sparkles,
  Link2,
  Mail,
  CheckCircle2,
  FileDown
} from 'lucide-react';
import { Skill, Project, Certification, Education, Achievement } from '../types';

interface CoreConfigConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  onSave: (newData: any) => void;
  onReset: () => void;
}

export default function CoreConfigConsole({
  isOpen,
  onClose,
  data,
  onSave,
  onReset
}: CoreConfigConsoleProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'skills' | 'projects' | 'education' | 'credentials' | 'io'>('profile');
  const [localData, setLocalData] = useState<any>(JSON.parse(JSON.stringify(data)));
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Skills interactive states
  const [newSkill, setNewSkill] = useState<Partial<Skill>>({
    name: '',
    level: 80,
    category: 'programming'
  });

  // Projects interactive states
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    tags: [],
    features: [],
    link: '#',
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
    video: ''
  });
  const [newProjectTag, setNewProjectTag] = useState('');
  const [newProjectFeature, setNewProjectFeature] = useState('');

  const [projectImageMode, setProjectImageMode] = useState<'url' | 'upload'>('url');
  const [projectVideoMode, setProjectVideoMode] = useState<'url' | 'upload'>('url');

  const handleProjectImageUpload = (file: File) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      alert("Selected image is too large! Please keep image sizes under 8MB to ensure smooth local configuration caching.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setNewProject((prev) => ({ ...prev, image: event.target!.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProjectVideoUpload = (file: File) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      alert("Selected video exceeds the 15MB size limit! For high quality or longer demo walkthroughs, please paste a public URL or an in-line media source link instead.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setNewProject((prev) => ({ ...prev, video: event.target!.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Certifications interactive states
  const [newCert, setNewCert] = useState<Partial<Certification>>({
    name: '',
    issuer: '',
    date: new Date().getFullYear().toString(),
    id: 'NOW-',
    status: 'Certified',
    link: ''
  });
  const [editingCertName, setEditingCertName] = useState<string | null>(null);

  // Achievements interactive states
  const [newAch, setNewAch] = useState<Partial<Achievement>>({
    title: '',
    description: '',
    icon: 'Sparkles'
  });
  const [editingAchTitle, setEditingAchTitle] = useState<string | null>(null);

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // Keep state synced with outer changes
  React.useEffect(() => {
    setLocalData(JSON.parse(JSON.stringify(data)));
  }, [data]);

  const handleFieldChange = (section: string, field: string, value: any) => {
    setLocalData((prev: any) => {
      const copy = { ...prev };
      if (section === 'profile') {
        copy.profile = { ...copy.profile, [field]: value };
      } else {
        copy[section] = value;
      }
      return copy;
    });
  };

  const handleSubtitleChange = (index: number, val: string) => {
    const updated = [...localData.profile.subtitles];
    updated[index] = val;
    handleFieldChange('profile', 'subtitles', updated);
  };

  const addSubtitle = () => {
    const updated = [...localData.profile.subtitles, 'New Focus Area'];
    handleFieldChange('profile', 'subtitles', updated);
  };

  const removeSubtitle = (index: number) => {
    const updated = localData.profile.subtitles.filter((_: any, i: number) => i !== index);
    handleFieldChange('profile', 'subtitles', updated);
  };

  // Skill Add / Delete handlers
  const handleAddSkill = () => {
    if (!newSkill.name) return;
    const updated = [...localData.skills, { ...newSkill } as Skill];
    handleFieldChange('skills', 'skills', updated);
    setNewSkill({ name: '', level: 80, category: 'programming' });
  };

  const handleDeleteSkill = (skillName: string) => {
    const updated = localData.skills.filter((s: Skill) => s.name !== skillName);
    handleFieldChange('skills', 'skills', updated);
  };

  const handleSkillLevelChange = (skillName: string, newLevel: number) => {
    const updated = localData.skills.map((s: Skill) => {
      if (s.name === skillName) {
        return { ...s, level: newLevel };
      }
      return s;
    });
    handleFieldChange('skills', 'skills', updated);
  };

  // Projects Add / Delete / Edit handlers
  const handleAddProject = () => {
    if (!newProject.title) return;
    const generatedId = editingProjectId || newProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    let updated;
    if (editingProjectId) {
      updated = localData.projects.map((p: Project) => 
        p.id === editingProjectId 
          ? { 
              ...p, 
              ...newProject, 
              id: editingProjectId,
              tags: newProject.tags || [],
              features: newProject.features || []
            } 
          : p
      );
    } else {
      updated = [
        ...localData.projects,
        {
          ...newProject,
          id: generatedId,
          tags: newProject.tags || [],
          features: newProject.features || []
        } as Project
      ];
    }

    handleFieldChange('projects', 'projects', updated);
    setNewProject({
      title: '',
      description: '',
      tags: [],
      features: [],
      link: '#',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
      video: ''
    });
    setEditingProjectId(null);
  };

  const handleDeleteProject = (projectId: string) => {
    const updated = localData.projects.filter((p: Project) => p.id !== projectId);
    handleFieldChange('projects', 'projects', updated);
    if (editingProjectId === projectId) {
      setEditingProjectId(null);
    }
  };

  const handleStartEditProject = (proj: Project) => {
    setNewProject({ ...proj });
    setEditingProjectId(proj.id);
    setProjectImageMode(proj.image?.startsWith('data:') ? 'upload' : 'url');
    setProjectVideoMode(proj.video?.startsWith('data:') ? 'upload' : 'url');
  };

  const handleCancelEditProject = () => {
    setNewProject({
      title: '',
      description: '',
      tags: [],
      features: [],
      link: '#',
      github: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
      video: ''
    });
    setEditingProjectId(null);
  };

  const addProjectTag = () => {
    if (!newProjectTag) return;
    setNewProject((prev) => ({
      ...prev,
      tags: [...(prev.tags || []), newProjectTag]
    }));
    setNewProjectTag('');
  };

  const removeProjectTag = (tag: string) => {
    setNewProject((prev) => ({
      ...prev,
      tags: (prev.tags || []).filter((t) => t !== tag)
    }));
  };

  const addProjectFeature = () => {
    if (!newProjectFeature) return;
    setNewProject((prev) => ({
      ...prev,
      features: [...(prev.features || []), newProjectFeature]
    }));
    setNewProjectFeature('');
  };

  const removeProjectFeature = (idx: number) => {
    setNewProject((prev) => ({
      ...prev,
      features: (prev.features || []).filter((_, i) => i !== idx)
    }));
  };

  // Education Timeline handlers
  const handleEducationChange = (index: number, field: keyof Education, value: string) => {
    const updated = [...(localData.education || [])];
    updated[index] = { ...updated[index], [field]: value };
    handleFieldChange('education', 'education', updated);
  };

  const handleAddEducation = () => {
    const newNode: Education = {
      degree: 'B.Tech Specialization Degree',
      institution: 'Institution name',
      period: '2023 - 2027',
      gpa: '8.5 CGPA',
      description: 'Acquired foundational knowledge...'
    };
    const updated = [...(localData.education || []), newNode];
    handleFieldChange('education', 'education', updated);
  };

  const handleDeleteEducation = (index: number) => {
    const updated = (localData.education || []).filter((_: any, i: number) => i !== index);
    handleFieldChange('education', 'education', updated);
  };

  // Certifications Add / Delete / Edit handlers
  const handleAddCert = () => {
    if (!newCert.name) return;
    
    let updated;
    if (editingCertName) {
      updated = localData.certifications.map((c: Certification) => 
        c.name === editingCertName ? { ...c, ...newCert } : c
      );
    } else {
      updated = [...localData.certifications, { ...newCert } as Certification];
    }
    
    handleFieldChange('certifications', 'certifications', updated);
    setNewCert({
      name: '',
      issuer: '',
      date: new Date().getFullYear().toString(),
      id: 'NOW-',
      status: 'Certified',
      link: ''
    });
    setEditingCertName(null);
  };

  const handleDeleteCert = (certName: string) => {
    const updated = localData.certifications.filter((c: Certification) => c.name !== certName);
    handleFieldChange('certifications', 'certifications', updated);
    if (editingCertName === certName) {
      setEditingCertName(null);
    }
  };

  const handleStartEditCert = (cert: Certification) => {
    setNewCert({ ...cert });
    setEditingCertName(cert.name);
  };

  const handleCancelEditCert = () => {
    setNewCert({
      name: '',
      issuer: '',
      date: new Date().getFullYear().toString(),
      id: 'NOW-',
      status: 'Certified',
      link: ''
    });
    setEditingCertName(null);
  };

  // Achievements Add / Delete / Edit handlers
  const handleAddAchievement = () => {
    if (!newAch.title) return;
    
    let updated;
    const currentAchs = localData.achievements || [];
    if (editingAchTitle) {
      updated = currentAchs.map((a: Achievement) => 
        a.title === editingAchTitle ? { ...a, ...newAch } : a
      );
    } else {
      updated = [...currentAchs, { ...newAch } as Achievement];
    }

    handleFieldChange('achievements', 'achievements', updated);
    setNewAch({
      title: '',
      description: '',
      icon: 'Sparkles'
    });
    setEditingAchTitle(null);
  };

  const handleDeleteAchievement = (title: string) => {
    const updated = (localData.achievements || []).filter((a: Achievement) => a.title !== title);
    handleFieldChange('achievements', 'achievements', updated);
    if (editingAchTitle === title) {
      setEditingAchTitle(null);
    }
  };

  const handleStartEditAchievement = (ach: Achievement) => {
    setNewAch({ ...ach });
    setEditingAchTitle(ach.title);
  };

  const handleCancelEditAchievement = () => {
    setNewAch({
      title: '',
      description: '',
      icon: 'Sparkles'
    });
    setEditingAchTitle(null);
  };

  // Actions
  const handleUpdateDatabaseAndClose = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      onSave(localData);
      setSaveStatus('saved');
      setTimeout(() => {
        setSaveStatus('idle');
        onClose();
      }, 800);
    }, 600);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(localData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'niranjan_custom_portfolio_state.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileReader = new FileReader();
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.profile && parsed.skills && parsed.projects) {
          setLocalData(parsed);
          alert('Config Structure successfully loaded and fully parsed into layout state! Click "Save Configuration" at the bottom to write database.');
        } else {
          alert('Error: Loaded JSON structure is not matching the standard portfolio schema standard.');
        }
      } catch (err) {
        alert('Invalid JSON File structure.');
      }
    };
    fileReader.readAsText(files[0]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Console Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-2xl h-full bg-[#030014]/95 border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden z-10 font-sans"
          >
            {/* Top Cyan Status bar indicator */}
            <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-violet-600 to-pink-500" />

            {/* Header Column */}
            <div className="p-6 border-b border-white/5 bg-slate-950/50 flex justify-between items-center select-none">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-cyan-400 animate-pulse" />
                <div>
                  <h2 className="font-display text-sm font-black tracking-widest text-white uppercase flex items-center gap-1.5">
                    <span>COFFEE_GRID_ADMINISTRATOR.EXE</span>
                  </h2>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">
                    Live Override Active &bull; VBIT CSE Database Console
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Tabs bar */}
            <div className="flex bg-slate-950/20 border-b border-white/5 px-2 py-1 overflow-x-auto select-none no-scrollbar">
              {[
                { id: 'profile', label: 'Identity', icon: User },
                { id: 'skills', label: 'Skills Grid', icon: Cpu },
                { id: 'projects', label: 'Projects', icon: Terminal },
                { id: 'education', label: 'Education & CGPA', icon: GraduationCap },
                { id: 'credentials', label: 'Credentials', icon: Award },
                { id: 'io', label: 'Database Backup', icon: FileJson }
              ].map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-[10px] uppercase tracking-wider transition-all duration-300 flex-shrink-0 ${
                      isSelected
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic scroll content area with forms */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Profile Config */}
              {activeTab === 'profile' && (
                <div className="space-y-5">
                  <div className="space-y-1 select-none">
                    <span className="font-mono text-[9px] text-cyan-400 font-semibold block uppercase">IDENTITY CARD DETAILS</span>
                    <h3 className="font-display text-white text-base font-bold">Personal core metadata</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Primary Name</label>
                      <input
                        type="text"
                        value={localData.profile.name}
                        onChange={(e) => handleFieldChange('profile', 'name', e.target.value)}
                        className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Sub Title Description</label>
                      <input
                        type="text"
                        value={localData.profile.title}
                        onChange={(e) => handleFieldChange('profile', 'title', e.target.value)}
                        className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subtitles (focus values list) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center select-none">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Dynamic Typing Focus areas</label>
                      <button
                        onClick={addSubtitle}
                        className="flex items-center gap-1.5 text-[9px] font-mono text-cyan-400 hover:text-cyan-300"
                      >
                        <Plus className="w-3.5 h-3.5" /> ADD AREA
                      </button>
                    </div>

                    <div className="space-y-2">
                      {localData.profile.subtitles.map((sub: string, index: number) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="text"
                            value={sub}
                            onChange={(e) => handleSubtitleChange(index, e.target.value)}
                            className="flex-1 bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                          />
                          <button
                            onClick={() => removeSubtitle(index)}
                            className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact social media URLs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Contact Email address</label>
                      <input
                        type="email"
                        value={localData.profile.email}
                        onChange={(e) => handleFieldChange('profile', 'email', e.target.value)}
                        className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">GitHub Profile Link</label>
                      <input
                        type="text"
                        value={localData.profile.github}
                        onChange={(e) => handleFieldChange('profile', 'github', e.target.value)}
                        className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>

                    <div className="col-span-1 sm:col-span-2 space-y-1.5">
                      <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">LinkedIn Profile URL</label>
                      <input
                        type="text"
                        value={localData.profile.linkedin}
                        onChange={(e) => handleFieldChange('profile', 'linkedin', e.target.value)}
                        className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Objective and Bio */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Career Objective Phrase</label>
                    <textarea
                      rows={3}
                      value={localData.profile.objective}
                      onChange={(e) => handleFieldChange('profile', 'objective', e.target.value)}
                      className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors leading-relaxed"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[10px] text-slate-400 uppercase font-semibold">Biography (About block)</label>
                    <textarea
                      rows={3}
                      value={localData.profile.bio}
                      onChange={(e) => handleFieldChange('profile', 'bio', e.target.value)}
                      className="w-full bg-[#05021a] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500 transition-colors leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* Skills Editor */}
              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <div className="space-y-1 select-none">
                    <span className="font-mono text-[9px] text-violet-400 font-semibold block uppercase">MODULATED STUDY GAUGES</span>
                    <h3 className="font-display text-white text-base font-bold">Manage core technical stacked units</h3>
                  </div>

                  {/* Form to insert skills */}
                  <div className="p-4 rounded-2xl bg-slate-950/40 border border-white/5 space-y-4">
                    <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase select-none">Register New Technical Unit</span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-mono text-[8px] text-slate-500 uppercase">Skill Name</label>
                        <input
                          type="text"
                          placeholder="e.g. PyTorch"
                          value={newSkill.name}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-mono text-[8px] text-slate-500 uppercase">Classification Group</label>
                        <select
                          value={newSkill.category}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, category: e.target.value as any }))}
                          className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
                        >
                          <option value="programming">Programming Language</option>
                          <option value="webDev">Web Development & Stack</option>
                          <option value="database">Database & Relational Systems</option>
                          <option value="tools">Dev Team Tools & ITSM</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between text-[8px] font-mono text-slate-500">
                          <span>PROFICIENCY LEVEL</span>
                          <span className="text-cyan-400 font-bold">{newSkill.level}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={newSkill.level}
                          onChange={(e) => setNewSkill(prev => ({ ...prev, level: parseInt(e.target.value) }))}
                          className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={handleAddSkill}
                        className="px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 text-xs font-mono uppercase font-bold tracking-widest flex items-center gap-1 mt-3"
                      >
                        <Plus className="w-4 h-4" /> ADD
                      </button>
                    </div>
                  </div>

                  {/* Skills lists by category grouping */}
                  <div className="space-y-4">
                    {['programming', 'webDev', 'database', 'tools'].map((cat) => {
                      const filtered = localData.skills.filter((s: Skill) => s.category === cat);
                      if (filtered.length === 0) return null;
                      return (
                        <div key={cat} className="space-y-2">
                          <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block select-none">
                            {cat === 'programming' ? 'Core Code Languages' : cat === 'webDev' ? 'Frontend & Servers' : cat === 'database' ? 'Structured Databases' : 'ITSM / Dev Tools'}
                          </span>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {filtered.map((skill: Skill) => (
                              <div
                                key={skill.name}
                                className="p-3.5 rounded-xl bg-slate-950/20 border border-white/5 flex flex-col justify-between"
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-white text-xs font-bold leading-none">{skill.name}</span>
                                  <button
                                    onClick={() => handleDeleteSkill(skill.name)}
                                    className="p-1 rounded bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400"
                                    title="Exclude technical unit"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex justify-between text-[8px] font-mono text-slate-400">
                                    <span>Gauged Status</span>
                                    <span>{skill.level}%</span>
                                  </div>
                                  <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={skill.level}
                                    onChange={(e) => handleSkillLevelChange(skill.name, parseInt(e.target.value))}
                                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Projects Editor */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="space-y-1 select-none">
                    <span className="font-mono text-[9px] text-cyan-400 font-semibold block uppercase">COMPLETED PIPELINES</span>
                    <h3 className="font-display text-white text-base font-bold">Interactive project parameters</h3>
                  </div>

                  {/* Add project panel */}
                  <div className="p-4 rounded-2xl bg-slate-950/40 border border-cyan-500/10 space-y-4">
                    <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase select-none">
                      {editingProjectId ? `Edit Project Capsule: "${newProject.title}"` : 'Deploy New Project Capsule'}
                    </span>

                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Project Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Cardio AI Prediction"
                            value={newProject.title}
                            onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Project Banner Graphic */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <label className="font-mono text-[8px] text-slate-500 uppercase">Project Banner Graphic</label>
                            <div className="flex bg-slate-900 rounded p-0.5 text-[8.5px] font-mono">
                              <button
                                type="button"
                                onClick={() => setProjectImageMode('url')}
                                className={`px-1.5 py-0.5 rounded ${projectImageMode === 'url' ? 'bg-cyan-500/10 text-cyan-400 font-bold' : 'text-slate-400'}`}
                              >
                                URL
                              </button>
                              <button
                                type="button"
                                onClick={() => setProjectImageMode('upload')}
                                className={`px-1.5 py-0.5 rounded ${projectImageMode === 'upload' ? 'bg-cyan-500/10 text-cyan-400 font-bold' : 'text-slate-400'}`}
                              >
                                SELECT
                              </button>
                            </div>
                          </div>
                          {projectImageMode === 'url' ? (
                            <input
                              type="text"
                              placeholder="https://images.unsplash..."
                              value={newProject.image}
                              onChange={(e) => setNewProject(prev => ({ ...prev, image: e.target.value }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                            />
                          ) : (
                            <div className="relative flex items-center justify-center border border-dashed border-white/10 hover:border-cyan-500/35 rounded-lg py-2 px-3 bg-[#030014] text-center cursor-pointer transition-colors group">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleProjectImageUpload(file);
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              />
                              <Upload className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 mr-2" />
                              <span className="text-[10px] text-slate-400 truncate group-hover:text-cyan-400">
                                {newProject.image?.startsWith('data:image') ? '✓ Graphic Attached (Local file)' : 'Select dynamic banner picture'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-mono text-[8px] text-slate-500 uppercase">Direct Description Summary</label>
                        <textarea
                          rows={2}
                          placeholder="A high-fidelity classification system resolving cardiac signals..."
                          value={newProject.description}
                          onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                          className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none leading-relaxed"
                        />
                      </div>

                      {/* Demo Video Walkthrough */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Demo Video walkthrough (Optional)</label>
                          <div className="flex bg-slate-900 rounded p-0.5 text-[8.5px] font-mono">
                            <button
                              type="button"
                              onClick={() => setProjectVideoMode('url')}
                              className={`px-1.5 py-0.5 rounded ${projectVideoMode === 'url' ? 'bg-cyan-500/10 text-cyan-400 font-bold' : 'text-slate-400'}`}
                            >
                              URL
                            </button>
                            <button
                              type="button"
                              onClick={() => setProjectVideoMode('upload')}
                              className={`px-1.5 py-0.5 rounded ${projectVideoMode === 'upload' ? 'bg-cyan-500/10 text-cyan-400 font-bold' : 'text-slate-400'}`}
                            >
                              UPLOAD MP4
                            </button>
                          </div>
                        </div>
                        {projectVideoMode === 'url' ? (
                          <input
                            type="text"
                            placeholder="e.g. https://www.w3schools.com/html/mov_bbb.mp4 or YouTube URL"
                            value={newProject.video || ''}
                            onChange={(e) => setNewProject(prev => ({ ...prev, video: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                        ) : (
                          <div className="relative flex items-center justify-center border border-dashed border-white/10 hover:border-cyan-500/35 rounded-lg py-2.5 px-3 bg-[#030014] text-center cursor-pointer transition-colors group">
                            <input
                              type="file"
                              accept="video/*"
                              onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleProjectVideoUpload(file);
                                }}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <Upload className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 mr-2" />
                            <span className="text-[10px] text-slate-400 truncate group-hover:text-cyan-400">
                              {newProject.video?.startsWith('data:video') ? '✓ MP4 Demo Attached (Local file)' : 'Select short demo video (under 15MB)'}
                            </span>
                          </div>
                        )}
                        {newProject.video && (
                          <div className="flex justify-between items-center text-[8px] font-mono text-cyan-400 bg-cyan-950/20 px-2 py-1 rounded">
                            <span className="truncate">Attached Source: {newProject.video.length > 50 ? `${newProject.video.substring(0, 47)}...` : newProject.video}</span>
                            <button type="button" onClick={() => setNewProject(p => ({ ...p, video: '' }))} className="text-rose-400 hover:text-rose-300 uppercase font-black font-sans ml-2">&times; REMOVE</button>
                          </div>
                        )}
                      </div>

                      {/* Tags list */}
                      <div className="space-y-2">
                        <label className="font-mono text-[8px] text-slate-500 uppercase block">Framework Technology Tags</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. PyTorch"
                            value={newProjectTag}
                            onChange={(e) => setNewProjectTag(e.target.value)}
                            className="flex-1 bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                          <button
                            onClick={addProjectTag}
                            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white text-mono"
                          >
                            PUSH
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {newProject.tags?.map(tag => (
                            <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-500/20 text-[9px] text-cyan-400 font-mono">
                              <span>{tag}</span>
                              <button onClick={() => removeProjectTag(tag)} className="hover:text-rose-400 font-sans font-bold">&times;</button>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features Bullet Manager */}
                      <div className="space-y-2">
                        <label className="font-mono text-[8px] text-slate-500 uppercase block">Key Operational Bullet Features</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Spatial density prediction grid showing health points"
                            value={newProjectFeature}
                            onChange={(e) => setNewProjectFeature(e.target.value)}
                            className="flex-1 bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                          <button
                            onClick={addProjectFeature}
                            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white text-mono"
                          >
                            PUSH
                          </button>
                        </div>
                        <div className="space-y-1.5">
                          {newProject.features?.map((ft, fIdx) => (
                            <div key={fIdx} className="flex gap-2 justify-between items-center p-2 rounded bg-[#030014] border border-white/5 text-[10px] text-gray-300">
                              <span className="leading-snug flex-1">{ft}</span>
                              <button onClick={() => removeProjectFeature(fIdx)} className="text-rose-400 hover:text-rose-300 font-mono font-bold">&times;</button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Source GitHub Link</label>
                          <input
                            type="text"
                            value={newProject.github}
                            onChange={(e) => setNewProject(prev => ({ ...prev, github: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Production Deploy Link</label>
                          <input
                            type="text"
                            value={newProject.link}
                            onChange={(e) => setNewProject(prev => ({ ...prev, link: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 mt-4">
                        {editingProjectId && (
                          <button
                            type="button"
                            onClick={handleCancelEditProject}
                            className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-widest transition-colors"
                          >
                            Cancel Edit
                          </button>
                        )}
                        <button
                          onClick={handleAddProject}
                          className="flex-1 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 text-xs font-mono uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 transition-all"
                        >
                          {editingProjectId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                          <span>{editingProjectId ? 'Save Changes' : 'COMPLY CAPSULE'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Existing projects list */}
                  <div className="space-y-3">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block select-none">Active Project Roster</span>

                    <div className="space-y-3.5">
                      {localData.projects.map((proj: Project) => (
                        <div key={proj.id} className="p-4 rounded-2xl bg-slate-950/20 border border-white/5 flex gap-4 justify-between items-start">
                          <div className="flex-1 space-y-1">
                            <h4 className="text-sm font-bold text-white tracking-wide">{proj.title}</h4>
                            <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{proj.description}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {proj.tags.map(t => (
                                <span key={t} className="px-1.5 py-0.5 rounded bg-slate-900 border border-white/5 text-[8px] text-slate-400 font-mono">{t}</span>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {proj.image?.startsWith('data:') && (
                                <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[8px] text-emerald-400 font-mono uppercase tracking-wider">
                                  ✓ Custom Image Loaded
                                </span>
                              )}
                              {proj.video && (
                                <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[8px] text-cyan-400 font-mono uppercase tracking-wider">
                                  📹 Demo Video Attached
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 flex-shrink-0 self-center">
                            <button
                              onClick={() => handleStartEditProject(proj)}
                              className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                              title="Edit project parameters"
                            >
                              <Sliders className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(proj.id)}
                              className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 flex-shrink-0"
                              title="Discard project"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Education Timeline tab */}
              {activeTab === 'education' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center bg-slate-900/40 p-3.5 rounded-2xl border border-white/5">
                    <div className="space-y-0.5 select-none text-left">
                      <span className="font-mono text-[9px] text-violet-400 font-semibold block uppercase">ACADEMIC TIMELINE CORRIDOR</span>
                      <h3 className="font-display text-white text-sm font-bold">Class study coordinates & grading</h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddEducation}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 hover:bg-cyan-500/25 text-cyan-400 font-mono text-[9px] uppercase tracking-wider font-bold flex items-center gap-1 transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" /> ADD NODE
                    </button>
                  </div>

                  <div className="space-y-6">
                    {(localData.education || []).map((edu: Education, index: number) => (
                      <div key={index} className="p-4 rounded-2xl bg-slate-950/40 border border-white/5 space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] text-cyan-400 font-bold block uppercase select-none">Academic Node #{index + 1}</span>
                          {(localData.education || []).length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDeleteEducation(index)}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 font-mono text-[9px] uppercase font-bold tracking-wider transition-all flex items-center gap-1"
                              title="Discard academic node"
                            >
                              <Trash2 className="w-3 h-3" /> Discard
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] text-slate-400 uppercase">Degree Title</label>
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] text-slate-400 uppercase">Learning Institution</label>
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] text-slate-400 uppercase">Graduation Interval</label>
                            <input
                              type="text"
                              value={edu.period}
                              onChange={(e) => handleEducationChange(index, 'period', e.target.value)}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-mono text-[9px] text-slate-400 uppercase">Acquired CGPA Grade</label>
                            <input
                              type="text"
                              value={edu.gpa}
                              onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="font-mono text-[9px] text-slate-400 uppercase">Narrative Syllabus focus</label>
                          <textarea
                            rows={3}
                            value={edu.description}
                            onChange={(e) => handleEducationChange(index, 'description', e.target.value)}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white leading-relaxed"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Credentials & Milestones */}
              {activeTab === 'credentials' && (
                <div className="space-y-8 max-h-[70vh] overflow-y-auto pr-2 no-scrollbar">
                  <div className="space-y-4">
                    <div className="space-y-1 select-none">
                      <span className="font-mono text-[9px] text-cyan-400 font-semibold block uppercase">VETTED MILESTONES</span>
                      <h3 className="font-display text-white text-base font-bold">ServiceNow, AWS & other credentials</h3>
                    </div>

                    {/* Add Cert Panel */}
                    <div className="p-4 rounded-2xl bg-slate-950/40 border border-cyan-500/10 space-y-4">
                      <span className="font-mono text-[10px] text-cyan-400 font-bold block uppercase select-none">
                        {editingCertName ? `Edit Verified Credential: "${newCert.name}"` : 'Deploy New Verified Credential'}
                      </span>

                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="font-mono text-[8px] text-slate-500 uppercase">Certification Name</label>
                            <input
                              type="text"
                              placeholder="e.g. AWS Cloud Practitioner"
                              value={newCert.name}
                              onChange={(e) => setNewCert(prev => ({ ...prev, name: e.target.value }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-mono text-[8px] text-slate-500 uppercase">Issuer Board</label>
                            <input
                              type="text"
                              placeholder="e.g. Amazon Web Services"
                              value={newCert.issuer}
                              onChange={(e) => setNewCert(prev => ({ ...prev, issuer: e.target.value }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label className="font-mono text-[8px] text-slate-500 uppercase">Date Issued</label>
                            <input
                              type="text"
                              placeholder="e.g. 2026"
                              value={newCert.date}
                              onChange={(e) => setNewCert(prev => ({ ...prev, date: e.target.value }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-mono text-[8px] text-slate-500 uppercase">Verification ID</label>
                            <input
                              type="text"
                              placeholder="e.g. AWS-14920"
                              value={newCert.id}
                              onChange={(e) => setNewCert(prev => ({ ...prev, id: e.target.value }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                            />
                          </div>

                          <div className="col-span-2 sm:col-span-1 space-y-1">
                            <label className="font-mono text-[8px] text-slate-500 uppercase font-semibold">Verify Status</label>
                            <select
                              value={newCert.status}
                              onChange={(e) => setNewCert(prev => ({ ...prev, status: e.target.value as any }))}
                              className="w-full bg-[#030014] border border-white/10 rounded-lg p-2 text-xs text-slate-300"
                            >
                              <option value="Certified">Certified</option>
                              <option value="In Progress">In Progress</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Verification Link URL</label>
                          <input
                            type="text"
                            placeholder="https://credly.com/..."
                            value={newCert.link}
                            onChange={(e) => setNewCert(prev => ({ ...prev, link: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                          />
                        </div>

                        <div className="flex gap-3">
                          {editingCertName && (
                            <button
                              type="button"
                              onClick={handleCancelEditCert}
                              className="flex-1 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider"
                            >
                              Cancel Edit
                            </button>
                          )}
                          <button
                            onClick={handleAddCert}
                            className="flex-1 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 text-xs font-mono uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 transition-all"
                          >
                            {editingCertName ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            <span>{editingCertName ? 'Save Changes' : 'ATTEST CREDENTIAL'}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* List of certs */}
                    <div className="space-y-3">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block select-none">Attested Credentials List</span>

                      <div className="space-y-3">
                        {localData.certifications.map((c: Certification) => (
                          <div key={c.name} className="p-3.5 rounded-xl bg-slate-950/20 border border-white/5 flex justify-between items-center gap-4">
                            <div className="flex-1 text-left">
                              <h4 className="text-white text-xs font-bold leading-snug">{c.name}</h4>
                              <p className="text-slate-400 font-mono text-[8px] mt-1">ISSUER: {c.issuer} &bull; DATE: {c.date}</p>
                            </div>
                            <div className="flex gap-1.5 flex-shrink-0">
                              <button
                                onClick={() => handleStartEditCert(c)}
                                className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 transition-colors"
                                title="Edit certification"
                              >
                                <Sliders className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteCert(c.name)}
                                className="p-2 rounded bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400"
                                title="Discard credential card"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Achievements and Laurels section */}
                  <div className="pt-6 border-t border-white/5 space-y-4">
                    <div className="space-y-1 select-none">
                      <span className="font-mono text-[9px] text-pink-400 font-semibold block uppercase">LAURELS & RECOGNITIONS</span>
                      <h3 className="font-display text-white text-base font-bold">Manage personal & competitive achievements</h3>
                    </div>

                    {/* Add/Edit Achievement Panel */}
                    <div className="p-4 rounded-2xl bg-slate-950/40 border border-pink-500/10 space-y-4">
                      <span className="font-mono text-[10px] text-pink-400 font-bold block uppercase select-none">
                        {editingAchTitle ? `Edit Achievement: "${newAch.title}"` : 'Record New Achievement / Award'}
                      </span>

                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Achievement Title / Prize</label>
                          <input
                            type="text"
                            placeholder="e.g. Winner of Smart India Hackathon"
                            value={newAch.title}
                            onChange={(e) => setNewAch(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[8px] text-slate-500 uppercase">Laurel Context Description</label>
                          <textarea
                            rows={2}
                            placeholder="e.g. Led a team of 6 coder units to solve waste management telemetry using React..."
                            value={newAch.description}
                            onChange={(e) => setNewAch(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full bg-[#030014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white leading-relaxed"
                          />
                        </div>

                        <div className="flex gap-3">
                          {editingAchTitle && (
                            <button
                              type="button"
                              onClick={handleCancelEditAchievement}
                              className="flex-1 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-400 font-mono text-[10px] uppercase font-bold tracking-wider"
                            >
                              Cancel Edit
                            </button>
                          )}
                          <button
                            onClick={handleAddAchievement}
                            className="flex-1 py-1.5 rounded-lg bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 text-pink-400 text-xs font-mono uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 transition-all"
                          >
                            {editingAchTitle ? <Save className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            <span>{editingAchTitle ? 'Save Changes' : 'ATTEST ACHIEVEMENT'}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Achievements List */}
                    <div className="space-y-3">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block select-none">Active Achievements Roster</span>
                      <div className="space-y-3">
                        {(localData.achievements || []).map((a: Achievement) => (
                          <div key={a.title} className="p-3.5 rounded-xl bg-slate-950/20 border border-white/5 flex justify-between items-center gap-4">
                            <div className="flex-1 text-left">
                              <h4 className="text-white text-xs font-bold leading-snug">{a.title}</h4>
                              <p className="text-slate-400 text-[11px] leading-relaxed mt-1">{a.description}</p>
                            </div>
                            <div className="flex gap-1.5 flex-shrink-0">
                              <button
                                onClick={() => handleStartEditAchievement(a)}
                                className="p-2 rounded bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 text-pink-400 transition-colors"
                                title="Edit achievement"
                              >
                                <Sliders className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteAchievement(a.title)}
                                className="p-2 rounded bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-400 transition-colors"
                                title="Discard achievement"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Data Export / Import */}
              {activeTab === 'io' && (
                <div className="space-y-6 select-none">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-violet-400 font-semibold block uppercase">GRID DATA PORTABILITY</span>
                    <h3 className="font-display text-white text-base font-bold">Backup / Restore profile files</h3>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed">
                    Download your customized profile details as a compiled standard JSON file, or load your custom configuration backup to fully restore your custom content on any device instantaneously!
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Export Card */}
                    <div className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-44 hover:border-cyan-500/30 transition-all">
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 w-10 h-10 flex items-center justify-center">
                          <FileDown className="w-5 h-5" />
                        </div>
                        <h4 className="text-white text-sm font-bold">Export Backup</h4>
                        <p className="text-slate-500 text-[10px] leading-normal">Compiled JSON of local active settings.</p>
                      </div>

                      <button
                        onClick={handleExportJSON}
                        className="w-full py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 text-[10px] font-mono uppercase tracking-widest font-bold font-semibold"
                      >
                        Download Custom JSON
                      </button>
                    </div>

                    {/* Import Card */}
                    <div className="p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between h-44 hover:border-violet-500/30 transition-all">
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400 w-10 h-10 flex items-center justify-center">
                          <Upload className="w-5 h-5" />
                        </div>
                        <h4 className="text-white text-sm font-bold">Upload Config</h4>
                        <p className="text-slate-500 text-[10px] leading-normal">Import pre-compiled JSON custom formats.</p>
                      </div>

                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-2.5 rounded-xl bg-violet-500/10 border border-violet-500/30 hover:bg-violet-500/20 text-violet-400 text-[10px] font-mono uppercase tracking-widest font-bold"
                      >
                        Select Backup File
                      </button>
                      <input
                        type="file"
                        accept=".json"
                        ref={fileInputRef}
                        onChange={handleImportJSON}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Warning Box */}
                  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 flex gap-3 text-amber-300">
                    <Terminal className="w-5 h-5 flex-shrink-0 animate-pulse mt-0.5" />
                    <div>
                      <h4 className="text-[10px] font-mono tracking-wider font-bold mb-0.5 uppercase">SYSTEM OVERRIDE HAZARDS</h4>
                      <p className="text-[9px] leading-relaxed text-slate-400 font-mono">
                        Importing config overwrites active local caches. Unsaved changes to your resume block will be lost. Use with absolute precision.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions footer bar */}
            <div className="p-6 border-t border-white/5 bg-[#01000a] flex flex-col sm:flex-row gap-3.5 select-none">
              <button
                disabled={saveStatus !== 'idle'}
                onClick={onReset}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-slate-900 border border-white/5 hover:border-white/20 text-slate-400 hover:text-white font-mono text-[10px] uppercase font-bold tracking-widest transition-all hover:bg-white/5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>FACTORY RESET</span>
              </button>

              <button
                disabled={saveStatus !== 'idle'}
                onClick={handleUpdateDatabaseAndClose}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-xs font-mono uppercase font-black tracking-widest text-white shadow-2xl hover:brightness-110 active:scale-[0.98] transition-all duration-300"
              >
                {saveStatus === 'saving' ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    <span>UPDATING CORES...</span>
                  </>
                ) : saveStatus === 'saved' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>CORE UPDATED!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4.5 h-4.5" />
                    <span>Write Current Configuration</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
