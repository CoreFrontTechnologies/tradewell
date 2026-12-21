import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, FileWarning, ArrowRight } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { CTABanner } from '../components/CTABanner';

const ILLUSTRATIVE_FIGURES = [
  { measure: 'Product pages reviewed', value: '20', meaning: 'Fictional review set' },
  { measure: 'Usability fixes prioritized', value: '5', meaning: 'Not changes already shipped' },
  { measure: 'A/B tests outlined', value: '2', meaning: 'Tests were not run' },
  { measure: 'Mock baseline conversion', value: '2.0%', meaning: 'Invented illustration' },
  { measure: 'Mock variant conversion', value: '2.3%', meaning: 'Invented illustration' },
  { measure: 'Difference', value: '0.3 percentage points', meaning: '2.3% minus 2.0%' },
  { measure: 'Relative lift', value: '15%', meaning: 'Arithmetic on mock rates only' },
];

const LIMITATIONS = [
  'The store is fictional.',
  'The page review is fictional.',
  'The rates are invented for illustration.',
  'No sample size is supplied.',
  'Statistical significance cannot be judged.',
  'Returns are not included.',
  'Revenue per visitor is not included.',
  'No live test was run.',
  'Five fixes are priorities, not completed implementations.',
  'Two tests are outlines, not completed experiments.',
];

const REAL_EVIDENCE = [
  'The 20 pages and actual review notes.',
  'The five fixes and whether they were implemented.',
  'A real test design, sample size, and analytics export for the same dates, if testing occurred.',
  'Permission to identify the merchant.',
];

