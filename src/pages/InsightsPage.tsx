import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { INSIGHTS } from '../data/insights';
import { CTABanner } from '../components/CTABanner';

export function InsightsPage() {
  useDocumentHead({
    title: 'Insights | Tradewell',
    description:
      'Editorial notes on ecommerce product-page reviews, test outlines, and transparent conversion rate arithmetic.',
    path: '/insights',
  });

  return (
    <div>
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">INSIGHTS</p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Practical notes on store reviews, testing, and clear numbers.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
            Short operational essays on how to separate usability fixes from experiments and how to
            report conversion rate comparisons honestly.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 md:grid-cols-2">
          {INSIGHTS.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-3xl border border-[#E4DDD0] bg-white p-8 transition-all hover:border-[#B5541C]/50"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D7165]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-5 font-editorial text-3xl leading-snug text-[#1C1612]">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="hover:text-[#B5541C] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5A5046]">{article.summary}</p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F2ECE1]">
                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1612] hover:text-[#B5541C] transition-colors"
                >
                  Read full article
                  <ArrowRight className="h-4 w-4 text-[#B5541C]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
