import React from 'react';
import { Translations } from '../types';
import { Mail, Phone, MapPin, Download, CheckCircle, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutProps {
  t: Translations;
  isRtl: boolean;
}

export default function About({ t, isRtl }: AboutProps) {
  const contactInfo = [
    { label: t.aboutEmail, value: 'mostafahany7002@gmail.com', icon: Mail, href: 'mailto:mostafahany7002@gmail.com' },
    { label: t.aboutPhone, value: '01203911180 / 01016100921', icon: Phone, href: 'tel:01203911180' },
    { label: t.aboutLocation, value: 'Giza, Egypt', icon: MapPin, href: 'https://maps.google.com/?q=Giza,Egypt' },
  ];

  const highlights = [
    t.aboutHighlight1,
    t.aboutHighlight2,
    t.aboutHighlight3,
  ];

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white dark:bg-slate-950 scroll-mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-start"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.aboutHeading}
          </h2>
          <div className="mt-3 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto md:mx-0"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Main Biography Column */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                {t.aboutText}
              </p>

              {/* Core focus areas checklist */}
              <h3 className="mt-10 text-lg font-bold text-slate-900 dark:text-white">
                {t.aboutHighlightsTitle}
              </h3>
              
              <ul className="mt-6 space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-emerald-500" />
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
                      {highlight}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* View PDF action row */}
            <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-900">
              <button
                onClick={handlePrintResume}
                id="print-resume-button"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 active:scale-98 transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>{t.aboutDownloadCv}</span>
              </button>
            </div>
          </motion.div>

          {/* Contact Details Card Column */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 md:p-8 shadow-xs relative overflow-hidden hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 h-24 w-24 bg-indigo-100/30 dark:bg-indigo-950/20 rounded-bl-full"></div>
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.aboutContactCardTitle}
                </h3>
              </div>

              <div className="mt-8 space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-300">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="text-start">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-550">
                          {info.label}
                        </span>
                        <a 
                          href={info.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 block text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline transition-all"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Extra professional summary credentials */}
              <div className="mt-8 border-t border-slate-200/70 dark:border-slate-800 pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase">Languages</span>
                    <span className="mt-1 block text-sm font-bold text-slate-800 dark:text-slate-200">English (B2) & Arabic (Native)</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase">Work Availability</span>
                    <span className="mt-1 block text-sm font-bold text-indigo-600 dark:text-indigo-400">Open to Offers</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
