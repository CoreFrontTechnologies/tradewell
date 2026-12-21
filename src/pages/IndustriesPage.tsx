import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { CTABanner } from '../components/CTABanner';

export function IndustriesPage() {
  useDocumentHead({
    title: 'Industries and Use Cases | Tradewell',
    description:
      'Designed for Shopify-style stores, WooCommerce-style stores, catalog businesses, and stores preparing a platform move.',
    path: '/industries',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
            INDUSTRIES &amp; USE CASES
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Designed for the realities of modern catalog commerce.
          </h1>
          <div className="mt-6 flex items-start gap-3 max-w-2xl rounded-2xl border border-[#DFD6C7] bg-white px-5 py-4 text-sm text-[#5A5046]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B5541C]" />
            <p>
              These are situations Tradewell’s services are designed for—not a claim of completed
              client projects or published case studies in those categories.
            </p>
          </div>
        </div>
      </section>

      {/* Four distinct editorial compositions */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2] space-y-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          {/* Use Case 1: Shopify-style stores */}
          <div className="rounded-3xl border border-[#E4DDD0] bg-white p-8 sm:p-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                USE CASE 01
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">Shopify-style stores</h2>
              <p className="mt-3 text-base leading-relaxed text-[#5A5046]">
                Improvement and migration planning for merchants using a Shopify-style platform. No
                partnership or certification is claimed.
              </p>
              <Link
                to="/services/store-improvement-and-migration-planning"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1612] hover:text-[#B5541C]"
              >
                See Store &amp; Migration Planning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-6 font-mono text-xs space-y-2.5 text-[#5A5046]">
              <p className="text-[#1C1612] font-medium">TYPICAL FOCUS AREAS</p>
              <p>• Collection &amp; navigation structure</p>
              <p>• Product template consistency</p>
              <p>• Redirect &amp; checkout notes before a theme change</p>
            </div>
          </div>

          {/* Use Case 2: WooCommerce-style stores */}
          <div className="rounded-3xl border border-[#DFD6C7] bg-[#F2ECE1]/70 p-8 sm:p-10 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div className="order-2 lg:order-1 rounded-2xl bg-[#1A1410] p-6 text-xs text-[#D4CBC2] space-y-2.5">
              <p className="font-mono text-[#D88C5E]">INDEPENDENT OPERATIONS REVIEW</p>
              <p>• No platform endorsement or partner badge claimed</p>
              <p>• Catalog attribute cleanup &amp; feed field verification</p>
              <p>• Clear separation of direct fixes vs. platform moves</p>
            </div>
            <div className="order-1 lg:order-2">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                USE CASE 02
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">
                WooCommerce-style stores
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5A5046]">
                Store improvement and catalog work for WooCommerce-style merchants, without platform
                endorsement claims.
              </p>
              <Link
                to="/services/catalog-and-marketplace-listings"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1612] hover:text-[#B5541C]"
              >
                See Catalog &amp; Marketplace Listings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Use Case 3: Catalog businesses */}
          <div className="rounded-3xl border border-[#E4DDD0] bg-white p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                  USE CASE 03
                </span>
                <h2 className="mt-2 font-editorial text-3xl text-[#1C1612]">Catalog businesses</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5A5046]">
                  Field quality, listing templates, and product-page reviews for companies selling
                  through structured catalogs.
                </p>
                <Link
                  to="/services/product-page-and-conversion-review"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1612] hover:text-[#B5541C]"
                >
                  See Product-Page &amp; Conversion Review
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="rounded-2xl border border-[#E4DDD0] bg-[#FAF7F2] p-5 text-xs space-y-2 text-[#5A5046]">
                <p className="font-mono text-[#1C1612] uppercase">CATALOG DISCIPLINE</p>
                <p>Titles, attributes, SKU identifiers, and imagery handoffs aligned to one shared record.</p>
              </div>
            </div>
          </div>

          {/* Use Case 4: Stores preparing a move */}
          <div className="rounded-3xl bg-[#1A1410] p-8 sm:p-10 text-[#FAF7F2] grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D88C5E]">
                USE CASE 04
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-[#FAF7F2]">
                Stores preparing a move
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#C7BDB2]">
                A clear sequence for redirects, catalog fields, and checkout before a live migration
                is considered.
              </p>
              <Link
                to="/services/analytics-and-feed-quality"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#F0A475] hover:text-white"
              >
                See Analytics &amp; Feed Quality
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-[#352A22] bg-[#221A14] p-6 text-xs text-[#D4CBC2] space-y-2">
              <p className="font-mono text-[#FAF7F2]">PRE-MIGRATION CHECKPOINTS</p>
              <p>01. Document existing URLs and redirect requirements</p>
              <p>02. Verify catalog fields and variant identifiers</p>
              <p>03. Confirm checkout owner before scheduling cutover</p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
