import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, ShieldAlert } from 'lucide-react';
import { useDocumentHead } from '../hooks/useDocumentHead';

interface FormState {
  name: string;
  email: string;
  organisation: string;
  need: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  need?: string;
}

const PROMPTS = [
  'Their current store platform (e.g., Shopify-style, WooCommerce-style, or custom catalog).',
  'The type of catalog they manage.',
  'Whether they are considering a migration.',
  'Which pages or feeds need attention.',
  'The decision they want the review to support.',
];

export function ContactPage() {
  useDocumentHead({
    title: 'Contact | Discuss an Ecommerce Review | Tradewell',
    description:
      'Discuss an ecommerce review with Tradewell. Check your message locally or prepare a mailto draft in your email client.',
    path: '/contact',
  });

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organisation: '',
    need: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [checkedOk, setCheckedOk] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email format.';
    }
    if (!form.organisation.trim()) next.organisation = 'Please enter your organisation name.';
    if (!form.need.trim()) next.need = 'Please describe what you need reviewed.';
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setCheckedOk(true);
    } else {
      setCheckedOk(false);
    }
  }

  function buildMailtoHref(): string {
    const subject = encodeURIComponent(
      `Ecommerce Review Inquiry — ${form.organisation.trim() || 'Tradewell'}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Work email: ${form.email.trim()}`,
        `Organisation: ${form.organisation.trim()}`,
        '',
        'What we need reviewed:',
        form.need.trim(),
      ].join('\n')
    );
    return `mailto:?subject=${subject}&body=${body}`;
  }

  return (
    <div>
      <section className="bg-atelier-grid border-b border-[#E4DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B5541C]">CONTACT</p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1C1612]">
            Discuss an ecommerce review.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#5A5046]">
            Tell us whether the store is Shopify-style, WooCommerce-style, or another catalog, and
            whether you need a migration plan, page review, or feed check.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:items-start">
          {/* Left guidance */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#E4DDD0] bg-white p-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#B5541C]">
                HELPFUL CONTEXT TO INCLUDE
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#5A5046]">
                {PROMPTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#B5541C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DFD6C7] bg-[#F2ECE1]/70 p-6 text-xs leading-relaxed text-[#5A5046] space-y-2.5">
              <div className="flex items-center gap-2 font-medium text-[#1C1612]">
                <ShieldAlert className="h-4 w-4 text-[#B5541C]" />
                <span>Important notice</span>
              </div>
              <p>
                This form does not send email. Submitting it only checks that the fields are filled
                in. Nothing is delivered to an inbox.
              </p>
              <p className="font-medium text-[#1C1612]">
                Do not send customer lists or payment data through this form.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-3xl border border-[#DFD6C7] bg-white p-7 sm:p-9 shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#1C1612]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    setCheckedOk(false);
                  }}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1C1612] placeholder:text-[#9A8E82] focus:border-[#B5541C] focus:bg-white focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B5541C]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#1C1612]">
                  Work email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setCheckedOk(false);
                  }}
                  placeholder="you@company.example"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1C1612] placeholder:text-[#9A8E82] focus:border-[#B5541C] focus:bg-white focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B5541C]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-org" className="block text-sm font-medium text-[#1C1612]">
                  Organisation
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={form.organisation}
                  onChange={(e) => {
                    setForm({ ...form, organisation: e.target.value });
                    setCheckedOk(false);
                  }}
                  placeholder="Store or company name"
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1C1612] placeholder:text-[#9A8E82] focus:border-[#B5541C] focus:bg-white focus:outline-none"
                />
                {errors.organisation && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B5541C]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.organisation}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-need" className="block text-sm font-medium text-[#1C1612]">
                  What do you need?
                </label>
                <textarea
                  id="contact-need"
                  rows={5}
                  value={form.need}
                  onChange={(e) => {
                    setForm({ ...form, need: e.target.value });
                    setCheckedOk(false);
                  }}
                  placeholder="Platform, catalog type, whether a migration is being considered, pages or feeds in scope, and the decision you need supported."
                  className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#1C1612] placeholder:text-[#9A8E82] focus:border-[#B5541C] focus:bg-white focus:outline-none"
                />
                {errors.need && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B5541C]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.need}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[#B5541C] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#964111] transition-colors cursor-pointer"
                >
                  Check message
                </button>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8CFC0] bg-[#FAF7F2] px-5 py-3.5 text-sm font-medium text-[#1C1612] hover:border-[#B5541C]/50 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#B5541C]" />
                  Open in email client (mailto:)
                </a>
              </div>
            </form>

            {checkedOk && (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-[#B5541C]/30 bg-[#FAF7F2] p-5 text-sm text-[#1C1612]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B5541C]" />
                  <div className="space-y-2">
                    <p className="font-medium">
                      All fields were checked locally in your browser. Nothing was transmitted or
                      delivered to an inbox.
                    </p>
                    <p className="text-xs text-[#5A5046]">
                      To prepare this inquiry in your own mail application, use the{' '}
                      <a
                        href={buildMailtoHref()}
                        className="font-medium text-[#B5541C] underline underline-offset-2"
                      >
                        Open in email client (mailto:)
                      </a>{' '}
                      button above.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
