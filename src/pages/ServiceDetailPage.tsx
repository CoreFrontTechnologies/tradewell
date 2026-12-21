import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MinusCircle, ChevronDown } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { getServiceBySlug, SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTABanner } from '../components/CTABanner';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useDocumentHead({
    title: service ? service.pageTitle : 'Services | Tradewell',
    description: service
      ? service.description
      : 'Tradewell ecommerce growth and operations services.',
    path: service ? `/services/${service.slug}` : '/services',
  });

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <div>
      {/* Hero */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5046] hover:text-[#1C1612] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD6C7] bg-white text-[#B5541C]">
                  <ServiceIcon slug={service.slug} className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                  SERVICE {service.number} · {service.title}
                </span>
              </div>
              <h1 className="mt-5 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
                {service.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B5541C] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#964111] transition-colors"
                >
                  Discuss this service
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center rounded-full border border-[#D8CFC0] bg-white px-6 py-3.5 text-sm font-medium text-[#1C1612] hover:border-[#B5541C]/50 transition-colors"
                >
                  See an illustrative scenario
                </Link>
              </div>
            </div>

            {/* Who it is for + Problem */}
            <div className="rounded-3xl border border-[#DFD6C7] bg-white p-6 sm:p-7 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                  WHO IT IS FOR
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1C1612]">{service.whoItIsFor}</p>
              </div>
              <div className="border-t border-[#E4DDD0] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                  THE PROBLEM BEING ADDRESSED
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5046]">{service.problem}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Included vs. Excluded */}
      <section className="py-16 sm:py-20 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E4DDD0] bg-white p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                INCLUDED WORK
              </p>
              <h2 className="mt-2 font-editorial text-2xl text-[#1C1612]">What is in scope</h2>
              <ul className="mt-6 space-y-3.5">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1612]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B5541C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#DFD6C7] bg-[#F2ECE1]/70 p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D7165]">
                EXCLUDED WORK
              </p>
              <h2 className="mt-2 font-editorial text-2xl text-[#1C1612]">What is not included</h2>
              <ul className="mt-6 space-y-3.5">
                {service.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#5A5046]">
                    <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7D7165]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Merchant Supplies */}
      <section className="py-16 sm:py-20 border-b border-[#E4DDD0] bg-[#F2ECE1]/50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                DELIVERABLES
              </p>
              <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">
                What the engagement produces
              </h2>
              <div className="mt-6 space-y-3">
                {service.deliverables.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#E4DDD0] bg-white px-5 py-4"
                  >
                    <span className="font-mono text-xs text-[#B5541C]">0{idx + 1}</span>
                    <span className="text-sm font-medium text-[#1C1612]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D7165]">
                MERCHANT INPUTS
              </p>
              <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">
                What the merchant supplies
              </h2>
              <div className="mt-6 space-y-3">
                {service.merchantSupplies.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[#DFD6C7] bg-[#FAF7F2] px-5 py-4 text-sm leading-relaxed text-[#5A5046]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Measurement */}
      <section className="py-16 sm:py-20 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
              HOW THE ENGAGEMENT WORKS
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">
              A four-step sequence
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E4DDD0] bg-white p-6"
              >
                <span className="font-mono text-xs text-[#B5541C]">STEP 0{idx + 1}</span>
                <h3 className="mt-3 font-editorial text-xl text-[#1C1612]">{item.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5046]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Measurement Note */}
          <div className="mt-10 rounded-2xl bg-[#1A1410] p-7 sm:p-8 text-[#FAF7F2]">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D88C5E]">
              HOW PROGRESS IS MEASURED
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E5DDD3]">
              {service.measurement}
            </p>
          </div>
        </div>
      </section>

      {/* Service FAQ + Related Services */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
              RELEVANT QUESTIONS
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">Service FAQ</h2>
            <div className="mt-6 space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[#1C1612]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#7D7165] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#F2ECE1] px-5 py-4 text-sm leading-relaxed text-[#5A5046]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D7165]">
              CONNECTED WORK
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">Related services</h2>
            <div className="mt-6 space-y-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="block rounded-2xl border border-[#E4DDD0] bg-white p-6 hover:border-[#B5541C]/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#B5541C]">SERVICE {rel.number}</span>
                    <ArrowRight className="h-4 w-4 text-[#7D7165]" />
                  </div>
                  <h3 className="mt-2 font-editorial text-xl text-[#1C1612]">{rel.title}</h3>
                  <p className="mt-1.5 text-sm text-[#5A5046]">{rel.shortSummary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
