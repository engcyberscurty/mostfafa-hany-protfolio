import React, { useState } from 'react';
import { Translations, Project } from '../types';
import { englishProjects, arabicProjects } from '../data';
import { Briefcase, Code, Database, Sparkles, X, ChevronRight, Check, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectsProps {
  t: Translations;
  lang: 'en' | 'ar';
  isRtl: boolean;
}

export default function Projects({ t, lang, isRtl }: ProjectsProps) {
  const projects = lang === 'en' ? englishProjects(t) : arabicProjects(t);
  const [activeTab, setActiveTab] = useState<'all' | 'data' | 'dev' | 'marketing'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCleanerDemo, setShowCleanerDemo] = useState(false);

  // Mock Data Cleansing states
  const [isDataCleaned, setIsDataCleaned] = useState(false);
  const [isCleaning, setIsCleaning] = useState(false);
  const [cleaningLogs, setCleaningLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const handleRunCleansing = () => {
    setIsCleaning(true);
    setIsDataCleaned(false);
    setCleaningLogs([]);
    setProgress(0);

    const logs = [
      isRtl ? 'جاري الاتصال بقاعدة البيانات المصدر...' : 'Connecting to source database...',
      isRtl ? 'جاري قراءة البيانات الأولية من raw_contacts.csv...' : 'Reading raw data from raw_contacts.csv...',
      isRtl ? 'تم تحميل 4 سجلات مع حقول فارغة وقيم مكررة.' : 'Loaded 4 records with nulls and duplicates.',
      isRtl ? 'تنفيذ خطوة: معالجة الأسماء وتوحيد حالة الأحرف...' : 'Executing: Title case conversion for names...',
      isRtl ? 'تنفيذ خطوة: تصفية وتنسيق البريد الإلكتروني...' : 'Executing: Trimming and lowercasing emails...',
      isRtl ? 'تنفيذ خطوة: حذف السجلات المكررة (تم دمج سجل "mostafa hany")...' : 'Executing: Dropping duplicates by email (Merged "mostafa hany"!)...',
      isRtl ? 'تنفيذ خطوة: معالجة القيم الفارغة NULL في المواقع الجغرافية...' : 'Executing: Imputing NULL values with default location...',
      isRtl ? 'اكتملت المعالجة بنجاح! تم حفظ 3 سجلات نظيفة.' : 'Pipeline finished successfully! Saved 3 clean records.'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < logs.length) {
        setCleaningLogs(prev => [...prev, logs[currentStep]]);
        setProgress(((currentStep + 1) / logs.length) * 100);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsCleaning(false);
        setIsDataCleaned(true);
      }
    }, 200);
  };

  const rawDirtyData = [
    { id: '1', name: 'mostafa hany ', email: 'MOSTAFAHANY7002@GMAIL.COM', phone: '01203911180 ', location: 'giza' },
    { id: '2', name: 'Mostafa H. Ali', email: 'mostafahany7002@gmail.com', phone: '01203911180', location: 'Giza, Egypt' }, // Duplicate
    { id: '3', name: 'John Doe', email: '  john@example.com', phone: 'NULL', location: ' Cairo' },
    { id: '4', name: 'Sarah Smith', email: 'sarah.s@gmail.com', phone: '01016100921', location: 'NULL' },
  ];

  const cleanedData = [
    { id: '1', name: 'Mostafa Hany Ali', email: 'mostafahany7002@gmail.com', phone: '01203911180', location: 'Giza, Egypt', notes: 'Unified records & formatted' },
    { id: '2', name: 'John Doe', email: 'john@example.com', phone: 'Not Provided', location: 'Cairo, Egypt', notes: 'Trimmed and standardized' },
    { id: '3', name: 'Sarah Smith', email: 'sarah.s@gmail.com', phone: '01016100921', location: 'Cairo, Egypt', notes: 'Defaulted NULL location' },
  ];

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'data': return <Database className="h-5 w-5 text-indigo-600" />;
      case 'dev': return <Code className="h-5 w-5 text-emerald-500" />;
      default: return <Sparkles className="h-5 w-5 text-indigo-500" />;
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 bg-white dark:bg-slate-950 scroll-mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.projectsHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 dark:text-slate-450 font-medium">
            {t.projectsSubheading}
          </p>
          <div className="mt-4 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto"></div>
        </div>

        {/* Tab Filter buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-6">
          {[
            { id: 'all', label: t.projectTabAll },
            { id: 'data', label: t.projectTabData },
            { id: 'dev', label: t.projectTabDev },
            { id: 'marketing', label: t.projectTabMarketing },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              id={`project-tab-btn-${tab.id}`}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((proj) => (
            <div 
              key={proj.id}
              className="flex flex-col rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:shadow-md dark:hover:shadow-indigo-950/10 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 overflow-hidden text-start"
            >
              {/* Category Icon tag */}
              <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-100/60 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-300 shadow-xxs">
                  {getCategoryIcon(proj.category)}
                </span>
                <span className="text-xxs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-550">
                  {proj.category}
                </span>
              </div>

              {/* Title & Descr */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Highlights pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, idx) => (
                      <span key={idx} className="inline-flex rounded-md bg-slate-100 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-850 px-2.5 py-1 text-xxs font-medium text-slate-600 dark:text-slate-400 font-sans">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card CTA Trigger Action */}
                <div className="mt-8 border-t border-slate-100 dark:border-slate-855 pt-4 flex items-center justify-between">
                  <button
                    onClick={() => {
                      if (proj.id === 'data-cleaner') {
                        setShowCleanerDemo(true);
                      } else {
                        setSelectedProject(proj);
                      }
                    }}
                    id={`view-demo-btn-${proj.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    <span>{t.projectInteractiveDemoBtn}</span>
                    <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* --- MODAL 1: SQL Data Cleansing Interactive Pipeline --- */}
        {showCleanerDemo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fade-in">
            <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 p-5 bg-slate-50 dark:bg-slate-950/40">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <Database className="h-5 w-5" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t.projectMockDataCleanTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setShowCleanerDemo(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content Panel (Scrollable) */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                
                {/* Visual script editor showcase (Mocking real SQL + Pandas pandas code) */}
                <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-indigo-400 border border-slate-800 text-start shadow-inner relative">
                  <div className="absolute top-2 right-2 flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500"></span>
                    <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  </div>
                  <span className="text-slate-500 block">-- Interactive SQL & Python Transformation Procedure</span>
                  <span className="text-emerald-400 block">import</span> pandas <span className="text-emerald-400">as</span> pd<br />
                  df = pd.read_csv(<span className="text-rose-400">'raw_contacts.csv'</span>)<br />
                  <span className="text-slate-500"># Deduplicate records by email, standardize names and fix NULLs</span><br />
                  df[<span className="text-rose-400">'email'</span>] = df[<span className="text-rose-400">'email'</span>].str.strip().str.lower()<br />
                  df[<span className="text-rose-400">'name'</span>] = df[<span className="text-rose-400">'name'</span>].apply(standardize_title_case)<br />
                  df = df.drop_duplicates(subset=[<span className="text-rose-400">'email'</span>])<br />
                  df[<span className="text-rose-400">'location'</span>] = df[<span className="text-rose-400">'location'</span>].fillna(<span className="text-rose-400">'Cairo, Egypt'</span>)
                </div>

                {/* Tables Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start text-start">
                  
                  {/* Table 1: Raw Dirty Data */}
                  <div>
                    <h4 className="text-sm font-bold text-rose-600 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-600"></span>
                      {t.projectRawDataLabel}
                    </h4>
                    <div className="overflow-x-auto rounded-xl border border-rose-100 dark:border-rose-950/60 shadow-xxs">
                      <table className="w-full text-xxs font-mono text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950">
                        <thead className="bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 text-left border-b border-rose-100 dark:border-rose-950">
                          <tr>
                            <th className="p-2">Name</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Phone</th>
                            <th className="p-2">Location</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-rose-50 dark:divide-rose-950/40">
                          {rawDirtyData.map((row) => (
                            <tr key={row.id} className="hover:bg-rose-50/30 dark:hover:bg-rose-950/10">
                              <td className="p-2 font-bold text-slate-800 dark:text-slate-200">{row.name}</td>
                              <td className="p-2 text-rose-500">{row.email}</td>
                              <td className="p-2">{row.phone}</td>
                              <td className="p-2 italic">{row.location}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Table 2: Cleaned Data */}
                  <div>
                    <h4 className="text-sm font-bold text-emerald-600 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                      {t.projectCleanDataLabel}
                    </h4>
                    {isCleaning ? (
                      <div className="h-44 flex flex-col justify-between border border-indigo-200/50 dark:border-indigo-900/60 rounded-xl bg-slate-950 p-4 font-mono text-xxs leading-relaxed text-indigo-400">
                        <div className="overflow-y-auto space-y-1 select-none flex-1 pr-1 text-start">
                          {cleaningLogs.map((log, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="flex items-start gap-1.5"
                            >
                              <span className="text-indigo-600 dark:text-indigo-500 shrink-0 select-none">$</span>
                              <span className="text-slate-200">{log}</span>
                            </motion.div>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between gap-3">
                          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                            <motion.div
                              className="bg-indigo-500 h-full rounded-full"
                              style={{ width: `${progress}%` }}
                              initial={{ width: "0%" }}
                              animate={{ width: `${progress}%` }}
                              transition={{ ease: "easeInOut" }}
                            />
                          </div>
                          <span className="text-xxs font-bold font-mono text-indigo-500 shrink-0">{Math.round(progress)}%</span>
                        </div>
                      </div>
                    ) : isDataCleaned ? (
                      <div className="overflow-x-auto rounded-xl border border-emerald-100 dark:border-emerald-950/60 shadow-xxs animate-fade-in">
                        <table className="w-full text-xxs font-mono text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950">
                          <thead className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 text-left border-b border-emerald-100 dark:border-emerald-950">
                            <tr>
                              <th className="p-2">Name</th>
                              <th className="p-2">Email</th>
                              <th className="p-2">Phone</th>
                              <th className="p-2">Location</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-emerald-50 dark:divide-emerald-950/40">
                            {cleanedData.map((row) => (
                              <tr key={row.id} className="hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10">
                                <td className="p-2 font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                                  <Check className="h-3 w-3 text-emerald-600" />
                                  {row.name}
                                </td>
                                <td className="p-2 text-slate-700 dark:text-slate-300 font-semibold">{row.email}</td>
                                <td className="p-2 text-slate-700 dark:text-slate-300">{row.phone}</td>
                                <td className="p-2 text-slate-700 dark:text-slate-300">{row.location}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="h-44 flex flex-col items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950">
                        <Database className="h-8 w-8 text-slate-300 dark:text-slate-750 animate-pulse" />
                        <p className="mt-2 text-xs font-semibold text-slate-400 dark:text-slate-500">
                          {isRtl ? 'بانتظار تفعيل المعالجة...' : 'Awaiting compilation scripts...'}
                        </p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Actions bottom row */}
                <div className="flex flex-wrap gap-3 justify-end pt-4 border-t border-slate-100 dark:border-slate-850">
                  {(isDataCleaned || isCleaning) && (
                    <button
                      onClick={() => {
                        setIsDataCleaned(false);
                        setIsCleaning(false);
                        setCleaningLogs([]);
                        setProgress(0);
                      }}
                      disabled={isCleaning}
                      id="reset-cleaner-btn"
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-5 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-850 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {t.projectResetBtn}
                    </button>
                  )}
                  <button
                    onClick={handleRunCleansing}
                    disabled={isCleaning || isDataCleaned}
                    id="run-cleaner-btn"
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/15 hover:bg-indigo-700 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isCleaning ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Database className="h-4 w-4" />
                    )}
                    <span>{isCleaning ? (isRtl ? 'جاري المعالجة...' : 'Processing...') : isDataCleaned ? (isRtl ? 'تمت المعالجة' : 'Cleaned') : t.projectCleanBtn}</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* --- MODAL 2: Regular Project Details Viewer --- */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fade-in">
            <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-start">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 p-5 bg-slate-50 dark:bg-slate-950/40">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <Briefcase className="h-5 w-5" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-805 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 space-y-6">
                
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Context & Project Goal</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Metrics */}
                {selectedProject.metrics && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Project Key Achievements</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {selectedProject.metrics.map((m, idx) => (
                        <div key={idx} className="rounded-xl bg-slate-50 dark:bg-slate-950 p-3 border border-slate-100 dark:border-slate-850">
                          <span className="block text-xxs font-bold text-slate-400 dark:text-slate-500 leading-normal">{m.label}</span>
                          <span className="mt-1 block text-sm font-black text-indigo-600 dark:text-indigo-400 font-mono">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Technologies / Concepts Demonstration</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, idx) => (
                      <span key={idx} className="inline-flex rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/40 dark:border-indigo-900/50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer close */}
                <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-850">
                  <button
                    onClick={() => setSelectedProject(null)}
                    id="close-details-btn"
                    className="rounded-xl bg-slate-900 dark:bg-white px-5 py-2.5 text-xs font-bold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all cursor-pointer"
                  >
                    {t.projectCloseDemoBtn}
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
