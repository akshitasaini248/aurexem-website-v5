import type { Metadata } from 'next';
import ServicesHero from './components/ServicesHero';
import ServicesGrid from './components/ServicesGrid';
import ServicesCTA from './components/ServicesCTA';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Business websites, landing pages, React & Next.js development, redesigns, maintenance, and REST API integration — built by Aurexem.',
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServicesCTA />
    </>
  );
}
