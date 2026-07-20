import React, { useState, useEffect } from 'react';
import { Lang, Translations } from './types';
import { englishTranslations, arabicTranslations } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import DashboardWidget from './components/DashboardWidget';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import SocialLinks from './components/SocialLinks';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mostafa_portfolio_theme');
      if (saved) {
        return saved === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const isRtl = lang === 'ar';
  const t: Translations = isRtl ? arabicTranslations : englishTranslations;

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // Sync dark mode class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mostafa_portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mostafa_portfolio_theme', 'light');
    }
  }, [darkMode]);

  // Track active scroll section for dynamic navbar highlighted states
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'analytics-demo', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for threshold

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            // map analytics-demo scroll region to navigation section
            if (sectionId === 'analytics-demo') {
              setActiveSection('skills');
            } else {
              setActiveSection(sectionId);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      dir={isRtl ? 'rtl' : 'ltr'} 
      className={`min-h-screen bg-slate-50 dark:bg-slate-950 font-sans antialiased text-slate-800 dark:text-slate-100 transition-colors duration-300 ${
        isRtl ? 'text-right' : 'text-left'
      }`}
    >
      {/* Dynamic Navigation */}
      <Navbar 
        lang={lang} 
        toggleLang={toggleLang} 
        t={t} 
        activeSection={activeSection} 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
      />

      <main>
        {/* Hero Banner Section */}
        <Hero t={t} isRtl={isRtl} />

        {/* About Bio Section */}
        <About t={t} isRtl={isRtl} />

        {/* Visual Skills Segment */}
        <Skills t={t} isRtl={isRtl} />

        {/* Live Marketing Analytics Dashboard Widget (Centerpiece) */}
        <DashboardWidget t={t} isRtl={isRtl} />

        {/* Interactive Case Studies / Projects */}
        <Projects t={t} lang={lang} isRtl={isRtl} />

        {/* Academic Education Segment */}
        <Education t={t} isRtl={isRtl} />

        {/* Contact Form & Recruiter Local Inbox */}
        <Contact t={t} isRtl={isRtl} />
      </main>

      {/* Styled Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-12 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div className="text-center md:text-start">
              <p className="text-sm font-semibold tracking-wide text-slate-300">
                {t.heroName}
              </p>
              <p className="text-xs font-medium font-sans mt-1">
                {t.footerRights}
              </p>
            </div>
            
            {/* Horizontal Row of Social Logos */}
            <SocialLinks variant="row" className="shrink-0" />
          </div>
          
          <p className="mt-6 text-xxs font-mono text-slate-500 uppercase tracking-widest">
            {t.footerCopyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
