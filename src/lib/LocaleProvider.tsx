import { useEffect, useState, type ReactNode } from 'react'
import { LocaleContext, translate, type Language } from './i18n'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language, setLocale] = useState<Language>(() => localStorage.getItem('site-language') === 'es' ? 'es' : 'en')
  const setLanguage = (next: Language) => {
    localStorage.setItem('site-language', next)
    setLocale(next)
  }
  const t = (text: string) => translate(language, text)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return <LocaleContext.Provider value={{ language, setLanguage, t }}>{children}</LocaleContext.Provider>
}
