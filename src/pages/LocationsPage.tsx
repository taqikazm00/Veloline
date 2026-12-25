import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import StateMap from '../components/StateMap'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function LocationsPage() {
  usePageMeta('Locations', 'Veloline MD supports medical practices across the United States from its U.S. head office.')
  return (
    <>
      <PageIntro title="Serving practices across the USA" lead="We work with medical practices nationwide from our U.S. head office." photo={photos.team} />
      <section className="locations"><div className="wrap"><StateMap /></div></section>
      <ClosingCall title="Let's talk about your practice" text="Tell us where you are and which payers you bill most." />
    </>
  )
}
