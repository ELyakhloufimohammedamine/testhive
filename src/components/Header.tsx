'use client';
import {useTranslations} from 'next-intl';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

type HeaderProps = { onBookClick?: () => void };
export default function Header({ onBookClick }: HeaderProps) {
  const t = useTranslations();
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 via-blue-500 to-violet-500 p-[2px]">
          <div className="h-full w-full rounded-xl bg-white/95 grid place-items-center text-sm font-bold text-gray-800">TH</div>
        </div>
        <span className="text-xl font-semibold tracking-tight">TestHive</span>
      </div>
      <nav className="hidden items-center gap-6 text-sm text-gray-700 md:flex">
        <Link href="#services" className="hover:text-gray-900">{t('nav.services')}</Link>
        <Link href="#pricing" className="hover:text-gray-900">{t('nav.pricing')}</Link>
        <Link href="#about" className="hover:text-gray-900">{t('nav.about')}</Link>
        <Link href="#why" className="hover:text-gray-900">{t('nav.why')}</Link>
        <Link href="#contact" className="hover:text-gray-900">{t('nav.contact')}</Link>
        <LanguageSwitcher />
      </nav>
      <button onClick={onBookClick} className="rounded-2xl bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-90">
        {t('cta.book')}
      </button>
    </header>
  );
}
