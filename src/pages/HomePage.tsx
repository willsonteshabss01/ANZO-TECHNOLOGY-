import { HomeAudienceSection } from '@/src/sections/HomeAudienceSection';
import { HomeCtaSection } from '@/src/sections/HomeCtaSection';
import { HomeHeroSection } from '@/src/sections/HomeHeroSection';
import { HomeInnovationLearningSection } from '@/src/sections/HomeInnovationLearningSection';
import { HomeIntroSection } from '@/src/sections/HomeIntroSection';
import { HomeProductsSection } from '@/src/sections/HomeProductsSection';
import { HomeServicesSection } from '@/src/sections/HomeServicesSection';
import { HomeWhyAnzoSection } from '@/src/sections/HomeWhyAnzoSection';

export function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeIntroSection />
      <HomeServicesSection />
      <HomeProductsSection />
      <HomeAudienceSection />
      <HomeWhyAnzoSection />
      <HomeInnovationLearningSection />
      <HomeCtaSection />
    </>
  );
}
