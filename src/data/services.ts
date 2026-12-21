export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  pageTitle: string;
  headline: string;
  description: string;
  shortSummary: string;
  whoItIsFor: string;
  problem: string;
  included: string[];
  notIncluded: string[];
  deliverables: string[];
  merchantSupplies: string[];
  process: { step: string; detail: string }[];
  measurement: string;
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'store-improvement-and-migration-planning',
    number: '01',
    title: 'Store improvement and migration planning',
    shortTitle: 'Store & Migration',
    pageTitle: 'Store Improvement and Migration Planning | Tradewell',
    headline: 'Know what should change before anything moves.',
    description:
      'Tradewell reviews the current store and writes an improvement or migration plan the merchant can approve before anything moves.',
    shortSummary:
      'Review store architecture, checkout paths, redirects, and catalog risks before a rebuild or platform move.',
    whoItIsFor:
      'Merchants using Shopify-style stores, WooCommerce-style stores, or similar catalog shops who are deciding whether to improve their existing store or move to another platform.',
    problem:
      'Stores are sometimes rebuilt or migrated before redirects, catalog fields, and checkout responsibilities are properly documented.',
    included: [
      'Review of current information architecture.',
      'Review of checkout path.',
      'Stay-or-move recommendation with reasons.',
      'Redirect and catalog risks when migration is in scope.',
      "A sequence the merchant's team can follow.",
    ],
    notIncluded: [
      'Shopify, WooCommerce, or other platform partnership or certification.',
      'Live store cutover without written approval.',
      'Guaranteed sales results from redesign or migration.',
    ],
    deliverables: [
      'Store review note.',
      'Improvement or migration plan.',
      'Risk list.',
      'Sequence and owner prompts.',
    ],
    merchantSupplies: [
      'Admin access or guided tour of a store they control.',
      'Current platform and any platform being considered.',
      'The person authorized to approve changes to the live store.',
    ],
    process: [
      {
        step: 'Read the store structure',
        detail: 'Inspect the current store structure, catalog layout, and checkout path as they exist today.',
      },
      {
        step: 'Separate in-place vs. move work',
        detail: 'Identify what can change in place on the current platform and what would require a move.',
      },
      {
        step: 'Document operational risks',
        detail: 'Record redirect mapping, catalog field dependencies, and checkout risks in a written risk list.',
      },
      {
        step: 'Review sequence before scheduling',
        detail: 'Walk through the sequence and owner prompts with the merchant before implementation is scheduled.',
      },
    ],
    measurement:
      'The plan is useful when the merchant can understand the sequence, risks, and decisions that remain theirs. Do not attribute sales results to the plan.',
    relatedSlugs: ['catalog-and-marketplace-listings', 'analytics-and-feed-quality'],
    faqs: [
      {
        question: 'Does Tradewell claim a Shopify or WooCommerce partnership?',
        answer:
          'No. Tradewell works on Shopify-style and WooCommerce-style stores without claiming any platform partnership or certification.',
      },
      {
        question: 'Will Tradewell switch over a live store without approval?',
        answer:
          'No. Live store cutover is excluded unless explicitly approved in writing by the person authorized to approve changes.',
      },
    ],
  },
  {
    slug: 'catalog-and-marketplace-listings',
    number: '02',
    title: 'Catalog and marketplace listings',
    shortTitle: 'Catalog & Listings',
    pageTitle: 'Catalog and Marketplace Listings | Tradewell',
    headline: 'Make product information consistent wherever it appears.',
    description:
      'Improve the structure of catalog records and the listings the merchant already intends to publish.',
    shortSummary:
      'Standardize titles, attributes, categories, and maintenance sheets across your store and active marketplaces.',
    whoItIsFor:
      'Catalog businesses and merchants selling through their own websites, marketplaces, or both, where product information is inconsistent or incomplete.',
    problem:
      'Titles, attributes, and categories drift when each product listing is edited individually without a shared standard.',
    included: [
      'Field checklist for the catalog in scope.',
      'Missing or inconsistent attribute notes.',
      'Listing structure for marketplaces the client already uses.',
      "Maintenance sheet for the merchant's team.",
    ],
    notIncluded: [
      'Opening marketplace accounts.',
      'Marketplace partnership claims.',
      'Guaranteed marketplace search position.',
      'Inventing product facts that the merchant has not supplied.',
    ],
    deliverables: [
      'Field checklist.',
      'Exception list.',
      'Listing templates for channels in scope.',
      'Catalog maintenance sheet.',
    ],
    merchantSupplies: [
      'A catalog export they are permitted to share.',
      'Channels actually in use.',
      'Accurate product facts that must be preserved.',
    ],
    process: [
      {
        step: 'Agree on channel fields',
        detail: 'Define the required and optional fields that matter for each channel currently in use.',
      },
      {
        step: 'Audit the supplied export',
        detail: 'Review the catalog export for missing attributes, inconsistent naming, and category drift.',
      },
      {
        step: 'Write listing templates',
        detail: 'Create structured templates for titles and attributes using only verified product facts.',
      },
      {
        step: 'Hand over maintenance sheet',
        detail: 'Deliver the exception list and maintenance sheet so the merchant team can keep records consistent.',
      },
    ],
    measurement:
      'Measure whether in-scope fields are present and explained. Marketplace rank is not a deliverable.',
    relatedSlugs: ['analytics-and-feed-quality', 'product-page-and-conversion-review'],
    faqs: [
      {
        question: 'Can Tradewell fill in missing product specifications from general knowledge?',
        answer:
          'No. Tradewell does not invent product facts that the merchant has not supplied.',
      },
      {
        question: 'Does listing work guarantee better marketplace search ranking?',
        answer:
          'No. Marketplace search position is not guaranteed and is not a deliverable.',
      },
    ],
  },
  {
    slug: 'product-page-and-conversion-review',
    number: '03',
    title: 'Product-page and conversion review',
    shortTitle: 'Page Review',
    pageTitle: 'Product-Page and Conversion Review | Tradewell',
    headline: 'Review the product page before deciding what to test.',
    description:
      'Review a defined set of product pages and write a prioritized fix list plus separate test outlines.',
    shortSummary:
      'Document usability findings, separate prioritized fixes from test outlines, and keep proposals distinct from results.',
    whoItIsFor:
      'Merchants with live product pages who want a reasoned improvement list before declaring a test successful.',
    problem:
      'Conversion opinions accumulate when nobody has identified the pages being reviewed or defined what a proper test would require.',
    included: [
      'Review of the product pages named in the scope.',
      'Usability notes.',
      'Prioritized fix list.',
      'Separate test outlines.',
    ],
    notIncluded: [
      'Guaranteed conversion rate.',
      'Guaranteed revenue.',
      'Treating a test outline as a completed test.',
      'Paid media buying.',
    ],
    deliverables: [
      'Page review notes.',
      'Prioritized fix list.',
      'Test outlines.',
      'A note on measures not included in the review.',
    ],
    merchantSupplies: [
      'Pages or templates to review.',
      'Analytics definitions they already trust, if available.',
      'Brand restrictions and claims they cannot make.',
    ],
    process: [
      {
        step: 'Define the page set',
        detail: 'Confirm the exact product pages or templates included in the review scope.',
      },
      {
        step: 'Write usability notes',
        detail: 'Document clarity, hierarchy, variant selection, and information gaps against those pages.',
      },
      {
        step: 'Prioritize improvements',
        detail: 'Rank practical fixes that can be carried out directly without waiting on an experiment.',
      },
      {
        step: 'Outline possible tests separately',
        detail: 'Write test outlines only after direct fixes are separated, keeping proposed tests distinct from completed tests.',
      },
    ],
    measurement:
      'The review is complete when the page set, fix list, and test outlines are distinct. The review itself does not create a conversion result.',
    relatedSlugs: ['imagery-coordination', 'analytics-and-feed-quality'],
    faqs: [
      {
        question: 'Does a test outline count as a completed A/B test?',
        answer:
          'No. A test outline is a specification of what could be tested and what inputs would be required; it is not a completed test or a measured result.',
      },
      {
        question: 'Do you guarantee a conversion rate lift from a page review?',
        answer:
          'No. Tradewell does not promise conversion, sales, or revenue outcomes.',
      },
    ],
  },
  {
    slug: 'email-and-sms-lifecycle-outlines',
    number: '04',
    title: 'Email and SMS lifecycle outlines',
    shortTitle: 'Lifecycle Outlines',
    pageTitle: 'Email and SMS Lifecycle Outlines | Tradewell',
    headline: 'Plan the customer messages your store can actually send.',
    description:
      'Tradewell outlines lifecycle messages and implements only flows the client can send from a system they control.',
    shortSummary:
      'Map triggers, audience rules, message intent, and consent questions within systems the merchant controls.',
    whoItIsFor:
      'Merchants with permission to contact their audiences and a sending platform they can access.',
    problem:
      'Lifecycle messages can become revenue claims before their triggers, audience rules, and permissions are documented.',
    included: [
      'Lifecycle map for the agreed stages.',
      'Trigger, audience, and message-intent notes.',
      'Implementation of flows the client can send.',
      'Consent, suppression, and frequency questions.',
    ],
    notIncluded: [
      'Buying or renting contact lists.',
      'Collecting contact lists the merchant does not own or have permission to use.',
      'Sending from accounts the client cannot access.',
      'Guaranteed revenue or repeat purchases.',
    ],
    deliverables: [
      'Lifecycle outline.',
      'Flow specifications.',
      'Implemented flows where agreed and technically possible.',
      'Consent and suppression questions.',
    ],
    merchantSupplies: [
      'Sending platform and authorized access.',
      'Audiences they are allowed to contact.',
      'Offers and brand restrictions.',
    ],
    process: [
      {
        step: 'Confirm lawful sending scope',
        detail: 'Verify which messages can lawfully and appropriately be sent to existing permitted audiences.',
      },
      {
        step: 'Write triggers and audience rules',
        detail: 'Document the entry condition, suppression rules, cadence, and intent for each stage.',
      },
      {
        step: 'Implement approved flows',
        detail: 'Build only the approved flows inside a sending system the merchant owns and controls.',
      },
      {
        step: 'Record open governance questions',
        detail: 'Document any remaining consent, opt-out, or frequency questions for the merchant team.',
      },
    ],
    measurement:
      "Each live flow should match a specification the client approved. Send counts come from the client's own platform when they choose to export them. Do not present them as targets owed by Tradewell.",
    relatedSlugs: ['store-improvement-and-migration-planning', 'analytics-and-feed-quality'],
    faqs: [
      {
        question: 'Does Tradewell supply contact lists or send from its own accounts?',
        answer:
          'No. Tradewell never buys or rents lists and implements flows only inside sending systems the client owns and controls.',
      },
      {
        question: 'Are lifecycle outlines tied to guaranteed repeat-purchase revenue?',
        answer:
          'No. Tradewell does not guarantee revenue or repeat purchase targets.',
      },
    ],
  },
  {
    slug: 'analytics-and-feed-quality',
    number: '05',
    title: 'Analytics and feed quality',
    shortTitle: 'Analytics & Feeds',
    pageTitle: 'Analytics and Feed Quality | Tradewell',
    headline: 'Make sure the data describes the store accurately.',
    description:
      'Check whether product feeds and analytics events describe the catalog well enough to support a decision.',
    shortSummary:
      'Verify feed identifiers, document existing vs. missing store events, and align reporting with real decisions.',
    whoItIsFor:
      'Merchants who export product feeds or read store analytics but are unsure whether the underlying fields and events mean what a dashboard suggests.',
    problem:
      'Broken identifiers and poorly defined events make later conversion discussions difficult to trust.',
    included: [
      'Field check for feeds in scope.',
      'Event definitions for relevant store actions.',
      'Missing or inconsistent identifier list.',
      'Short readout template.',
    ],
    notIncluded: [
      'Invented revenue, margin, or return figures.',
      'Analytics-vendor certification or partnership.',
      'Guarantee that every sales channel will accept the feed.',
    ],
    deliverables: [
      'Feed exception list.',
      'Event dictionary.',
      'Identifier notes.',
      'Readout template.',
    ],
    merchantSupplies: [
      'Feed files or authorized account access.',
      'Events they believe the store already records.',
      'The business decision the reporting needs to support.',
    ],
    process: [
      {
        step: 'Define the target decision',
        detail: 'Clarify the specific operational or merchandising decision the numbers need to support.',
      },
      {
        step: 'Check feed fields and identifiers',
        detail: 'Inspect SKUs, GTINs, variant IDs, availability, and price fields across feeds in scope.',
      },
      {
        step: 'Separate recorded vs. missing events',
        detail: 'Document which store events actually fire and which actions are not being captured.',
      },
      {
        step: 'Reduce readout to supported facts',
        detail: 'Deliver a readout template restricted to what the verified data actually supports.',
      },
    ],
    measurement:
      'Assess whether in-scope fields are present and explained. A cleaner feed must not be presented as a sales result.',
    relatedSlugs: ['catalog-and-marketplace-listings', 'product-page-and-conversion-review'],
    faqs: [
      {
        question: 'Can Tradewell guarantee that every marketplace or ad channel will accept a feed?',
        answer:
          'No. Channel acceptance policies sit with each platform; Tradewell checks and documents the feed fields in scope.',
      },
      {
        question: 'Do you claim analytics-vendor certifications?',
        answer:
          'No. Tradewell does not claim partnerships or certifications with analytics vendors.',
      },
    ],
  },
  {
    slug: 'imagery-coordination',
    number: '06',
    title: 'Imagery coordination',
    shortTitle: 'Imagery Coordination',
    pageTitle: 'Imagery Coordination | Tradewell',
    headline: 'Give product imagery a clear plan and handoff.',
    description:
      'Tradewell coordinates the images a store needs, including shot lists and file handoff, without claiming an in-house photo studio.',
    shortSummary:
      'Plan shot lists, file naming, crops, alt text, and store handoff with the photographer or team you choose.',
    whoItIsFor:
      'Merchants who need consistent product images and already have, or can hire, someone to capture them.',
    problem:
      'Product pages wait on images when nobody has documented the shot list, file naming, or process for adding assets to the store.',
    included: [
      'Shot list for products or templates in scope.',
      'File-name, crop, and alt-text notes.',
      'Handoff sequence into the store.',
      'Coordination with a photographer or studio selected by the client.',
    ],
    notIncluded: [
      'An in-house photo studio.',
      'Guaranteed conversion improvement from new photography.',
      'Legal clearance for likeness or trademark use.',
    ],
    deliverables: [
      'Shot list.',
      'File and alt-text guide.',
      'Handoff checklist.',
      'Coordination note identifying who captures the images.',
    ],
    merchantSupplies: [
      'Products requiring images.',
      'Brand constraints and existing assets.',
      'Photographer, studio, or staff member responsible for capture, where available.',
    ],
    process: [
      {
        step: 'Create shot list from pages in scope',
        detail: 'Map required angles, scale references, and detail shots directly to product-page templates.',
      },
      {
        step: 'Agree capture responsibility',
        detail: 'Confirm which photographer, studio, or internal staff member selected by the client will capture the assets.',
      },
      {
        step: 'Define filenames, crops, and alt text',
        detail: 'Set a consistent naming convention, aspect ratio standard, and descriptive alt-text guide.',
      },
      {
        step: 'Verify handoff against checklist',
        detail: 'Check delivered files against the handoff checklist before assets are placed on product pages.',
      },
    ],
    measurement:
      'Coordination is complete when the shot list and handoff checklist match the pages in scope. Do not report image coordination as a conversion increase.',
    relatedSlugs: ['product-page-and-conversion-review', 'catalog-and-marketplace-listings'],
    faqs: [
      {
        question: 'Does Tradewell operate an in-house photography studio?',
        answer:
          'No. Imagery work is coordination with a photographer, studio, or staff member selected by the client.',
      },
      {
        question: 'Does Tradewell handle legal clearance for trademarks or likenesses?',
        answer:
          'No. Legal clearance for likeness or trademark use remains with the merchant.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
