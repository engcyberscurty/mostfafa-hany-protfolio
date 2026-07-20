import React from 'react';
import { Translations } from '../types';
import { ArrowRight, BarChart3, TrendingUp, Globe, Briefcase, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  t: Translations;
  isRtl: boolean;
}

export default function Hero({ t, isRtl }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative overflow-hidden bg-radial from-slate-50 via-slate-100 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-16 md:py-24 border-b border-slate-100 dark:border-slate-900"
    >
      {/* Decorative light/dark grid background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-60 dark:opacity-80"></div>
      
      {/* Top soft glowing ambient colors */}
      <div className="absolute -top-40 right-10 h-96 w-96 rounded-full bg-indigo-200/40 dark:bg-indigo-950/20 blur-3xl"></div>
      <div className="absolute top-40 -left-10 h-96 w-96 rounded-full bg-emerald-200/30 dark:bg-emerald-950/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Hero Left: Text Introduction */}
          <div className="text-center lg:col-span-7 lg:text-start">
            
            {/* Greeting badge */}
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-indigo-700 dark:text-indigo-300 shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse"></span>
              {t.heroGreeting}
            </motion.span>

            {/* Display Typography Name */}
            <motion.h1 
              id="hero-main-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl"
            >
              <span className="block bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 dark:from-white dark:via-slate-200 dark:to-indigo-200 bg-clip-text text-transparent pb-1">
                {t.heroName}
              </span>
              <span className="block text-2xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-3xl mt-2 tracking-wide">
                {t.heroTitle}
              </span>
            </motion.h1>

            {/* Explanatory Subtitle */}
            <motion.p 
              id="hero-subtitle-paragraph"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300 leading-relaxed mx-auto lg:mx-0"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4"
            >
              <a
                href="#contact"
                id="hero-cta-contact"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-3.5 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-slate-950/20 dark:shadow-indigo-950/30 hover:bg-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white hover:shadow-indigo-600/30 active:scale-98 transition-all duration-300"
              >
                <Mail className="h-4.5 w-4.5" />
                <span>{t.heroCtaContact}</span>
              </a>
              <a
                href="#projects"
                id="hero-cta-viewwork"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 active:scale-98 transition-all duration-300"
              >
                <span>{t.heroCtaViewWork}</span>
                <ArrowRight className={`h-4 w-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </a>
            </motion.div>

            {/* Key Proof Points Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0 border-t border-slate-200/70 dark:border-slate-850 pt-8"
            >
              <div className="rounded-xl bg-white/70 dark:bg-slate-900/40 p-3 text-center border border-slate-200/50 dark:border-slate-800/60 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors">
                <span className="block text-xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-2xl">SQL+Py</span>
                <span className="mt-1 block text-xxs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.heroStatsAnalyses}
                </span>
              </div>
              <div className="rounded-xl bg-white/70 dark:bg-slate-900/40 p-3 text-center border border-slate-200/50 dark:border-slate-800/60 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors">
                <span className="block text-xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-2xl">ROI%</span>
                <span className="mt-1 block text-xxs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.heroStatsCampaigns}
                </span>
              </div>
              <div className="rounded-xl bg-white/70 dark:bg-slate-900/40 p-3 text-center border border-slate-200/50 dark:border-slate-800/60 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors">
                <span className="block text-xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-2xl">HTML+JS</span>
                <span className="mt-1 block text-xxs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.heroStatsInterfaces}
                </span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right: Modern Visual Avatar Card */}
          <div className="relative flex justify-center lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
              className="relative h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96"
            >
              
              {/* Spinning background outline border */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-200 dark:border-indigo-900/50 animate-spin-slow"></div>
              
              {/* Outer decorative floating cards */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="absolute -top-3 -right-3 z-20 flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 p-3 shadow-md border border-slate-100 dark:border-slate-800 cursor-grab active:cursor-grabbing"
              >
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                <div className="text-start">
                  <p className="text-xxs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">Campaign ROI</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">+240% Max</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.05, y: 5 }}
                className="absolute -bottom-3 -left-3 z-20 flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 p-3 shadow-md border border-slate-100 dark:border-slate-800 cursor-grab active:cursor-grabbing"
              >
                <BarChart3 className="h-5 w-5 text-indigo-500" />
                <div className="text-start">
                  <p className="text-xxs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">Database Queries</p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Optimized</p>
                </div>
              </motion.div>

              {/* Central Premium Avatar circle */}
              <motion.div 
                whileHover={{ scale: 1.03, rotate: isRtl ? -2 : 2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="absolute inset-5 overflow-hidden rounded-full border-8 border-white dark:border-slate-900 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 shadow-xl flex flex-col items-center justify-center text-white"
              >
                <div className="text-center p-6">
                  <span className="block font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tight select-none">
                    Mostafa
                  </span>
                  <div className="mt-2 h-1.5 w-10 mx-auto rounded-full bg-emerald-300"></div>
                  <span className="mt-3 block font-mono text-xs uppercase tracking-widest text-indigo-100">
                    Data Analyst
                  </span>
                </div>
              </motion.div>
              
              {/* Small details */}
              <div className="absolute top-1/2 left-2 h-3 w-3 rounded-full bg-indigo-500"></div>
              <div className="absolute bottom-1/4 right-2 h-4 w-4 rounded-full bg-emerald-400"></div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
