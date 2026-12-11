import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Aurexem.',
};

export default function PrivacyPage() {
  return (
    <section className="px-6 pt-40 pb-28 max-w-3xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Privacy Policy</h1>
      <div className="space-y-6 text-sm text-white/60 leading-relaxed">
        <p>
          This is a placeholder Privacy Policy. Replace this content with your
          actual privacy practices before launching the site publicly —
          covering what data you collect (e.g. via the contact form), how
          it&apos;s stored, and how people can request its removal.
        </p>
        <p>
          Aurexem collects only the information visitors voluntarily submit
          through the contact form (name, email, and project details) in
          order to respond to inquiries. This information is not sold or
          shared with third parties.
        </p>
        <p>
          For questions about this policy, contact{' '}
          <a href="mailto:akshita666saini@gmail.com." className="text-accent-blue hover:underline">
            akshita666saini@gmail.com.
          </a>
          .
        </p>
      </div>
    </section>
  );
}
