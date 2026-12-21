export interface InsightArticle {
  slug: string;
  pageTitle: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      label: string;
      lines: string[];
    };
  }[];
  relatedSlugs: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'show-the-point-difference-and-the-relative-difference',
    pageTitle: 'Show the point difference and the relative difference | Tradewell Insights',
    title: 'Show the point difference and the relative difference',
    summary:
      'A change from one conversion rate to another needs both calculations, plus a list of what was left out.',
    category: 'Measurement & Reporting',
    readTime: '4 min read',
    intro:
      'When two conversion rates are compared side by side, showing only a relative percentage can make a small shift look dramatic without explaining the underlying baseline. Reporting both the percentage-point difference and the relative difference—and listing what is missing—keeps the numbers honest.',
    sections: [
      {
        heading: 'Using an illustrative comparison',
        paragraphs: [
          'Suppose a fictional example store compares a mock baseline conversion rate of 2.0% against a mock variant conversion rate of 2.3%. Both figures are invented for illustration and do not represent a real client test or commercial outcome.',
          'To describe the gap between those two mock rates clearly, two separate calculations are needed.',
        ],
        callout: {
          label: 'ILLUSTRATIVE ARITHMETIC (FICTIONAL FIGURES ONLY)',
          lines: [
            'Mock baseline conversion rate: 2.0%',
            'Mock variant conversion rate: 2.3%',
            'Percentage-point difference: 2.3% − 2.0% = 0.3 percentage points',
            'Relative difference: (2.3 − 2.0) ÷ 2.0 = 0.15 = 15%',
          ],
        },
      },
      {
        heading: 'Why both figures matter',
        paragraphs: [
          'The percentage-point difference (0.3 percentage points) shows the absolute movement on the conversion scale. It tells a merchant how many additional conversions occurred per 100 sessions in the example.',
          'The relative difference (15%) shows the proportional change compared with the 2.0% baseline. On its own, "15% higher" sounds substantial, whereas "0.3 percentage points" immediately anchors the scale of the shift.',
        ],
      },
      {
        heading: 'Why sample size and statistical significance matter',
        paragraphs: [
          'Even when both calculations are shown, raw arithmetic on two rates cannot tell you whether a real experiment produced a reliable result. Without knowing the sample size (how many sessions or visitors were in each group), the duration of the comparison, and whether the difference exceeds normal random variation, statistical significance cannot be judged.',
          'In addition, conversion rate alone omits returns, cancellations, average order value, margin, and revenue per visitor.',
        ],
      },
      {
        heading: 'Why mock arithmetic is not a test result',
        paragraphs: [
          'The 15% relative difference in the example above is arithmetic performed on invented numbers. It is not a real test result, a forecast of what a store will earn, or evidence of a winning page.',
          'Whenever Tradewell presents an illustrative calculation, the baseline, variant, arithmetic, and missing inputs are kept in separate, clearly labeled statements.',
        ],
      },
    ],
    relatedSlugs: ['review-the-pages-before-you-outline-a-test'],
  },
  {
    slug: 'review-the-pages-before-you-outline-a-test',
    pageTitle: 'Review the pages before you outline a test | Tradewell Insights',
    title: 'Review the pages before you outline a test',
    summary:
      'A test outline is easier to discuss when a defined page set and a short fix list come first.',
    category: 'Product Pages & Testing',
    readTime: '4 min read',
    intro:
      'Teams often jump straight to proposing A/B tests before agreeing on which product pages are being evaluated or which straightforward usability issues should simply be fixed first.',
    sections: [
      {
        heading: 'Define the page set first',
        paragraphs: [
          'A product-page review starts by naming the exact pages or templates in scope. In Tradewell’s illustrative scenario, the example uses 20 product pages as a fictional review set.',
          'A sample page count such as 20 pages is an illustrative example, not a fixed package size. Every real engagement defines its own page set based on the merchant’s catalog and templates.',
        ],
      },
      {
        heading: 'Separate usability findings from proposed fixes',
        paragraphs: [
          'As the defined page set is reviewed, usability observations accumulate: unclear variant selectors, missing sizing or material details, buried shipping notes, or inconsistent imagery.',
          'Those observations should be distilled into a short, prioritized fix list. In the illustrative scenario, five usability fixes are prioritized—meaning they are ranked recommendations, not changes already shipped to a live store.',
        ],
      },
      {
        heading: 'Separate prioritized fixes from test outlines',
        paragraphs: [
          'Not every improvement belongs in an experiment. Broken clarity or missing product facts should generally be fixed directly once approved by the merchant.',
          'Only after the direct fixes are separated should possible experiments be drafted. In the illustrative scenario, two A/B tests are outlined separately from the five prioritized fixes.',
        ],
        callout: {
          label: 'ILLUSTRATIVE STRUCTURE (EXAMPLE ONLY)',
          lines: [
            '1. Defined page set: 20 fictional product pages',
            '2. Prioritized fix list: 5 usability fixes (not yet shipped)',
            '3. Separate test outlines: 2 A/B test outlines (tests were not run)',
          ],
        },
      },
      {
        heading: 'A test outline is not a completed test',
        paragraphs: [
          'Writing down a hypothesis, the variant change, and the required measurement does not mean an experiment has taken place. A test outline remains a proposal until a real test is configured, run with an adequate sample size, and exported from the store’s analytics for the same dates.',
        ],
      },
    ],
    relatedSlugs: ['show-the-point-difference-and-the-relative-difference'],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
