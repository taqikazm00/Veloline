import { faqs } from '../data/faqs'
import { useLocale } from '../lib/i18n'

export default function Faq() {
  const { t } = useLocale()
  return (
    <div className="faq">
      {faqs.map((item) => (
        <details key={item.question} name="faq">
          <summary>{t(item.question)}</summary>
          <p>{t(item.answer)}</p>
        </details>
      ))}
    </div>
  )
}
