import { mapRows } from '../data/locations'
import { site } from '../data/site'
import { useLocale } from '../lib/i18n'

/** U.S. tile map showing nationwide coverage and office locations. */
export default function StateMap() {
  const { t } = useLocale()
  return (
    <div className="locations-grid">
      <div className="tile-map" role="img" aria-label={t('Map of the United States showing nationwide coverage')}>
        {mapRows.flatMap((row, y) => row.map((tile, x) => {
          if (tile === '..') return null
          const place = { gridColumn: x + 1, gridRow: y + 1 }
          return <span key={tile} style={place} aria-hidden="true">{tile}</span>
        }))}
      </div>
      <div className="state-card" aria-live="polite">
        <h3>USA</h3>
        <p>{t('We work with medical practices across the United States.')}</p>
        <dl>
          <div><dt>{t('Head office')}</dt><dd>{site.location}</dd></div>
          <div><dt>{t('Sub-offices')}</dt><dd>{site.subOffices.map((office) => <span key={office} className="office-name">{t(office)}</span>)}</dd></div>
        </dl>
      </div>
    </div>
  )
}
