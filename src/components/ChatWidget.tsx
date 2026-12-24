import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { denials } from '../data/denials'
import { faqs } from '../data/faqs'
import { services } from '../data/services'
import { site } from '../data/site'
import { specialties } from '../data/specialties'
import { formatList, useLocale, type Language } from '../lib/i18n'

type Action = { label: string; ask?: string; to?: string }
type Reply = { text: string; actions?: Action[] }
type Message = Reply & { from: 'visitor' | 'assistant' }

const usStates = /\b(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new (hampshire|jersey|mexico|york)|(north|south) (carolina|dakota)|ohio|oklahoma|oregon|pennsylvania|rhode island|tennessee|texas|utah|vermont|virginia|washington|wisconsin|wyoming)\b/
const contact: Action = { label: 'Leave a message', to: '/contact' }
const start: Action[] = [
  { label: 'What do you do?', ask: 'What services do you offer?' },
  { label: 'What does it cost?', ask: 'How much does it cost?' },
  { label: 'A claim was denied', ask: 'A claim was denied' },
  { label: 'Where do you work?', ask: 'Which states do you serve?' },
  { label: 'Talk to a person', ask: 'I want to talk to a person' },
]
/** Answers come from the site's own content. Nothing typed here is sent anywhere. */
function answer(input: string, language: Language, t: (text: string) => string): Reply {
  const text = input.toLowerCase()
  const has = (...words: string[]) => words.some((word) => new RegExp(`\\b${word}`).test(text))

  if (has('dob', 'mrn', 'ssn', 'date of birth', 'patient name', 'fecha de nacimiento', 'nombre del paciente', 'número de historia') || /\d{7,}/.test(text.replace(/[\s()-]/g, ''))) {
    return { text: t('Please don’t type patient or personal ID details here. Tell me the general problem instead, without names or numbers.'), actions: start }
  }
  const code = denials.find((item) => new RegExp(`\\b(co\\W?)?${item.code.slice(3)}\\b`).test(text))
  if (code) return { text: `${code.code}: ${t(code.plain)} ${t(code.detail)} ${t('Next step:')} ${t(code.next)}`, actions: [{ label: 'Denial management', to: '/services/denial-management' }, contact] }
  if (has('person', 'human', 'call', 'phone', 'email', 'contact', 'talk', 'speak', 'agent', 'meeting', 'persona', 'humano', 'llamar', 'teléfono', 'telefono', 'correo', 'contacto', 'hablar', 'reunión', 'reunion')) {
    const text = language === 'es'
      ? `Puedes contactar con nuestro equipo en ${site.email}${site.phone ? ` o en el ${site.phone}` : ''}, o dejarnos un mensaje en la página de contacto.`
      : `You can reach our team at ${site.email}${site.phone ? ` or ${site.phone}` : ''}, or leave a message on the contact page.`
    return { text, actions: [contact] }
  }
  if (has('cost', 'price', 'pricing', 'fee', 'quote', 'rate', 'charge', 'how much', 'percent', 'coste', 'precio', 'presupuesto', 'tarifa', 'cuánto', 'cuanto')) return { text: t(faqs[2].answer), actions: [{ label: 'Ask for a quote', to: '/contact' }] }
  const specialty = specialties.find((item) => text.includes(t(item.name).toLowerCase()))
  if (specialty) {
    const response = language === 'es'
      ? `Sí, apoyamos en ${t(specialty.name).toLowerCase()}. Lo primero que revisamos: ${t(specialty.check)}`
      : `Yes, we support ${specialty.name.toLowerCase()}. What we check first: ${specialty.check}`
    return { text: response, actions: [{ label: 'All specialties', to: '/specialties' }, contact] }
  }
  if (has('specialt', 'especialidad', 'especialidades')) return { text: `${t('We support')} ${formatList(specialties.map((item) => t(item.name).toLowerCase()), language)}${t('. If yours isn’t listed, ask us.')}`, actions: [{ label: 'See specialties', to: '/specialties' }, contact] }
  if (usStates.test(text)) return { text: t('Yes, we work with medical practices across the United States.'), actions: [{ label: 'See our locations', to: '/locations' }, contact] }
  if (has('state', 'where', 'location', 'office', 'area', 'estado', 'dónde', 'donde', 'ubicación', 'ubicacion', 'oficina', 'trabajan', 'trabaja')) {
    const response = language === 'es'
      ? `Nuestra oficina principal está en ${site.location}, con oficinas secundarias en ${formatList(site.subOffices.map(t), language)}. Trabajamos con consultorios médicos de todo Estados Unidos.`
      : `Our head office is in ${site.location}, with sub-offices in ${formatList(site.subOffices.map(t), language)}. We work with medical practices across the United States.`
    return { text: response, actions: [{ label: 'See our locations', to: '/locations' }, contact] }
  }
  if (has('denied', 'denial', 'reject', 'appeal', 'denegada', 'denegación', 'rechazada', 'apelación', 'apelacion')) return { text: t('Sorry, that’s frustrating. Which code is on the remittance? I can explain these three.'), actions: [...denials.map((item) => ({ label: item.code, ask: item.code })), { label: 'It’s another code', to: '/contact' }] }
  if (has('ehr', 'emr', 'software', 'epic', 'system', 'sistema', 'programa')) return { text: t(faqs[1].answer), actions: [contact] }
  if (has('hipaa', 'privacy', 'secure', 'security', 'safe', 'privacidad', 'seguridad', 'seguro')) return { text: t(faqs[4].answer), actions: [{ label: 'Privacy policy', to: '/privacy' }] }
  if (has('start', 'begin', 'onboard', 'sign up', 'switch', 'empezar', 'comenzar', 'iniciar', 'contratar')) return { text: t(faqs[3].answer), actions: [contact] }
  const service = services.find((item) => text.includes(t(item.title).toLowerCase()))
  if (service) return { text: t(service.text), actions: [{ label: service.title, to: `/services/${service.slug}` }, contact] }
  if (has('service', 'offer', 'do you do', 'help with', 'billing', 'claim', 'servicio', 'ofrecen', 'ayuda', 'facturación', 'facturacion', 'reclamación', 'reclamacion')) return { text: `${t('We help with')} ${formatList(services.map((item) => t(item.title).toLowerCase()), language)}${t('. You can take one or several.')}`, actions: [{ label: 'See services', to: '/services' }, contact] }
  if (has('hi', 'hello', 'hey', 'thank', 'hola', 'gracias', 'buenos días', 'buenas')) return { text: t('Hello! What can I help you with?'), actions: start }
  return { text: t('I don’t have an answer for that, but our team can help. Leave a message, or pick one of these.'), actions: [contact, ...start.slice(0, 4)] }
}

