import { Link } from 'react-router-dom'
import { photos } from '../data/photos'
import { useLocale } from '../lib/i18n'
import Photo from './Photo'

type ClosingCallProps = { title: string; text: string; to?: string }

export default function ClosingCall({ title, text, to = '/contact' }: ClosingCallProps) {
  const { t } = useLocale()
  return (
    <section className="closing">
      <div className="closing-copy">
        <div>
          <h2>{t(title)}</h2>
          <p>{t(text)}</p>
          <Link className="button button-white" to={to} viewTransition>{t('Talk with us')}</Link>
        </div>
      </div>
      <div className="closing-photo"><Photo photo={photos.consult} sizes="(max-width: 860px) 100vw, 50vw" /></div>
    </section>
  )
}
