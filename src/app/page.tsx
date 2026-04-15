import HeroSlider from '@/components/HeroSlider'
import FeaturedDishes from '@/components/FeaturedDishes'
import LocationsSection from '@/components/LocationsSection'
import PairingsSection from '@/components/PairingsSection'
import AboutSection from '@/components/AboutSection'
import GallerySection from '@/components/GallerySection'
import ReviewsSection from '@/components/ReviewsSection'
import PrivateEventsSection from '@/components/PrivateEventsSection'
import PressSection from '@/components/PressSection'
import StatsBar from '@/components/StatsBar'

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <StatsBar />
      <FeaturedDishes />
      <LocationsSection />
      <PairingsSection />
      <AboutSection />
      <GallerySection />
      <ReviewsSection />
      <PrivateEventsSection />
      <PressSection />
    </>
  )
}