export default function ChatWidget() {
  const locale = useLocale()
  return <ChatWidgetContent key={locale.language} language={locale.language} t={locale.t} />
}

function ChatWidgetContent({ language, t }: { language: Language; t: (text: string) => string }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{
    from: 'assistant',
    text: t(`Hi, I’m ${site.shortName}’s automated assistant. I can answer common questions or point you to a person. Please don’t share patient details here.`),
    actions: start,
  }])
  const [draft, setDraft] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true })
  }, [open])
  useEffect(() => {
    const last = log.current?.lastElementChild?.previousElementSibling as HTMLElement | null
    if (messages.length > 1 && last) log.current!.scrollTo({ top: last.offsetTop - 12, behavior: 'smooth' })
  }, [messages])

  function ask(text: string) {
    if (!text.trim()) return
    setMessages((current) => [...current, { from: 'visitor', text: text.trim() }, { from: 'assistant', ...answer(text, language, t) }])
    setDraft('')
  }
  function submit(event: FormEvent) {
    event.preventDefault()
    ask(draft)
  }
  function close() {
    setOpen(false)
    launcher.current?.focus()
  }

  return (
    <div className="chat" onKeyDown={(event) => { if (event.key === 'Escape' && open) close() }}>
      {open && (
        <section className="chat-panel" role="dialog" aria-label={`${t('Chat with')} ${site.name}`}>
          <header>
            <div><strong>{t('Ask Larkfield RCM')}</strong><span>{t('Automated assistant')}</span></div>
            <button type="button" aria-label={t('Close chat')} onClick={close}><X /></button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-live="polite" tabIndex={0}>
            {messages.map((message, index) => (
              <div key={index} className={`chat-message from-${message.from}`}>
                <p>{message.text}</p>
                {message.actions && index === messages.length - 1 && (
                  <div className="chat-actions">
                    {message.actions.map((action) => action.to
                      ? <Link key={action.label} to={action.to} viewTransition onClick={() => setOpen(false)}>{t(action.label)}</Link>
                      : <button key={action.label} type="button" onClick={() => ask(t(action.ask!))}>{t(action.label)}</button>)}
                  </div>
                )}
              </div>
            ))}
          </div>
          <form onSubmit={submit}>
            <input ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} aria-label={t('Your question')} placeholder={t('Type a question')} maxLength={300} autoComplete="off" />
            <button type="submit" aria-label={t('Send')}><Send size={20} /></button>
          </form>
        </section>
      )}
      <button ref={launcher} className="chat-launcher" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <MessageCircle size={22} />}<span>{t(open ? 'Close' : 'Chat')}</span>
      </button>
    </div>
  )
}
