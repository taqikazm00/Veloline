import { Link } from 'react-router-dom'
import { useLocale } from '../lib/i18n'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFoundPage() {
  const { t } = useLocale()
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <section className="not-found">
      <div className="wrap">
        <h1>{t('This page isn’t on file')}</h1>
        <p>{t('The address may have changed or been mistyped.')}</p>
        <Link className="button" to="/" viewTransition>{t('Go to the home page')}</Link>
      </div>
    </section>
  )
}
