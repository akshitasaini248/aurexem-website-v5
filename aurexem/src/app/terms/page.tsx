import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Aurexem.',
};

export default function TermsPage() {
  return (
    <section className="px-6 pt-40 pb-28 max-w-3xl mx-auto">
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Terms of Service</h1>
      <div className="space-y-6 text-sm text-white/60 leading-relaxed">
        <p>
          This is a placeholder Terms of Service page. Replace this with your
          actual terms before launching publicly — covering project scope,
          payment terms, revisions, timelines, and ownership of delivered
          code.
        </p>
        <p>
          By engaging Aurexem for a project, the client agrees to the scope,
          pricing, and timeline outlined in the project proposal. Final source
          code is handed over to the client upon full payment.
        </p>
        <p>
          For questions about these terms, contact{' '}
          <a href="mailto:akshita666saini@gmail.com." className="text-accent-blue hover:underline">
            akshita666saini@gmail.com.
          </a>
          .
        </p>
      </div>
    </section>
  );
}
