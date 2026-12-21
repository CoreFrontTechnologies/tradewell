import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTABannerProps {
  headline?: string;
  copy?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTABanner({
  headline = 'Make the next ecommerce improvement a clearer decision.',
  copy = 'Tell us about your current store, the work you are considering, and the decision you need the review to support.',
  primaryLabel = 'Discuss an ecommerce review',
  secondaryLabel = 'See an illustrative scenario',
  secondaryTo = '/work',
}: CTABannerProps) {
  return (
    <section className="border-t border-[#E4DDD0] bg-[#F2ECE1]/70 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[#DFD6C7] bg-[#FAF7F2] p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
                NEXT STEP
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-[#1C1612]">
                {headline}
              </h2>
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
                {copy}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B5541C] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#964111] focus:outline-none focus:ring-2 focus:ring-[#B5541C] focus:ring-offset-2 focus:ring-offset-[#FAF7F2]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center rounded-full border border-[#D8CFC0] bg-white px-6 py-3.5 text-sm font-medium text-[#1C1612] transition-colors hover:border-[#B5541C]/50 hover:bg-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-[#1C1612]/20"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
