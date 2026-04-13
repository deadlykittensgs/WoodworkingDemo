import usePageTitle from '../hooks/usePageTitle'
import ImageSlider from '../components/ImageSlider'
import HeadshotSection from '../components/HeadshotSection'
import JoinUsSection from '../components/JoinUsSection'
import MapSection from '../components/MapSection'

export default function Home() {
  usePageTitle(null)
  return (
    <main>
      <ImageSlider />
      <HeadshotSection />
      <JoinUsSection />
      <MapSection />
    </main>
  )
}
