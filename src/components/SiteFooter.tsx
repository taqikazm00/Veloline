import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { site } from '../data/site'
import { specialties } from '../data/specialties'
import { useLocale } from '../lib/i18n'
import Brand from './Brand'

const year = new Date().getFullYear()
const social = Object.entries(site.social).filter(([, url]) => url)

export default function SiteFooter() {
  const { t } = useLocale()
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div>
          <Brand />
          <p>{t('Medical coding and revenue cycle support for U.S. practices.')}</p>
        </div>
        <address>
          <span className="footer-office"><MapPin size={20} aria-hidden="true" /><span><strong>{t('Head office')}</strong>{site.address && <>{site.address}<br /></>}{site.location}</span></span>
          {site.phone && <span className="footer-us-phone"><Phone size={20} aria-hidden="true" /><span><strong>{t('Phone')}</strong><a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a></span></span>}
          <span className="footer-email"><Mail size={20} aria-hidden="true" /><span><strong>{t('Email')}</strong><a href={`mailto:${site.email}`}>{site.email}</a></span></span>
          <span className="footer-suboffices"><MapPin size={20} aria-hidden="true" /><span><strong>{t('Sub-offices')}</strong><span className="office-list">{site.subOffices.map((office) => <span key={office}>{t(office)}</span>)}</span>{site.barcelonaPhone && <span className="office-contact"><Phone size={18} aria-hidden="true" /><strong>{t('Barcelona phone')}</strong><a href={`tel:${site.barcelonaPhone.replace(/[^+\d]/g, '')}`}>{site.barcelonaPhone}</a></span>}</span></span>
          {site.hours && <span><Clock size={20} aria-hidden="true" /><span><strong>{t('Hours')}</strong>{site.hours}</span></span>}
        </address>
      </div>
      <div className="wrap footer-grid">
        <nav aria-label={t('Services')}>
          <h2>{t('Services')}</h2>
          {services.map((item) => <Link key={item.slug} to={`/services/${item.slug}`} viewTransition>{t(item.title)}</Link>)}
        </nav>
        <nav aria-label={t('Specialties')}>
          <h2>{t('Specialties')}</h2>
          {specialties.map((item) => <Link key={item.slug} to={`/specialties?focus=${item.slug}`} viewTransition>{t(item.name)}</Link>)}
        </nav>
        <nav aria-label={t('Locations')}>
          <h2>{t('Locations')}</h2>
          <Link to="/locations" viewTransition>{t('United States')}</Link>
        </nav>
        <nav aria-label={t('Company')}>
          <h2>{t('Company')}</h2>
          <Link to="/about" viewTransition>{t('About us')}</Link>
          <Link to="/faq" viewTransition>{t('Common questions')}</Link>
          <Link to="/contact" viewTransition>{t('Contact')}</Link>
          {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}
        </nav>
      </div>
      <div className="wrap footer-end">
        <span>© {year} {site.name}</span>
        <Link to="/privacy" viewTransition>{t('Privacy policy')}</Link>
      </div>
    </footer>
  )
}
