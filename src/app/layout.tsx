// src/app/layout.tsx
import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import './globals.css';

// NOTE: Your messages folder is at the project root (../.. from here).
async function getMessages(locale: string) {
  try {
    const messages = (await import(`../../messages/${locale}.json`)).default;
    return messages;
  } catch {
    // Fallback to English if the chosen locale file is missing
    const messages = (await import(`../../messages/en.json`)).default;
    return messages;
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  // For your current setup (no [locale] route), just pick a default.
  // Later, you can read a cookie or header to decide this dynamically.
  const locale = 'en';

  const messages = await getMessages(locale);

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
