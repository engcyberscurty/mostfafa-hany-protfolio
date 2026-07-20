import React from 'react';
import { motion } from 'motion/react';

interface SocialLinksProps {
  className?: string;
  variant?: 'grid' | 'row';
}

export default function SocialLinks({ className = "", variant = 'row' }: SocialLinksProps) {
  // Safe default placeholder links (highly visible and customizable for Mostafa)
  const links = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/201203911180',
      color: 'hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-600',
      textColor: 'text-emerald-500 dark:text-emerald-400 border-emerald-100 dark:border-emerald-950/50 bg-emerald-50/50 dark:bg-emerald-950/20',
      brandColor: '#25D366',
      icon: (
        <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.706 1.457h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/mostafa7.hany?mibextid=ZbWKwL',
      color: 'hover:bg-blue-600 hover:text-white dark:hover:bg-blue-700',
      textColor: 'text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-950/50 bg-blue-50/50 dark:bg-blue-950/20',
      brandColor: '#1877F2',
      icon: (
        <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/mostafa0_hany/',
      color: 'hover:bg-pink-600 hover:text-white dark:hover:bg-pink-700',
      textColor: 'text-pink-600 dark:text-pink-400 border-pink-100 dark:border-pink-950/50 bg-pink-50/50 dark:bg-pink-950/20',
      brandColor: '#E4405F',
      icon: (
        <svg className="h-5.5 w-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@mostafa7_hany?_r=1&_t=ZS-98CGKCpy5oK',
      color: 'hover:bg-slate-950 hover:text-white dark:hover:bg-slate-900',
      textColor: 'text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/40',
      brandColor: '#010101',
      icon: (
        <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.83.95 1.94 1.63 3.16 2.02.02 1.39.01 2.78.02 4.16-.94-.09-1.89-.37-2.76-.75-.85-.38-1.63-.94-2.27-1.64v6c.07 1.54-.42 3.08-1.39 4.29-.97 1.15-2.39 1.91-3.88 2.14-1.78.33-3.69-.13-5.07-1.28-1.29-1.01-2.07-2.58-2.14-4.23-.07-1.84.77-3.66 2.22-4.75 1.34-.97 3.09-1.34 4.71-.97.02 1.43.01 2.86.01 4.29-.63-.2-1.3-.18-1.9.06-.57.24-1.02.69-1.25 1.25-.33.72-.18 1.62.38 2.18.53.53 1.34.69 2.03.4.63-.26 1.07-.86 1.11-1.54.02-3.87.01-7.74.02-11.61z" />
        </svg>
      )
    },
    {
      name: 'Snapchat',
      url: 'https://www.snapchat.com/@mostafa0_hany?share_id=O6FueWWfMAw&locale=ar-EG',
      color: 'hover:bg-yellow-400 hover:text-slate-950 dark:hover:bg-yellow-500',
      textColor: 'text-amber-500 dark:text-yellow-400 border-yellow-100 dark:border-yellow-950/40 bg-yellow-50/50 dark:bg-yellow-950/10',
      brandColor: '#FFFC00',
      icon: (
        <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2c-3.83 0-6.19 1.48-6.19 3.86 0 1.25.64 2.22 1.34 2.87.16.15.22.35.15.55-.38 1.13-1.63 2.19-2.3 3.1-.28.38-.13.91.31.99 1.05.19 2.2.33 2.89.8.18.12.26.33.22.54-.15.82-.41 2.37-.41 2.76 0 .84.82 1.14 1.77 1.14.73 0 1.48-.12 2.22-.12s1.49.12 2.22.12c.95 0 1.77-.3 1.77-1.14 0-.39-.26-1.94-.41-2.76-.04-.21.04-.42.22-.54.69-.47 1.84-.61 2.89-.8.44-.08.59-.61.31-.99-.67-.91-1.92-1.97-2.3-3.1-.07-.2-.01-.4.15-.55.7-.65 1.34-1.62 1.34-2.87C18.19 3.48 15.83 2 12 2z" />
        </svg>
      )
    },
    {
      name: 'Telegram',
      url: 'https://t.me/dark1_stor',
      color: 'hover:bg-sky-500 hover:text-white dark:hover:bg-sky-600',
      textColor: 'text-sky-500 dark:text-sky-400 border-sky-100 dark:border-sky-950/50 bg-sky-50/50 dark:bg-sky-950/20',
      brandColor: '#0088cc',
      icon: (
        <svg className="h-5.5 w-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.93 1.23-5.46 3.62-.51.35-.98.53-1.39.52-.46-.01-1.33-.26-1.98-.48-.8-.27-1.43-.42-1.37-.89.03-.25.38-.51 1.03-.78 4.04-1.76 6.74-2.92 8.1-3.48 3.85-1.6 4.64-1.88 5.17-1.89.11 0 .37.03.54.17.14.12.18.28.2.45-.02.07-.02.16-.03.25z" />
        </svg>
      )
    }
  ];

  if (variant === 'grid') {
    return (
      <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 ${className}`}>
        {links.map((link) => (
          <motion.a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border ${link.textColor} ${link.color} shadow-xxs transition-all cursor-pointer`}
          >
            <div className="p-2 bg-white/40 dark:bg-slate-900/40 rounded-xl mb-2">
              {link.icon}
            </div>
            <span className="text-xs font-bold font-sans tracking-wide">{link.name}</span>
          </motion.a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {links.map((link) => (
        <motion.a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Mostafa Hany on ${link.name}`}
          whileHover={{ y: -3, scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${link.textColor} ${link.color} shadow-xxs transition-all cursor-pointer`}
        >
          {link.icon}
        </motion.a>
      ))}
    </div>
  );
}
