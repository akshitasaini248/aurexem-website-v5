import { services } from '../../components/ServicesOverview';
import Link from 'next/link';

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    return (
      <section className="px-6 py-28 text-center">
        <h1 className="text-2xl font-semibold">Service not found</h1>
        <Link href="/services" className="text-accent-blue underline mt-4 inline-block">
          Back to all services
        </Link>
      </section>
    );
  }

  const Icon = service.icon;

  return (
    <section className="px-6 py-28 bg-light-bg">
      <div className="max-w-3xl mx-auto">
        <Link href="/services" className="text-sm text-accent-blue underline mb-8 inline-block">
          ← Back to all services
        </Link>
        <div className="w-14 h-14 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-6">
          <Icon size={28} className="text-accent-blue" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-4">{service.title}</h1>
        <p className="text-lg text-light-muted leading-relaxed mb-8">{service.desc}</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-accent-blue text-white px-6 py-3 font-medium"
        >
          Get a Quote
        </Link>
      </div>
    </section>
  );
}