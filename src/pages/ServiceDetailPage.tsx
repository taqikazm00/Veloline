import { Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import Photo from '../components/Photo'
import { services, type Service } from '../data/services'
import { useLocale } from '../lib/i18n'
import { usePageMeta } from '../lib/usePageMeta'
import NotFoundPage from './NotFoundPage'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  return service ? <ServiceDetail service={service} /> : <NotFoundPage />
}

function ServiceDetail({ service }: { service: Service }) {
  const { language, t } = useLocale()
  usePageMeta(service.title, service.text)
  const index = services.indexOf(service)
  const others = [1, 2, 3].map((offset) => services[(index + offset) % services.length])

  return (
    <>
      <PageIntro title={service.title} lead={service.text} photo={service.photo}>
        <Link className="back-link" to="/services" viewTransition>{t('All services')}</Link>
      </PageIntro>
      <section className="detail">
        <div className="wrap detail-grid">
          <div><h2>{t('How we help')}</h2><p>{t(service.overview)}</p></div>
          <div className="scope">
            <h3>{t('What this usually covers')}</h3>
            <ul>{service.includes.map((item) => <li key={item}><Check size={20} aria-hidden="true" />{t(item)}</li>)}</ul>
            <p>{t('We agree the final scope with your team. It may vary by specialty, payer and workflow.')}</p>
          </div>
        </div>
      </section>
      <section className="others">
        <div className="wrap">
          <h2>{t('Often paired with')}</h2>
          <div className="others-grid">
            {others.map((item) => (
              <Link key={item.slug} to={`/services/${item.slug}`} viewTransition>
                <span><Photo photo={item.photo} decorative sizes="(max-width: 860px) 100vw, 33vw" /></span>
                <strong>{t(item.title)}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ClosingCall
        title={language === 'es' ? `${t('Ask us about')} ${t(service.title).toLowerCase()}` : `Ask us about ${service.title.toLowerCase()}`}
        text="Tell us what your team needs and we’ll talk through a practical next step."
        to={`/contact?service=${service.slug}`}
      />
    </>
  )
}
