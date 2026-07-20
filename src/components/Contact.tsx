import React, { useState, useEffect } from 'react';
import { Translations, ContactMessage } from '../types';
import { Mail, Send, Trash2, ShieldCheck, Inbox, Calendar, MessageSquare, User } from 'lucide-react';
import SocialLinks from './SocialLinks';

interface ContactProps {
  t: Translations;
  isRtl: boolean;
}

export default function Contact({ t, isRtl }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [inboxMessages, setInboxMessages] = useState<ContactMessage[]>([]);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('mostafa_portfolio_messages');
    if (saved) {
      try {
        setInboxMessages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved inbox messages', e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const newMessage: ContactMessage = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      subject: subject || 'No Subject',
      message,
      date: new Date().toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newMessage, ...inboxMessages];
    setInboxMessages(updated);
    localStorage.setItem('mostafa_portfolio_messages', JSON.stringify(updated));

    // Open mail client via mailto redirect
    const mailtoSubject = encodeURIComponent(subject || `Portfolio Message from ${name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:mostafahany7002@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Reset inputs
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setIsSuccess(true);

    // Auto clear success banner
    setTimeout(() => {
      setIsSuccess(false);
    }, 6000);
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = inboxMessages.filter(m => m.id !== id);
    setInboxMessages(filtered);
    localStorage.setItem('mostafa_portfolio_messages', JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white dark:bg-slate-950 scroll-mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-4 shadow-xxs">
            <Mail className="h-3.5 w-3.5" />
            Contact Panel
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {t.contactHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 dark:text-slate-450 font-medium">
            {t.contactSubheading}
          </p>
          <div className="mt-4 h-1.5 w-16 bg-indigo-600 rounded-full mx-auto"></div>
        </div>

        <div className="mt-12 max-w-2xl mx-auto space-y-10">
          
          {/* Quick Connect Grid */}
          <div className="bg-white dark:bg-slate-950 p-1 text-center">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-5">
              {isRtl ? 'تواصل معي مباشرة عبر حساباتي الرسمية' : 'Connect Directly Via Social Channels'}
            </h3>
            <SocialLinks variant="grid" />
          </div>

          {/* Main Contact Form Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 md:p-8 shadow-xs">
            
            <form onSubmit={handleSubmit} className="space-y-5 text-start">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.contactNameLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 transition-all outline-hidden"
                    placeholder={isRtl ? 'أدخل اسمك الكامل' : 'Your full name'}
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    {t.contactEmailLabel} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 transition-all outline-hidden"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.contactSubjectLabel}
                </label>
                <input
                  type="text"
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 transition-all outline-hidden"
                  placeholder={isRtl ? 'موضوع الرسالة أو الاستفسار' : 'What is this regarding?'}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.contactMessageLabel} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500 transition-all outline-hidden resize-none"
                  placeholder={isRtl ? 'اكتب تفاصيل استفسارك أو طلب التوظيف هنا...' : 'Write your inquiry or job offers details...'}
                />
              </div>

              {/* Success Banner */}
              {isSuccess && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 p-4 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-start gap-2.5 animate-fade-in">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{t.contactSuccessMsg}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-6 py-4 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-slate-950/10 hover:bg-indigo-600 hover:text-white hover:shadow-indigo-600/25 active:scale-98 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contactSubmitBtn}</span>
                </button>
              </div>

            </form>

          </div>

          {/* --- RECRUITER LOCAL INBOX PANEL --- */}
          <div className="mt-12 border-t border-slate-200/80 dark:border-slate-900 pt-10">
            <div className="flex items-center gap-2 mb-6 text-start">
              <Inbox className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.contactInboxTitle}
              </h3>
            </div>

            {inboxMessages.length > 0 ? (
              <div className="space-y-4 text-start">
                {inboxMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xxs relative group hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                  >
                    {/* Delete floating button */}
                    <button
                      onClick={() => handleDeleteMessage(msg.id)}
                      id={`delete-msg-btn-${msg.id}`}
                      className="absolute top-4 right-4 md:opacity-0 group-hover:opacity-100 rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:text-rose-600 dark:hover:text-rose-400 transition-all cursor-pointer"
                      title={t.contactInboxDelete}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-850 pb-3 mb-3">
                      <div>
                        {/* Name sender */}
                        <div className="flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-200">
                          <User className="h-3.5 w-3.5 text-indigo-500" />
                          <span>{msg.name}</span>
                          <span className="font-mono text-xs text-slate-400 dark:text-slate-500 font-medium">({msg.email})</span>
                        </div>
                        {/* Subject */}
                        <div className="mt-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                          {msg.subject}
                        </div>
                      </div>
                      
                      {/* Date */}
                      <div className="flex items-center gap-1 font-mono text-xxs text-slate-400 dark:text-slate-500 font-semibold shrink-0">
                        <Calendar className="h-3 w-3" />
                        <span>{msg.date}</span>
                      </div>
                    </div>

                    {/* Message content */}
                    <div className="flex items-start gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-850 font-sans">
                      <MessageSquare className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600 shrink-0 mt-0.5" />
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                    </div>

                  </div>
                ))}
                
                <p className="text-center font-mono text-xxs text-slate-400 dark:text-slate-500 font-semibold">
                  {t.contactInboxPrivacyNote}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 p-10 text-center">
                <Inbox className="h-8 w-8 text-slate-300 dark:text-slate-700 mx-auto animate-pulse" />
                <p className="mt-3 text-xs font-bold text-slate-400 dark:text-slate-500">
                  {t.contactInboxEmpty}
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
