import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Layers3 } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';
import { HeroWorkbench } from '../components/HeroWorkbench';
import { ServiceIcon } from '../components/ServiceIcon';
import { CTABanner } from '../components/CTABanner';

const AUDIENCES = [
  {
    tag: 'USE CASE 01',
    title: 'Shopify-style merchants',
    description:
      'You sell through a Shopify-style store and need a written view of structure, catalog quality, and what should change before a rebuild.',
  },
  {
    tag: 'USE CASE 02',
    title: 'WooCommerce-style merchants',
    description:
      'You need structured store and catalog improvements without an assumption of platform endorsement.',
  },
  {
    tag: 'USE CASE 03',
    title: 'Catalog businesses',
    description:
      'You maintain a large product range and need fields, titles, attributes, and page templates to stay consistent.',
  },
  {
    tag: 'USE CASE 04',
    title: 'Merchants selling across channels',
    description:
      'Your website and marketplaces need to describe the same products accurately and consistently.',
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Read the current store.',
    detail: 'Start with the platform, catalog, pages, and feeds as they exist today.',
  },
  {
    number: '02',
    title: 'Prioritize a short list.',
    detail:
      'Choose improvements from the pages and fields in scope, keeping actual priorities separate from general wishes.',
  },
  {
    number: '03',
    title: 'Outline what can actually run.',
    detail:
      'Specify lifecycle flows the merchant can send. Keep test outlines separate from completed tests.',
  },
  {
    number: '04',
    title: 'Label every figure.',
    detail:
      'Keep baseline figures, variants, calculations, and missing inputs clearly distinguished.',
  },
];

const DELIVERABLES = [
  {
    name: 'Store review note',
    note: 'Current architecture, checkout path, and stay-or-move reasoning.',
  },
  {
    name: 'Field checklist',
    note: 'In-scope catalog attributes, title conventions, and missing facts.',
  },
  {
    name: 'Page review notes',
    note: 'Defined product pages, usability observations, and prioritized fixes.',
  },
  {
    name: 'Lifecycle outline',
    note: 'Triggers, audience rules, message intent, and consent questions.',
  },
  {
    name: 'Feed exception list',
    note: 'Identifier mismatches and missing fields across exported feeds.',
  },
  {
    name: 'Measurement notes',
    note: 'Event definitions and clear separation of baselines from proposals.',
  },
];

