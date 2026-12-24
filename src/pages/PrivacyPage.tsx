import { usePageMeta } from '../lib/usePageMeta'
import { site } from '../data/site'
import { useLocale } from '../lib/i18n'

export default function PrivacyPage() {
  const { t } = useLocale()
  usePageMeta('Privacy policy', 'What this website collects, why, and how to ask us about it.')

  return (
    <>
      <section className="legal-head"><div className="wrap"><h1>{t('Privacy policy')}</h1><p>{t('Last updated December 22, 2026')}</p></div></section>
      <section className="legal">
        <div className="wrap">
          <p>{t(`This policy covers the ${site.name} website. It explains what we collect when you visit or write to us, and what we do with it.`)}</p>

          <h2>{t('What you send us')}</h2>
          <p>{t('The contact form asks for your name, work email, practice name if you choose to give it, the service you’re interested in and your message. If you email us, we receive your address and whatever you write.')}</p>

          <h2>{t('The chat')}</h2>
          <p>{t('The chat on this site is automated. It answers from information already on the site, and what you type stays in your browser. We don’t receive or store it.')}</p>

          <h2>{t('How we use your details')}</h2>
          <p>{t('We use what you send us to answer your inquiry and discuss our services with you. We don’t sell them.')}</p>

          <h2>{t('Please don’t send patient information')}</h2>
          <p>{t('This website is for business inquiries only. Don’t include patient names, claims, records or any other health information in the form or in an email. If you do so by mistake, tell us and we’ll delete it.')}</p>

          <h2>{t('Companies that help run this site')}</h2>
          <p>{t('Our hosting provider delivers these pages, and the photos are delivered by Unsplash. Like most web services, they receive technical details such as your IP address and browser type. Messages may pass through a form or email provider on their way to us.')}</p>

          <h2>{t('Cookies')}</h2>
          <p>{t('We don’t use advertising or analytics cookies. The site may store your scroll position in your browser so the Back button returns you to the right place.')}</p>

          <h2>{t('How long we keep it')}</h2>
          <p>{t('We keep inquiries for as long as we need them to respond and to keep ordinary business records.')}</p>

          <h2>{t('Your choices')}</h2>
          <p>{t('You can ask us what we hold about you, or ask us to correct or delete it. Write to')} <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

          <h2>{t('Changes')}</h2>
          <p>{t('If we change this policy, we’ll update this page and the date at the top.')}</p>
        </div>
      </section>
    </>
  )
}
