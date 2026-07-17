"use client";

import { useLocale } from 'next-intl';
// CRUCIAL: Must import hooks from your custom navigation file, NOT next/navigation
import { usePathname, useRouter } from '../i18n/navigation'; 
import { ChangeEvent, useTransition } from 'react';

export function LanguageSelect() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname(); // This wrapped hook returns "/" instead of "/en"
  const [isPending, startTransition] = useTransition();

  function onLocaleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    
    startTransition(() => {
      // The wrapped router safely replaces the locale segment instead of appending it
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <select
      defaultValue={locale}
      onChange={onLocaleChange}
      disabled={isPending}
      className="bg-transparent border border-zinc-300 dark:border-zinc-700 text-sm rounded-md p-1.5 outline-none cursor-pointer text-zinc-800 dark:text-zinc-200 disabled:opacity-50"
    >
      <option value="en" className="bg-white dark:bg-zinc-900">EN</option>
      <option value="es" className="bg-white dark:bg-zinc-900">ES</option>
    </select>
  );
}
