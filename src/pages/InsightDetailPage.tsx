import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { getInsightBySlug, INSIGHTS } from '../data/insights';
import { CTABanner } from '../components/CTABanner';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  useDocumentHead({
    title: article ? article.pageTitle : 'Insights | Tradewell',
    description: article ? article.summary : 'Tradewell ecommerce insights.',
    path: article ? `/insights/${article.slug}` : '/insights',
  });

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const related = INSIGHTS.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <div>
      <article className="bg-[#FAF7F2]">
        <header className="bg-atelier-grid border-b border-[#E4DDD0] py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5046] hover:text-[#1C1612]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All insights
            </Link>

            <div className="mt-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[#7D7165]">
              <span className="text-[#B5541C]">{article.category}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-4 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#5A5046]">{article.intro}</p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-16 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1C1612]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#5A5046]">
                  {p}
                </p>
              ))}
              {section.callout && (
                <div className="mt-4 rounded-2xl bg-[#1A1410] p-6 text-[#FAF7F2]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0A475]">
                    {section.callout.label}
                  </p>
                  <ul className="mt-3 space-y-1.5 font-mono text-xs sm:text-sm text-[#E5DDD3]">
                    {section.callout.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

          {/* Related Reading */}
          {related.length > 0 && (
            <div className="border-t border-[#E4DDD0] pt-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D7165]">
                RELATED READING
              </p>
              <div className="mt-4 space-y-4">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/insights/${rel.slug}`}
                    className="block rounded-2xl border border-[#E4DDD0] bg-white p-6 hover:border-[#B5541C]/50 transition-colors"
                  >
                    <h3 className="font-editorial text-xl text-[#1C1612]">{rel.title}</h3>
                    <p className="mt-1.5 text-sm text-[#5A5046]">{rel.summary}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#B5541C]">
                      Read article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <CTABanner />
    </div>
  );
}
