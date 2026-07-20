import React from 'react';
import { Translations } from '../types';
import { getEducationData } from '../data';
import { GraduationCap, Calendar, BookOpen, Check } from 'lucide-react';

interface EducationProps {
  t: Translations;
  isRtl: boolean;
}

export default function Education({ t, isRtl }: EducationProps) {
  const educationItems = getEducationData(t);

  return (
    <section id="education" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 border-t border-b border-slate-100 dark:border-slate-850 scroll-mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.educationHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 dark:text-slate-450 font-medium">
            {t.educationSubheading}
          </p>
          <div className="mt-4 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto"></div>
        </div>

        {/* Education Timeline / Cards List */}
        <div className="mt-12 max-w-3xl mx-auto space-y-8">
          {educationItems.map((edu, idx) => (
            <div 
              key={idx}
              className="rounded-2xl border border-slate-200/85 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 md:p-8 shadow-xs text-start relative overflow-hidden"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 h-32 w-32 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-bl-full -z-0"></div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                {/* Degree & Inst */}
                <div>
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-2">
                    <GraduationCap className="h-6 w-6 shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider font-bold">
                      {edu.institution}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    {edu.degree}
                  </h3>
                  
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {edu.major}
                  </p>
                </div>

                {/* Period Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono shrink-0 self-start">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{edu.period}</span>
                </div>

              </div>

              {/* Coursework block */}
              <div className="relative z-10 mt-8 border-t border-slate-100 dark:border-slate-900 pt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 flex items-center gap-2 mb-4">
                  <BookOpen className="h-4 w-4 text-indigo-500" />
                  <span>{edu.courseworkLabel}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {edu.coursework.map((course, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200/40 dark:border-slate-850 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition-colors">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-950 text-emerald-500 border border-slate-200 dark:border-slate-850 shadow-xxs">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans">
                        {course}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
