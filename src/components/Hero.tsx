'use client';
import {useTranslations} from 'next-intl';

type HeroProps = { onBookClick?: () => void };
export default function Hero({ onBookClick }: HeroProps) {
  const t = useTranslations();
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 pb-16 pt-8 md:grid-cols-2 md:gap-12 md:pb-24 md:pt-12">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t('hero.title')}</h1>
        <p className="mt-4 max-w-xl text-lg text-gray-600">{t('hero.subtitle')}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button onClick={onBookClick} className="rounded-2xl bg-gradient-to-r from-emerald-600 via-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg">{t('cta.book')}</button>
          <a href="#services" className="rounded-2xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">{t('cta.exploreServices')}</a>
        </div>
      </div>
    </section>
  );
}
