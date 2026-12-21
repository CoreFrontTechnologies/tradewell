import { MinusCircle, Building2 } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { CTABanner } from '../components/CTABanner';

const NOT_CLAIMED = [
  'No platform partnership or certification.',
  'No in-house photo studio.',
  'No published client roster or testimonials.',
  'No verified headcount or staff biographies.',
  'No verified founding year.',
  'No confirmed public domain.',
  'No guaranteed revenue or conversion outcomes.',
];

export function AboutPage() {
  useDocumentHead({
    title: 'About | Tradewell',
    description:
      'About Tradewell, an ecommerce growth and operations consultancy operated as a brand of Nxtfluencez LLC.',
    path: '/about',
  });

  return (
    <div>
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">ABOUT</p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            About Tradewell.
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-base sm:text-lg leading-relaxed text-[#5A5046]">
            <p>
              Tradewell works on ecommerce growth and operations for merchants who sell through
              Shopify-style stores, WooCommerce-style stores, or other catalog businesses.
            </p>
            <p>
              The work covers store improvement and migration planning, catalog and marketplace
              listings, product-page and conversion reviews, email and SMS lifecycle outlines,
              analytics and feed quality, and imagery coordination.
            </p>
            <p className="text-[#1C1612] font-medium">
              Tradewell’s focus is practical: understand what is already in place, identify the
              work that matters, and create clear plans merchants can carry out.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 lg:grid-cols-2">
          {/* What Tradewell does not claim */}
          <div className="rounded-3xl border border-[#DFD6C7] bg-white p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
              TRANSPARENCY
            </p>
            <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">
              What Tradewell does not claim
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5046]">
              To keep scope and expectations clear from the start, Tradewell does not publish or
              claim any of the following:
            </p>
            <ul className="mt-6 space-y-3">
              {NOT_CLAIMED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#1C1612]">
                  <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7D7165]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Entity */}
          <div className="rounded-3xl bg-[#1A1410] p-7 sm:p-9 text-[#FAF7F2] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#D88C5E]">
                <Building2 className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-[0.16em]">LEGAL ENTITY</span>
              </div>
              <h2 className="mt-3 font-editorial text-3xl text-[#FAF7F2]">Nxtfluencez LLC</h2>
              <p className="mt-4 text-base leading-relaxed text-[#D4CBC2]">
                Tradewell is a brand of Nxtfluencez LLC, a limited liability company registered in
                Delaware, United States.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#352A22] bg-[#221A14] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0A475]">
                COMPANY ADDRESS
              </p>
              <address className="mt-2 not-italic text-sm leading-relaxed text-[#FAF7F2]">
                8 The Green<br />
                STE A<br />
                Dover, DE 19901<br />
                United States
              </address>
              <p className="mt-3 text-xs leading-relaxed text-[#A89B8F]">
                This is the company address supplied for the website and is not presented as a
                visitor office.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