export function WorkPage() {
  useDocumentHead({
    title: 'Illustrative Scenario | Tradewell',
    description:
      'A fictional ecommerce product-page review example showing how Tradewell prioritizes fixes, outlines tests, and labels mock arithmetic.',
    path: '/work',
  });

  return (
    <div>
      {/* Top Disclosure Banner */}
      <div className="border-b border-[#B5541C]/30 bg-[#1A1410] px-5 py-3 text-center">
        <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#F0A475]">
          ILLUSTRATIVE SCENARIO — NOT A REAL CLIENT ENGAGEMENT OR REPORTED RESULT.
        </p>
      </div>

      {/* Header */}
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
            ILLUSTRATIVE CONSULTING REPORT
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            A product-page review for an example online store.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
            This fictional store shows how Tradewell could review pages, prioritize fixes, and
            outline tests. It is not a merchant Tradewell has worked with. The conversion figures
            are a mock comparison, not a real test result.
          </p>
        </div>
      </section>

      {/* Challenge & Starting Assumptions */}
      <section className="py-16 border-b border-[#E4DDD0] bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E4DDD0] bg-white p-7 sm:p-8 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                CHALLENGE
              </p>
              <h2 className="mt-2 font-editorial text-2xl text-[#1C1612]">
                No shared fix list before naming a winner
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A5046]">
                The fictional merchant had a set of product pages but no shared list of what to fix
                first or what a fair test would require before anyone named a winner.
              </p>
            </div>
            <div className="border-t border-[#E4DDD0] pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7D7165]">
                STRATEGY
              </p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5A5046]">
                Review 20 product pages, prioritize five usability fixes, outline two possible A/B
                tests, and show a mock baseline-versus-variant calculation—while listing the inputs
                the illustration does not have.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#DFD6C7] bg-[#F2ECE1]/70 p-7 sm:p-8 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                STARTING ASSUMPTIONS
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#1C1612]">
                <li>• The example reviews 20 product pages.</li>
                <li>• Five usability fixes are prioritized.</li>
                <li>• Two A/B tests are outlined.</li>
                <li>• The tests were not run.</li>
                <li>• The mock baseline conversion rate is 2.0%.</li>
                <li>• The mock variant conversion rate is 2.3%.</li>
              </ul>
            </div>

            <div className="border-t border-[#DFD6C7] pt-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7D7165]">
                SCOPE AND DELIVERABLES
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#5A5046]">
                <li>• Review of 20 product pages.</li>
                <li>• Five prioritized usability fixes.</li>
                <li>• Outlines for two A/B tests.</li>
                <li>• Note listing measures not included.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Illustrative Figures Table + Visual Mock Comparison */}
      <section className="py-16 sm:py-20 border-b border-[#E4DDD0] bg-[#F2ECE1]/50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
              ILLUSTRATIVE FIGURES
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#1C1612]">
              Labeled mock comparison
            </h2>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#DFD6C7] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4DDD0] bg-[#FAF7F2] font-mono text-[11px] uppercase tracking-[0.12em] text-[#7D7165]">
                  <tr>
                    <th className="px-5 py-3.5">Measure</th>
                    <th className="px-5 py-3.5 text-right">Example value</th>
                    <th className="px-5 py-3.5">Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE1]">
                  {ILLUSTRATIVE_FIGURES.map((row) => (
                    <tr key={row.measure}>
                      <td className="px-5 py-3.5 font-medium text-[#1C1612]">{row.measure}</td>
                      <td className="px-5 py-3.5 text-right font-mono text-[#B5541C]">
                        {row.value}
                      </td>
                      <td className="px-5 py-3.5 text-[#5A5046]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mock Visual Bar Comparison */}
            <div className="rounded-2xl bg-[#1A1410] p-6 sm:p-7 text-[#FAF7F2]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0A475]">
                FICTIONAL MOCK FIGURES — NOT CLIENT ANALYTICS
              </p>
              <p className="mt-2 text-xs text-[#B5AAA0]">
                Visualizing the arithmetic gap between two invented example rates.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#D4CBC2]">Mock baseline</span>
                    <span className="font-mono text-[#FAF7F2]">2.0%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#2E241C] overflow-hidden">
                    <div className="h-full rounded-full bg-[#7D7165]" style={{ width: '50%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#D4CBC2]">Mock variant</span>
                    <span className="font-mono text-[#F0A475]">2.3%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#2E241C] overflow-hidden">
                    <div className="h-full rounded-full bg-[#B5541C]" style={{ width: '57.5%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#32271F] pt-5 space-y-2 text-xs text-[#D4CBC2]">
                <p>
                  <span className="font-mono text-[#FAF7F2]">Point difference:</span> 2.3% − 2.0% =
                  0.3 percentage points
                </p>
                <p>
                  <span className="font-mono text-[#FAF7F2]">Relative difference:</span> (2.3 − 2.0)
                  ÷ 2.0 = 0.15 = 15%
                </p>
              </div>
            </div>
          </div>

          {/* Calculation Explanation */}
          <div className="mt-8 rounded-2xl border border-[#DFD6C7] bg-white p-6 sm:p-8">
            <h3 className="font-editorial text-2xl text-[#1C1612]">Explain the calculation</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A5046]">
              The mock baseline is <strong>2.0%</strong> and the mock variant is{' '}
              <strong>2.3%</strong>. Subtracting gives a percentage-point difference of{' '}
              <strong>0.3 percentage points</strong> (2.3% − 2.0%). Dividing that difference by the
              baseline gives a relative difference of <strong>15%</strong> ((2.3 − 2.0) ÷ 2.0 =
              0.15).
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1C1612] font-medium">
              The 15% is arithmetic on invented example figures. It is not a real test result, a
              forecast, or evidence of a winner.
            </p>
            <Link
              to="/insights/show-the-point-difference-and-the-relative-difference"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#B5541C] hover:text-[#964111]"
            >
              Read our note on point difference vs. relative difference
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Limitations & Evidence Required */}
      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#DFD6C7] bg-white p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#B5541C]">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-mono text-xs uppercase tracking-[0.14em]">LIMITATIONS</span>
            </div>
            <h2 className="mt-3 font-editorial text-2xl text-[#1C1612]">
              What this illustration does not contain
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#5A5046]">
              {LIMITATIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#7D7165]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E4DDD0] bg-[#F2ECE1]/70 p-7 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#1C1612]">
              <CheckCircle2 className="h-5 w-5 text-[#B5541C]" />
              <span className="font-mono text-xs uppercase tracking-[0.14em]">
                VERIFICATION STANDARD
              </span>
            </div>
            <h2 className="mt-3 font-editorial text-2xl text-[#1C1612]">
              Evidence required for a real case study
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#1C1612]">
              {REAL_EVIDENCE.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B5541C] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
