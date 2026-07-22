import type { Metadata } from 'next';
import ContactHero from './components/ContactHero';
import ContactContent from './components/ContactContent';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Aurexem to start your website project.',
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactContent />
    </>
  );
}
