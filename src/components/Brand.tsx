import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useLocale } from '../lib/i18n'

export default function Brand({ onClick }: { onClick?: () => void }) {
  const { t } = useLocale()
  return (
    <Link className="brand" to="/" viewTransition onClick={onClick} aria-label={t(`${site.name} home`)}>
      <img className="brand-logo brand-logo-dark" src="/Veloline-MD-logo.png?v=2" alt="" />
      <img className="brand-logo brand-logo-white" src="/Veloline-MD-logo-white.svg" alt="" />
    </Link>
  )
}
