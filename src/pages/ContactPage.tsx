import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import { photos } from '../data/photos'
import { services } from '../data/services'
import { site } from '../data/site'
import { useLocale } from '../lib/i18n'
import { usePageMeta } from '../lib/usePageMeta'

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error'

export default function ContactPage() {
  const { t } = useLocale()
  usePageMeta('Contact', 'Talk with Veloline MD about coding, billing and denials at your practice.')
  const [status, setStatus] = useState<Status>('idle')
  const [params] = useSearchParams()
  const asked = services.find((service) => service.slug === params.get('service'))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('_gotcha')) return

    // No form service connected yet: hand the message to the visitor's own email app.
    if (!site.formEndpoint) {
      const body = ['name', 'email', 'practice', 'service', 'message'].map((key) => `${key}: ${data.get(key) || '-'}`).join('\n')
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(t('Website inquiry'))}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(site.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageIntro title="Start with a conversation" lead="Tell us a little about your practice and what you’d like to make easier." photo={photos.call} />
      <section className="contact">
        <div className="wrap contact-grid">
          <aside>
            <h2>{t('Prefer email?')}</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{t('Please leave patient names and any other Health-Related details out of your message.')}</p>
          </aside>
          {status === 'sent' || status === 'mail' ? (
            <div className="inquiry inquiry-done" role="status">
              {status === 'sent' && <span className="stamp">{t('Sent')}</span>}
              <h2>{t(status === 'sent' ? 'Thank you. Your message is on its way.' : 'Finish in your email app')}</h2>
              <p>{status === 'sent' ? t('We’ll reply to the email address you gave us.') : <>{t('Your message should now be open in your email app, ready to send. If nothing opened, write to')} {site.email}.</>}</p>
              <button className="button" type="button" onClick={() => setStatus('idle')}>{t('Write another message')}</button>
            </div>
          ) : (
            <form className="inquiry" onSubmit={handleSubmit}>
              <div className="sheet-head"><strong>{t('Practice inquiry')}</strong><span>{t('Required unless marked optional')}</span></div>
              <div className="inquiry-boxes">
                <label>{t('Your name')}<input name="name" autoComplete="name" required /></label>
                <label>{t('Work email')}<input name="email" type="email" autoComplete="email" required /></label>
                <label>{t('Practice (optional)')}<input name="practice" autoComplete="organization" /></label>
                <label>{t('What do you need help with?')}
                  <select name="service" defaultValue={asked ? t(asked.title) : ''} required>
                    <option value="" disabled>{t('Choose a service')}</option>
                    {services.map((service) => <option key={service.slug}>{t(service.title)}</option>)}
                    <option>{t('Something else')}</option>
                  </select>
                </label>
                <label className="wide">{t('What would you like to make easier?')}<textarea name="message" rows={5} required /></label>
                <input className="trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </div>
              <label className="consent"><input type="checkbox" required />{t('You may contact me about this inquiry.')}</label>
              <p className="form-note">{t('See our')} <Link to="/privacy" viewTransition>{t('privacy policy')}</Link>.</p>
              {status === 'error' && <p className="form-error" role="alert">{t('The message didn’t go through. Try again, or email')} {site.email}.</p>}
              <button className="button" type="submit" disabled={status === 'sending'}>{t(status === 'sending' ? 'Sending' : 'Send inquiry')}</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
