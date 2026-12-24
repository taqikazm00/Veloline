import type { ReactNode } from 'react'
import type { PhotoInfo } from '../data/photos'
import { useLocale } from '../lib/i18n'
import Photo from './Photo'

type PageIntroProps = { title: ReactNode; lead: string; photo: PhotoInfo; children?: ReactNode }

export default function PageIntro({ title, lead, photo, children }: PageIntroProps) {
  const { t } = useLocale()
  return (
    <section className="page-intro">
      <div className="page-intro-copy">
        <div>
          {children}
          <h1>{typeof title === 'string' ? t(title) : title}</h1>
          <p>{t(lead)}</p>
        </div>
      </div>
      <div className="page-intro-photo"><Photo photo={photo} priority sizes="(max-width: 860px) 100vw, 52vw" /></div>
    </section>
  )
}
