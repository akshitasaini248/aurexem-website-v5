'use client';

import { services } from '../../components/ServicesOverview';
import Link from 'next/link';

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    return (
      <section className="px-6 py-28 text-center bg-[#FAF7F2] min-h-screen">
        <h1 className="text-2xl font-semibold text-gray-800">Service not found</h1>
        <Link href="/services" className="text-blue-600 underline mt-4 inline-block">
          Back to all services
        </Link>
      </section>
    );
  }

  const Icon = service.icon;

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Hero Section */}
      <section className="px-6 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          <Link href="/services" className="text-sm text-blue-600 underline mb-8 inline-block">
            ← Back to all services
          </Link>
          <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
            <Icon size={30} className="text-blue-600" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">{service.title}</h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">{service.desc}</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">What's included</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.features?.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <span className="text-blue-600 text-lg mt-0.5">✓</span>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Work Showcase Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3 text-gray-900">See our work</h2>
          <p className="text-gray-600 mb-8">
            Real projects built with the same care and craftsmanship you'll get.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
              <a
              href="https://aurexem-website-v5-4iyi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow bg-[#FAF7F2]"
              >
              <h3 className="font-semibold text-gray-900 mb-2">Aurexem Website</h3>
              <p className="text-sm text-gray-600">Next.js 14, Tailwind, Framer Motion + AI chat integration</p>
            </a>
             <a
              href="https://akshitasaini248.github.io/Akshita-saini-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow bg-[#FAF7F2]"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Portfolio Projects</h3>
              <p className="text-sm text-gray-600">15+ deployed projects — landing pages, apps, and more</p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center bg-blue-600 rounded-3xl py-14 px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Let's build something great together. Get a free quote for your project today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white text-blue-600 px-8 py-3 font-medium hover:bg-blue-50 transition-colors"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}