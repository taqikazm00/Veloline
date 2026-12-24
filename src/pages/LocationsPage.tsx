import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import StateMap from '../components/StateMap'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function LocationsPage() {
  usePageMeta('Locations', 'Larkfield RCM supports medical practices across the United States, with offices in the USA, Barcelona, and Pakistan.')
  return (
    <>
      <PageIntro title="Serving practices across the USA" lead="We work with medical practices nationwide, with a head office in the USA and sub-offices in Barcelona and Pakistan." photo={photos.team} />
      <section className="locations"><div className="wrap"><StateMap /></div></section>
      <ClosingCall title="Let's talk about your practice" text="Tell us where you are and which payers you bill most." />
    </>
  )
}
