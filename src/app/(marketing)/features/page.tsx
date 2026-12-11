import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ContentCta, FaqList, breadcrumbJsonLd, itemListJsonLd } from '@/components/marketing/ContentArticle';
import { ComparisonTable, SupportedOptions } from '@/components/marketing/MarketingBlocks';
import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import { features } from '@/content/features';
import { faqJsonLd } from '@/content/types';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Features: AI Essay Feedback, Outlines and Grammar Checking',
  description:
    'Everything Scriverly does for your essays: AI feedback and scoring, an outline generator, a grammar and style checker, a focused editor, and a deadline dashboard.',
  path: '/features',
});

const faqs = [
  {
    q: 'What is Scriverly?',
    a: 'Scriverly is an AI writing assistant for academic essays. It plans outlines, scores drafts on clarity, structure, style, grammar, and vocabulary, and suggests specific improvements — without writing the essay for you.',
  },
  {
    q: 'Which features are free?',
    a: `All of them. The free plan includes every feature, with ${FREE_ANALYSIS_LIMIT} AI analyses and ${FREE_OUTLINE_LIMIT} outline generations each month. Premium ($${PREMIUM_PRICE_USD}/month) removes those limits.`,
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. Scriverly runs in your web browser. Create an account and start writing.',
  },
  {
    q: 'Which AI model does Scriverly use?',
    a: 'Scriverly uses Anthropic’s Claude models to generate feedback and outlines. Your essays are not used to train AI models.',
  },
];

export default function FeaturesPage() {
  const list = itemListJsonLd(
    'Scriverly features',
    features.map(f => ({ name: f.title, href: `/features/${f.slug}` })),
  );
  const crumbs = breadcrumbJsonLd([{ label: 'Features', href: '/features' }]);

  return (
    <>
      <section className={page.prosePage}>
        <div className={page.container}>

          <header className={page.proseHeader}>
            <p className={page.proseEyebrow}>Features</p>
            <h1 className={page.proseTitle}>Tools for every stage of an essay</h1>
            <p className={page.proseSubtitle}>
              Plan the structure, write with feedback beside you, and fix what matters before you
              submit. Each tool is tailored to your essay type and academic level.
            </p>
          </header>

          <ul className={page.contentCardGrid}>
            {features.map(f => (
              <li key={f.slug}>
                <Link href={`/features/${f.slug}`} className={page.contentCard}>
                  <span className={page.contentCardTitle}>{f.title}</span>
                  <span className={page.contentCardDesc}>{f.description}</span>
                  <ul className={page.glanceList}>
                    {f.highlights.slice(0, 3).map(h => (
                      <li key={h}><Check size={14} aria-hidden="true" />{h}</li>
                    ))}
                  </ul>
                  <span className={page.cardMore}>
                    Learn more <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={page.howItWorks}>
        <div className={page.container}>
          <p className={page.sectionLabel}>How it compares</p>
          <h2 className={page.sectionTitle}>Between a grammar checker and a ghostwriter</h2>
          <p className={page.sectionSubtitle}>
            Grammar checkers stop at the sentence. AI essay writers replace your thinking. Scriverly
            gives you essay-level feedback and leaves the writing to you.
          </p>
          <ComparisonTable />
        </div>
      </section>

      <section className={page.features}>
        <div className={page.container}>
          <p className={page.sectionLabel}>What it supports</p>
          <h2 className={page.sectionTitle}>Set up for the essay you are actually writing</h2>
          <p className={page.sectionSubtitle}>
            Choose these when you create an essay. Every outline and analysis is written with them in mind.
          </p>
          <SupportedOptions />
        </div>
      </section>

      <section className={page.faq}>
        <div className={page.container}>
          <p className={page.sectionLabel}>FAQ</p>
          <h2 className={page.sectionTitle}>Questions about the features</h2>
          <FaqList faqs={faqs} />
          <ContentCta
            source="features-index"
            title="See it on your own writing"
            text="Create a free account — no credit card required."
          />
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />
    </>
  );
}
