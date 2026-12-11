/** One block of body copy on a feature or guide page. */
export interface ContentSection {
  heading:     string;
  paragraphs?: string[];
  /** Rendered as a bulleted list, or numbered when `ordered` is set. */
  list?:       string[];
  ordered?:    boolean;
  /** Paragraphs shown after the list. */
  after?:      string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface ContentPage {
  slug:        string;
  /** Used for <title>, og:title and the page <h1>. */
  title:       string;
  /** Short label for cards, nav and breadcrumbs. */
  label:       string;
  description: string;
  intro:       string;
  sections:    ContentSection[];
  /** Rendered after the body and emitted as FAQPage structured data. */
  faqs?:       Faq[];
}

/** Turns a heading into a stable anchor id, e.g. "What it costs" → "what-it-costs". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    // The previous step collapses runs, so at most one hyphen sits at each end.
    .replace(/^-|-$/g, '');
}

/** FAQPage JSON-LD for a list of questions. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
