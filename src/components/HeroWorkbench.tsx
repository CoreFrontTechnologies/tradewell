import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, FileText, AlertCircle } from 'lucide-react';

type WorkbenchTab = 'store' | 'catalog' | 'pages' | 'lifecycle';

interface TabContent {
  id: WorkbenchTab;
  tabLabel: string;
  statusTag: 'SCOPE' | 'PRIORITY' | 'OUTLINE ONLY';
  title: string;
  subtitle: string;
  badgeText: string;
  rows: { key: string; value: string; note?: string }[];
  footerNote: string;
  serviceLink: string;
  serviceLinkLabel: string;
}

const TABS: TabContent[] = [
  {
    id: 'store',
    tabLabel: 'Store & Migration',
    statusTag: 'SCOPE',
    title: 'Example Store Architecture & Migration Note',
    subtitle: 'Shopify-style / WooCommerce-style review · Illustrative structure',
    badgeText: 'PLAN BEFORE CUTOVER',
    rows: [
      { key: 'URL & Redirects', value: 'Map legacy product & collection paths before theme or platform move' },
      { key: 'Checkout Path', value: 'Document shipping rules, tax zones, and payment handoff owner' },
      { key: 'Decision Gate', value: 'Stay-or-move recommendation awaiting written merchant approval' },
    ],
    footerNote: 'No live store connected. Cutover requires explicit merchant sign-off.',
    serviceLink: '/services/store-improvement-and-migration-planning',
    serviceLinkLabel: 'View Store & Migration service',
  },
  {
    id: 'catalog',
    tabLabel: 'Catalog & Feeds',
    statusTag: 'PRIORITY',
    title: 'Example Catalog Field & Feed Exception Check',
    subtitle: 'Structured attributes · Export verification',
    badgeText: 'VERIFIED FACTS ONLY',
    rows: [
      { key: 'Variant IDs', value: 'Check SKU & GTIN parity between storefront catalog and feed export' },
      { key: 'Attribute Drift', value: 'Standardize material, size, and category labels across active channels' },
      { key: 'Missing Data', value: 'Flagged for merchant supply — no product facts invented' },
    ],
    footerNote: 'Checklist covers fields in scope. Channel acceptance is not guaranteed.',
    serviceLink: '/services/catalog-and-marketplace-listings',
    serviceLinkLabel: 'View Catalog & Listings service',
  },
  {
    id: 'pages',
    tabLabel: 'Page Review',
    statusTag: 'OUTLINE ONLY',
    title: 'Example 20-Page Review & Separate Test Outline',
    subtitle: 'Illustrative scenario · Mock baseline 2.0% vs. mock variant 2.3%',
    badgeText: 'TEST NOT RUN',
    rows: [
      { key: 'Prioritized Fixes', value: '5 usability fixes separated from experiment proposals' },
      { key: 'Test Outlines', value: '2 A/B test outlines drafted (not completed tests)' },
      { key: 'Mock Arithmetic', value: '0.3 pp difference / 15% relative (invented figures only)' },
    ],
    footerNote: 'Fictional illustration. Sample size and statistical significance not supplied.',
    serviceLink: '/work',
    serviceLinkLabel: 'Inspect full illustrative scenario',
  },
  {
    id: 'lifecycle',
    tabLabel: 'Lifecycle Outline',
    statusTag: 'SCOPE',
    title: 'Example Email & SMS Flow Specification',
    subtitle: 'Permitted audience · Merchant-controlled sending system',
    badgeText: 'CONSENT CHECKED',
    rows: [
      { key: 'Trigger & Rules', value: 'Cart & post-purchase timing with suppression for recent buyers' },
      { key: 'Sending System', value: 'Implemented only inside an account the merchant owns and accesses' },
      { key: 'Open Questions', value: 'Opt-in status, quiet hours, and frequency cap confirmed with client' },
    ],
    footerNote: 'No rented lists. Send counts come from the merchant’s own platform.',
    serviceLink: '/services/email-and-sms-lifecycle-outlines',
    serviceLinkLabel: 'View Lifecycle Outlines service',
  },
];

export function HeroWorkbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('store');
  const [showSeparations, setShowSeparations] = useState(true);

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div className="rounded-[24px] bg-[#1A1410] p-5 sm:p-6 text-[#FAF7F2] shadow-2xl shadow-[#1C1612]/15 border border-[#32271F]">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#32271F]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D88C5E]">
            SAMPLE WORKBENCH · ILLUSTRATIVE
          </p>
          <p className="mt-0.5 text-xs text-[#B5AAA0]">
            Structured operational preview. No live store connected.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowSeparations((v) => !v)}
          className="rounded-full border border-[#3D3128] bg-[#241C16] px-3 py-1 text-[11px] font-medium text-[#E5DDD3] transition-colors hover:border-[#B5541C]"
        >
          {showSeparations ? 'Hide scope guardrails' : 'Show scope guardrails'}
        </button>
      </div>

      {/* Tab Switcher (Mailwright-inspired pills) */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Operational review areas">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#FAF7F2] text-[#1A1410] shadow-sm'
                  : 'border border-[#3D3128] bg-transparent text-[#C7BDB2] hover:border-[#6B5749] hover:text-white'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Status Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {(['SCOPE', 'PRIORITY', 'OUTLINE ONLY'] as const).map((tag) => {
          const active = current.statusTag === tag;
          return (
            <span
              key={tag}
              className={`rounded-md px-2.5 py-1 font-mono text-[10px] tracking-wider ${
                active
                  ? 'bg-[#FAF7F2] text-[#1A1410] font-medium'
                  : 'bg-[#261E18] text-[#8E8277]'
              }`}
            >
              {tag}
            </span>
          );
        })}
      </div>

      {/* Inner Dark Card */}
      <div className="mt-4 rounded-2xl border border-[#352A22] bg-[#221A14] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#FAF7F2]">{current.title}</h3>
            <p className="mt-0.5 text-xs text-[#A89B8F]">{current.subtitle}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#B5541C]/20 border border-[#B5541C]/40 px-2.5 py-0.5 font-mono text-[10px] text-[#F0A475]">
            <FileText className="h-3 w-3" />
            {current.badgeText}
          </span>
        </div>

        <div className="mt-4 space-y-3 border-t border-[#32271F] pt-4">
          {current.rows.map((row) => (
            <div key={row.key} className="flex items-start gap-2.5 text-xs leading-relaxed">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D88C5E]" />
              <div>
                <span className="font-mono text-[11px] text-[#FAF7F2] bg-[#32271F] px-1.5 py-0.5 rounded mr-2">
                  {row.key}
                </span>
                <span className="text-[#D4CBC2]">{row.value}</span>
              </div>
            </div>
          ))}
        </div>

        {showSeparations && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#352A22] bg-[#1A1410]/80 px-3 py-2.5 text-[11px] text-[#B5AAA0]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D88C5E]" />
            <span>{current.footerNote}</span>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link
          to={current.serviceLink}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5DDD3] hover:text-white transition-colors"
        >
          {current.serviceLinkLabel}
          <ArrowUpRight className="h-3.5 w-3.5 text-[#D88C5E]" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-full bg-[#B5541C] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#964111]"
        >
          Discuss an ecommerce review
        </Link>
      </div>
    </div>
  );
}