export function HomePage() {
  useDocumentHead({
    title: 'Tradewell | Ecommerce Growth and Operations',
    description:
      'Tradewell helps ecommerce businesses make better decisions about their stores, product pages, catalogs, customer messaging, and measurement—with practical reviews and prioritized plans.',
    path: '/',
  });

  return (
    <div>
      {/* 1. HERO SECTION (Mailwright-inspired light grid + dark interactive workbench) */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B5541C]">
                ECOMMERCE GROWTH &amp; OPERATIONS
              </p>
              <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[3.45rem] leading-[1.06] text-[#1C1612]">
                Store, catalog, and lifecycle work a merchant can carry out.
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
                Tradewell helps ecommerce businesses make better decisions about their stores,
                product pages, catalogs, customer messaging, and measurement—with practical reviews
                and prioritized plans.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B5541C] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#964111] focus:outline-none focus:ring-2 focus:ring-[#B5541C] focus:ring-offset-2 focus:ring-offset-[#FAF7F2]"
                >
                  Discuss an ecommerce review
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center rounded-full border border-[#D8CFC0] bg-white px-6 py-3.5 text-sm font-medium text-[#1C1612] transition-colors hover:border-[#B5541C]/50 hover:bg-[#FAF7F2]"
                >
                  See an illustrative scenario
                </Link>
              </div>

              <p className="mt-6 max-w-lg text-xs leading-relaxed text-[#7D7165]">
                Suitable for Shopify-style stores, WooCommerce-style stores, and catalog
                businesses. Tradewell does not claim platform partnerships, certifications, or
                guaranteed commercial outcomes.
              </p>
            </div>

            <div>
              <HeroWorkbench />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO IT IS FOR */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                WHO IT IS FOR
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
                Built for merchants who want their store to work as one system.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#7D7165] border-l border-[#DFD6C7] pl-4">
              Intended use cases for Tradewell’s structured reviews—not a claim of previous client
              engagements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-white p-6 transition-colors hover:border-[#CBBFA9]"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-editorial text-xl text-[#1C1612]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5046]">{item.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F2ECE1]">
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B5541C] hover:text-[#964111]"
                  >
                    Explore use cases
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-[#F2ECE1]/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                SERVICES
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
                Six connected areas of ecommerce operations.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#5A5046]">
              From the store structure to the product feed, Tradewell helps merchants understand
              what needs attention and what should happen next.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-7 transition-all hover:border-[#B5541C]/50 hover:bg-white hover:shadow-md hover:shadow-[#1C1612]/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4DDD0] bg-white text-[#B5541C] group-hover:bg-[#B5541C] group-hover:text-white group-hover:border-[#B5541C] transition-colors">
                      <ServiceIcon slug={service.slug} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#7D7165]">{service.number}</span>
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl leading-snug text-[#1C1612]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5046]">
                    {service.shortSummary}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[#1C1612] group-hover:text-[#B5541C] transition-colors">
                  Read service scope
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE PROBLEM (Visual system diagram) */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                THE PROBLEM
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
                The store, the catalog, and the messages are planned apart.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5A5046]">
                A theme change, a listing spreadsheet, and a lifecycle sketch often come from
                different conversations. Tradewell brings the review together so pages, feeds, and
                messages refer to the same catalog.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  'Recommendations are prioritized rather than presented as an overwhelming wish list.',
                  'A proposed test is kept separate from a completed test.',
                  'Merchants see what is included, what is excluded, and which decisions remain theirs.',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#1C1612]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B5541C]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Architecture Visual */}
            <div className="rounded-3xl border border-[#DFD6C7] bg-[#F2ECE1]/80 p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  {
                    label: 'STOREFRONT',
                    note: 'Navigation, templates, checkout path & redirects',
                  },
                  {
                    label: 'CATALOG',
                    note: 'SKUs, titles, attributes & marketplace parity',
                  },
                  {
                    label: 'MESSAGING',
                    note: 'Permitted audiences, triggers & suppression rules',
                  },
                  {
                    label: 'MEASUREMENT',
                    note: 'Feed identifiers, events & labeled baselines',
                  },
                ].map((panel) => (
                  <div
                    key={panel.label}
                    className="rounded-2xl border border-[#E4DDD0] bg-white p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D7165]">
                      {panel.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#1C1612]">{panel.note}</p>
                  </div>
                ))}
              </div>

              <div className="my-4 flex items-center justify-center">
                <div className="h-6 w-px bg-[#CBBFA9]" />
              </div>

              <div className="rounded-2xl bg-[#1A1410] p-5 text-[#FAF7F2]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Layers3 className="h-4 w-4 text-[#D88C5E]" />
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D88C5E]">
                      ONE TRADEWELL REVIEW FRAMEWORK
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#D4CBC2]">
                  Pages, feeds, imagery handoffs, and lifecycle outlines all reference one shared,
                  accurate catalog record.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE TRADEWELL APPROACH */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-atelier-grid-subtle">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
              OUR APPROACH
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
              Read the store. Prioritize the work. Make the next step clear.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#DFD6C7] bg-[#FAF7F2] p-6"
              >
                <span className="font-mono text-sm font-medium text-[#B5541C]">{step.number}</span>
                <h3 className="mt-4 font-editorial text-xl text-[#1C1612]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5046]">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC0] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1612] hover:border-[#B5541C]/50 transition-colors"
            >
              Read our full approach
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. DELIVERABLES */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.3fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                DELIVERABLES
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
                Plans, checklists, and clearly labeled numbers.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5046]">
                Every engagement produces concrete working documents your team can review, approve,
                and carry out. Exact deliverables depend on the agreed scope.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {DELIVERABLES.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-[#E4DDD0] bg-white p-5"
                >
                  <h3 className="font-sans text-sm font-semibold text-[#1C1612]">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5046]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ILLUSTRATIVE WORK */}
      <section className="py-20 lg:py-24 border-b border-[#E4DDD0] bg-[#F2ECE1]/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-3xl bg-[#1A1410] p-8 sm:p-12 text-[#FAF7F2] border border-[#32271F]">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <span className="inline-block rounded-full border border-[#B5541C]/50 bg-[#B5541C]/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0A475]">
                  ILLUSTRATIVE SCENARIO · FICTIONAL EXAMPLE
                </span>
                <h2 className="mt-4 font-editorial text-3xl sm:text-4xl leading-[1.14] text-[#FAF7F2]">
                  See how a review could take shape.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#C7BDB2]">
                  Explore a fictional ecommerce example showing how page reviews, prioritized fixes,
                  and test outlines can be presented without pretending a test has already happened.
                </p>
                <div className="mt-7">
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 rounded-full bg-[#B5541C] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#964111] transition-colors"
                  >
                    Explore the illustrative scenario
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#352A22] bg-[#221A14] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A89B8F]">
                  EXAMPLE SUMMARY (NOT A CLIENT RESULT)
                </p>
                <div className="mt-4 divide-y divide-[#32271F] text-sm">
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#C7BDB2]">Product pages reviewed</span>
                    <span className="font-mono text-[#FAF7F2]">20 (fictional)</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#C7BDB2]">Usability fixes prioritized</span>
                    <span className="font-mono text-[#FAF7F2]">5 (not shipped)</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#C7BDB2]">A/B tests outlined</span>
                    <span className="font-mono text-[#FAF7F2]">2 (not run)</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#C7BDB2]">Mock baseline vs. mock variant</span>
                    <span className="font-mono text-[#F0A475]">2.0% → 2.3%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSIGHTS */}
      <section className="py-20 lg:py-24 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                INSIGHTS
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl leading-[1.15] text-[#1C1612]">
                Notes on ecommerce review and measurement.
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1612] hover:text-[#B5541C] transition-colors"
            >
              All insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group rounded-2xl border border-[#E4DDD0] bg-white p-7 transition-all hover:border-[#B5541C]/50 hover:shadow-md hover:shadow-[#1C1612]/5"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-4 font-editorial text-2xl leading-snug text-[#1C1612] group-hover:text-[#B5541C] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5046]">{article.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1612]">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5 text-[#B5541C]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <CTABanner />
    </div>
  );
}
