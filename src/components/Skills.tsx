import React, { useState } from 'react';
import { Translations, SkillCategory } from '../types';
import { getSkillCategories } from '../data';
import { HelpCircle, Sparkles } from 'lucide-react';

interface SkillsProps {
  t: Translations;
  isRtl: boolean;
}

export default function Skills({ t, isRtl }: SkillsProps) {
  const categories = getSkillCategories(t);
  const [activeSkillInfo, setActiveSkillInfo] = useState<string | null>(null);

  return (
    <section id="skills" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 scroll-mt-12 border-t border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.skillsHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 dark:text-slate-450 font-medium">
            {t.skillsSubheading}
          </p>
          <div className="mt-4 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto"></div>
        </div>

        {/* Dynamic Skill Details Bar */}
        <div className="mt-8 h-12 max-w-2xl mx-auto flex items-center justify-center">
          {activeSkillInfo ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 px-4 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 animate-fade-in shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
              <span>{activeSkillInfo}</span>
            </div>
          ) : (
            <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 text-center uppercase tracking-wider">
              {isRtl ? 'اضغط أو حرك الماوس فوق أي مهارة لقراءة التفاصيل' : 'Hover or tap any skill to read detailed description'}
            </p>
          )}
        </div>

        {/* Grid Categories */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {categories.map((cat, catIndex) => (
            <div 
              key={catIndex} 
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 md:p-8 shadow-xs hover:shadow-md dark:hover:shadow-indigo-950/10 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-900 pb-4 mb-6 text-start flex items-center justify-between">
                <span>{cat.title}</span>
                <span className="text-xxs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 rounded-md">
                  {cat.skills.length} skills
                </span>
              </h3>

              <div className="space-y-6">
                {cat.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="group"
                    onMouseEnter={() => skill.info && setActiveSkillInfo(skill.info)}
                    onMouseLeave={() => setActiveSkillInfo(null)}
                    onClick={() => skill.info && setActiveSkillInfo(skill.info)}
                  >
                    {/* Label and Percentage */}
                    <div className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      <div className="flex items-center gap-1.5 cursor-help">
                        <span className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {skill.name}
                        </span>
                        {skill.info && (
                          <HelpCircle className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600 hover:text-indigo-500 shrink-0" />
                        )}
                      </div>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 px-1.5 py-0.5 rounded-sm">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-900 overflow-hidden relative">
                      <div 
                        className="h-full rounded-full bg-indigo-600 group-hover:bg-indigo-500 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
