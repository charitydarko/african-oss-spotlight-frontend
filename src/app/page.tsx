import { HeroSection } from '@/components/home/hero-section';
import { MissionSection } from '@/components/home/mission-section';
import { FeaturedCreators } from '@/components/home/featured-creators';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { HowItWorks } from '@/components/home/how-it-works';

export default function Home() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <FeaturedCreators />
      <FeaturedProjects />
      <HowItWorks />
    </>
  );
}
