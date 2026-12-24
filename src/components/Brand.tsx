import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useLocale } from '../lib/i18n'

export default function Brand({ onClick }: { onClick?: () => void }) {
  const { t } = useLocale()
  return (
    <Link className="brand" to="/" viewTransition onClick={onClick} aria-label={t(`${site.name} home`)}>
      <img className="brand-logo" src="/Larkfield-logo.svg" alt="" />
    </Link>
  )
}
