import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { FAQS } from '../data/faqs';
import { CTABanner } from '../components/CTABanner';

export function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useDocumentHead({
    title: 'FAQs | Tradewell',
    description:
      'Frequently asked questions about Tradewell’s ecommerce operations services, scope boundaries, and legal entity.',
    path: '/faqs',
  });

  return (
    <div>
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">FAQS</p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Frequently asked questions.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
            Direct answers about what Tradewell does, what it does not claim, and how to begin a
            conversation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden transition-colors hover:border-[#CBBFA9]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-button-${idx}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-editorial text-xl text-[#1C1612]">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#B5541C] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    className="border-t border-[#F2ECE1] px-6 py-5 text-base leading-relaxed text-[#5A5046]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
