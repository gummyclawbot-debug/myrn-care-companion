"use client";

import Link from 'next/link';
import {useLocale} from 'next-intl';

export function LanguageToggle() {
  const locale = useLocale();

  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/90 p-1 text-sm" aria-label="Language switcher">
      <Link
        href="/zh"
        className={`rounded-full px-3 py-1 ${locale === 'zh' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
      >
        中文
      </Link>
      <Link
        href="/en"
        className={`rounded-full px-3 py-1 ${locale === 'en' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
      >
        English
      </Link>
    </div>
  );
}
