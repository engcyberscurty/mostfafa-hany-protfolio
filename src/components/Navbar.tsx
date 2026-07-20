import React from 'react';
import { Lang, Translations } from '../types';
import { Globe, BarChart2, Mail, Briefcase, GraduationCap, Layout, User, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

interface NavbarProps {
  lang: Lang;
  toggleLang: () => void;
  t: Translations;
  activeSection: string;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ lang, toggleLang, t, activeSection, darkMode, toggleDarkMode }: NavbarProps) {
  const isRtl = lang === 'ar';

  const menuItems = [
    { id: 'hero', label: t.navHome, icon: Layout },
    { id: 'about', label: t.navAbout, icon: User },
    { id: 'skills', label: t.navSkills, icon: BarChart2 },
    { id: 'projects', label: t.navProjects, icon: Briefcase },
    { id: 'education', label: t.navEducation, icon: GraduationCap },
    { id: 'contact', label: t.navContact, icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 dark:bg-slate-950/80 dark:border-slate-900 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo Brand / Name */}
          <div className="flex items-center">
            <a 
              href="#hero" 
              id="nav-logo-link"
              className="group flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-slate-900 dark:text-white"
            >
              <Logo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {t.heroName}
              </span>
            </a>
          </div>

          {/* Nav Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  id={`nav-link-${item.id}`}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Action: Language Toggle and Theme Selector */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleDarkMode}
              id="theme-toggle-button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 shadow-xs hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 active:scale-95 transition-all cursor-pointer"
              title={darkMode ? t.themeToggleLight : t.themeToggleDark}
              aria-label="Toggle dark mode"
            >
              <motion.div
                key={darkMode ? "dark" : "light"}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, type: "spring", stiffness: 200 }}
              >
                {darkMode ? (
                  <Sun className="h-4.5 w-4.5 text-amber-500" />
                ) : (
                  <Moon className="h-4.5 w-4.5 text-slate-500" />
                )}
              </motion.div>
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              id="lang-toggle-button"
              className="flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-xs hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-900 active:scale-95 transition-all cursor-pointer"
              aria-label="Change language"
            >
              <Globe className="h-4 w-4 text-slate-500 dark:text-slate-400 animate-spin-slow" />
              <span className={isRtl ? 'font-sans font-medium' : 'font-sans font-semibold'}>
                {t.langToggleLabel}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Nav Navigation Mobile Bar (Scrollable row for easy mobile tap targets) */}
      <div className="flex md:hidden w-full border-t border-slate-100 dark:border-slate-900 bg-slate-50/90 dark:bg-slate-900/90 overflow-x-auto py-2 px-3 gap-2 scrollbar-none">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              id={`nav-link-mobile-${item.id}`}
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
