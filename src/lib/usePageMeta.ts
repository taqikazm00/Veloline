import { useEffect } from 'react'
import { site } from '../data/site'
import { useLocale } from './i18n'

export function usePageMeta(title: string, description: string) {
  const { t } = useLocale()
  useEffect(() => {
    document.title = `${t(title)} | ${site.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(description))
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${t(title)} | ${site.name}`)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t(description))
  }, [title, description, t])
}
