import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import WhyChooseSection from './components/WhyChooseSection';
import ServicesOverview from './components/ServicesOverview';
import FeaturedProjects from './components/FeaturedProjects';
import TechStack from './components/TechStack';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <WhyChooseSection />
      <ServicesOverview />
      <FeaturedProjects />
      <TechStack />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
