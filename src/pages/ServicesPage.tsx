import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTABanner } from '../components/CTABanner';

const SCOPE_PILLARS = [
  'Who it is for',
  'What is included',
  'What is not included',
  'What the merchant needs to supply',
  'What the engagement produces',
  'How progress is assessed',
];

export function ServicesPage() {
  useDocumentHead({
    title: 'Services | Tradewell',
    description:
      'Ecommerce services built around the work merchants can actually carry out across store planning, catalog listings, product pages, lifecycle outlines, analytics feeds, and imagery coordination.',
    path: '/services',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                SERVICES OVERVIEW
              </p>
              <h1 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
                Ecommerce services built around the work merchants can actually carry out.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
                Each service is scoped as practical operational work—never a guaranteed growth
                package or an open-ended wish list.
              </p>
            </div>

            <div className="rounded-2xl border border-[#DFD6C7] bg-white p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                EVERY SERVICE CLEARLY DEFINES
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {SCOPE_PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#1C1612]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B5541C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Six Services Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="rounded-3xl border border-[#E4DDD0] bg-white p-7 sm:p-9 transition-colors hover:border-[#CBBFA9]"
            >
              <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4DDD0] bg-[#FAF7F2] text-[#B5541C]">
                      <ServiceIcon slug={service.slug} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#7D7165]">
                      SERVICE {service.number}
                    </span>
                  </div>
                  <h2 className="mt-4 font-editorial text-2xl sm:text-3xl text-[#1C1612]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5A5046]">
                    {service.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F2ECE1] bg-[#FAF7F2] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                    TYPICAL DELIVERABLES
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#1C1612]">
                    {service.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[#B5541C] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex lg:justify-end">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1410] px-5 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#B5541C] transition-colors"
                  >
                    View scope
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
