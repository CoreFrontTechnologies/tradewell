import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Send, BarChart2 } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { CTABanner } from '../components/CTABanner';

const STAGES = [
  {
    number: '01',
    title: 'Read the current store',
    body: 'Start with the platform, catalog, pages, and feeds as they are today.',
    detail:
      'Before recommending a redesign or migration, Tradewell documents what is currently live, how product records are structured, and which analytics events actually fire.',
  },
  {
    number: '02',
    title: 'Prioritize a short list',
    body: 'Choose fixes based on the pages and fields in scope. Keep practical priorities separate from general wishes.',
    detail:
      'Instead of handing over an overwhelming backlog, recommendations are ranked so the merchant team knows what to address first and what can wait.',
  },
  {
    number: '03',
    title: 'Outline what can actually run',
    body: 'Lifecycle flows must be specified for audiences the merchant is allowed to contact. Test outlines remain outlines until a real test is designed and run.',
    detail:
      'Proposed experiments are kept strictly separate from completed tests, and lifecycle messages are planned only for systems and audiences the merchant controls.',
  },
  {
    number: '04',
    title: 'Label every figure',
    body: 'Keep baselines, variants, calculations, and missing inputs in separate statements.',
    detail:
      'Whether reviewing real exports or walking through an illustrative example, Tradewell separates mock arithmetic from measured results and names what data is missing.',
  },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Name the platform without a badge',
    description:
      'Shopify-style and WooCommerce-style work is described plainly. Do not claim partnership or certification.',
  },
  {
    icon: Send,
    title: 'Send only what the merchant can send',
    description:
      'Email and SMS implementation stays within flows the client can send using systems they control.',
  },
  {
    icon: BarChart2,
    title: 'Keep sample rates labeled',
    description:
      'Show the arithmetic of a mock comparison and clearly identify the information it does not contain.',
  },
];

export function ApproachPage() {
  useDocumentHead({
    title: 'Our Approach | Tradewell',
    description:
      'Understand what exists before deciding what changes. Tradewell’s four-stage ecommerce review process and operating principles.',
    path: '/approach',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
            OUR APPROACH
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Understand what exists before deciding what changes.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
            A structured four-stage method designed to turn store, catalog, messaging, and feed
            complexity into a clear plan a merchant can review and carry out.
          </p>
        </div>
      </section>

      {/* Four-Stage Numbered Sequence */}
      <section className="py-16 sm:py-20 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-6">
          {STAGES.map((stage) => (
            <div
              key={stage.number}
              className="rounded-3xl border border-[#E4DDD0] bg-white p-7 sm:p-9 grid gap-6 md:grid-cols-[120px_1fr_1.1fr] md:items-start"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A1410] font-mono text-sm font-medium text-[#FAF7F2]">
                  {stage.number}
                </span>
              </div>
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1612]">{stage.title}</h2>
                <p className="mt-2 text-sm font-medium text-[#B5541C]">{stage.body}</p>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#5A5046]">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Supporting Principles */}
      <section className="py-16 sm:py-20 bg-[#F2ECE1]/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
            OPERATING PRINCIPLES
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl text-[#1C1612]">
            Three boundaries we keep explicit.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-[#DFD6C7] bg-[#FAF7F2] p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD6C7] bg-white text-[#B5541C]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-editorial text-xl text-[#1C1612]">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5046]">{p.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A1410] px-6 py-3.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#B5541C] transition-colors"
            >
              See how this looks in an illustrative scenario
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
