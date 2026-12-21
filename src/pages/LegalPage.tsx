import { useDocumentHead } from '../hooks/useDocumentHead';

export function LegalPage() {
  useDocumentHead({
    title: 'Privacy and Legal Notice | Tradewell',
    description:
      'Description of the Tradewell website implementation, static architecture, and legal entity information for Nxtfluencez LLC.',
    path: '/legal',
  });

  return (
    <div>
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">
            LEGAL NOTICE
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Privacy and legal notice
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5A5046]">
            This page describes the Tradewell website as it is built today. It is not a complete
            privacy policy or a set of commercial terms, and it should be reviewed by counsel before
            the site is treated as the company’s legal notice.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
          <div className="rounded-3xl border border-[#E4DDD0] bg-white p-7 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl text-[#1C1612]">
              Current website implementation
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#5A5046]">
              <li>• The pages are static files.</li>
              <li>• There is no account.</li>
              <li>• There is no payment functionality.</li>
              <li>• There are no analytics or advertising tags in the current build.</li>
              <li>• The contact form does not transmit what visitors type.</li>
              <li>
                • The form checks fields in the browser and informs visitors that nothing was sent
                (with an optional <code className="font-mono text-xs">mailto:</code> draft trigger
                handled locally by the visitor’s own email client).
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#DFD6C7] bg-[#F2ECE1]/70 p-7 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl text-[#1C1612]">What is not published</h2>
            <p className="text-sm sm:text-base text-[#5A5046]">
              The following commercial terms are not published on this website:
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[#1C1612]">
              <li>• Refund rules</li>
              <li>• Fees</li>
              <li>• Response-time promises</li>
              <li>• Contract terms</li>
            </ul>
            <p className="text-sm text-[#5A5046]">
              Any engagement would require its own written agreement.
            </p>
          </div>

          <div className="rounded-3xl bg-[#1A1410] p-7 sm:p-8 text-[#FAF7F2] space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D88C5E]">
              LEGAL ENTITY
            </p>
            <p className="text-base leading-relaxed text-[#E5DDD3]">
              Tradewell is a brand of Nxtfluencez LLC, a limited liability company registered in
              Delaware, United States.
            </p>
            <div className="pt-3 border-t border-[#32271F]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A89B8F]">
                SUPPLIED COMPANY ADDRESS (NOT A VISITOR OFFICE)
              </p>
              <address className="mt-1.5 not-italic text-sm text-[#FAF7F2]">
                8 The Green, STE A, Dover, DE 19901, United States.
              </address>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
