import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Sparkles, BookOpen, FileText, BarChart2, PenLine, ArrowRight, Check } from 'lucide-react';
import { ContentCards, FaqList } from '@/components/marketing/ContentArticle';
import { ComparisonTable, SampleAnalysis, SupportedOptions } from '@/components/marketing/MarketingBlocks';
import MarketingNav from '@/components/marketing/MarketingNav';
import MarketingFooter from '@/components/marketing/MarketingFooter';
import styles from '@/styles/layouts/marketing-layout.module.scss';
import page from '@/styles/pages/marketing.module.scss';
import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/config/site';
import { audiences } from '@/content/audiences';
import { features as featurePages } from '@/content/features';
import { guides } from '@/content/guides';
import { faqJsonLd } from '@/content/types';
import { signupHref } from '@/libs/funnel';
import { jsonLd, pageMetadata } from '@/libs/seo';

// Title and description fall back to the root layout's defaults.
export const metadata: Metadata = pageMetadata({ path: '/' });

const featureIcons: Record<string, ReactNode> = {
  'essay-feedback':            <Sparkles size={18} />,
  'essay-outline-generator':   <BookOpen size={18} />,
  'grammar-and-style-checker': <FileText size={18} />,
  'essay-editor':              <PenLine size={18} />,
  'essay-dashboard':           <BarChart2 size={18} />,
};

const features = featurePages.map(f => ({
  icon:  featureIcons[f.slug],
  title: f.label.charAt(0).toUpperCase() + f.label.slice(1),
  href:  `/features/${f.slug}`,
  desc:  f.description,
}));

/** Guides shown on the homepage, spread across the guide categories. */
const featuredGuides = [
  'how-to-write-a-thesis-statement',
  'how-to-write-an-argumentative-essay',
  'how-to-write-an-essay-outline',
  'how-to-write-a-body-paragraph',
  'apa-vs-mla-vs-chicago',
  'how-to-revise-an-essay',
].map(slug => guides.find(g => g.slug === slug)).filter(g => g !== undefined);

const steps = [
  {
    n: '1',
    title: 'Create your essay',
    desc: 'Set your topic, essay type, academic level, citation style, word goal, and due date. Scriverly tailors every suggestion to that context.',
  },
  {
    n: '2',
    title: 'Plan and write with guidance',
    desc: 'Generate an outline to write against, then draft in a focused editor. Pause and the analysis panel refreshes with feedback on your latest draft.',
  },
  {
    n: '3',
    title: 'Refine and submit',
    desc: 'Fix structure first, then apply the grammar and style changes you agree with in one click. Track progress toward your word goal as you go.',
  },
];

const showcasePoints = [
  { strong: 'An overall score out of 100', rest: ' and five sub-scores, so you know whether to work on structure or sentences.' },
  { strong: 'Three to six prioritized recommendations', rest: ', each quoting your sentence and showing a rewrite.' },
  { strong: 'Genuine grammar errors only', rest: ', each with the reason — not a wall of red underlines.' },
  { strong: 'One click to apply', rest: ' any fix you agree with. Nothing changes unless you choose it.' },
];

const faqs = [
  {
    q: 'Is Scriverly free to use?',
    a: `Yes. The free plan includes ${FREE_ANALYSIS_LIMIT} AI essay analyses and ${FREE_OUTLINE_LIMIT} outline generations every month, with no credit card required. Premium is $${PREMIUM_PRICE_USD} per month and removes those limits.`,
  },
  {
    q: 'What does the AI essay analysis check?',
    a: 'Each analysis gives your essay an overall score out of 100 and a breakdown across five dimensions: clarity, structure, style alignment, grammar, and vocabulary. You also get specific style recommendations and spelling and grammar fixes you can apply in one click.',
  },
  {
    q: 'Does Scriverly write my essay for me?',
    a: 'No. Scriverly is a writing assistant, not a ghostwriter. Outlines suggest headings and talking points, and the analysis explains how to improve what you have written — the words stay yours.',
  },
  {
    q: 'Is using Scriverly cheating?',
    a: 'Scriverly gives the kind of help a writing tutor would: feedback, explanations, and structure. It does not write your essay. Institutions set their own rules on AI tools, so check your course policy if you are unsure.',
  },
  {
    q: 'How is Scriverly different from a grammar checker?',
    a: 'A grammar checker looks at sentences. Scriverly also looks at the essay: whether the structure holds together, whether the argument is supported, and whether the style fits the essay type and academic level you are writing for.',
  },
  {
    q: 'Which essay types and academic levels are supported?',
    a: 'Argumentative, analytical, expository, persuasive, narrative, descriptive, and comparative essays, from high school through undergraduate, graduate, and doctoral level. Feedback can follow APA, MLA, or Chicago citation conventions.',
  },
  {
    q: 'How long can my essay be?',
    a: 'There is no limit on how much you write. Each AI analysis reads up to roughly 7,000 words, so analyze longer documents a section at a time.',
  },
  {
    q: 'Is my writing used to train AI models?',
    a: 'No. Your essays are sent to our AI provider only to generate your feedback, and we do not use your content to train AI models. You keep full ownership of everything you write.',
  },
];

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  featureList: featurePages.map(f => f.title),
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Premium', price: String(PREMIUM_PRICE_USD), priceCurrency: 'USD' },
  ],
};

export default function HomePage() {
  return (
    <div className={styles.shell}>
      <MarketingNav />

      <main className={styles.main}>
        {/* ── Hero ──────────────────────────────────── */}
        <section className={page.hero}>
          <div className={page.container}>
            <div className={page.heroBadge}>
              <Sparkles size={11} aria-hidden="true" />
              AI-powered academic writing
            </div>
            <h1 className={page.heroTitle}>
              Write better essays with <span>AI that understands</span> academic writing
            </h1>
            <p className={page.heroSubtitle}>
              Real-time feedback, smart outlines, and style guidance — all tailored to your essay type and academic level.
            </p>
            <div className={page.heroActions}>
              <Link href={signupHref({ source: 'home-hero' })} className={page.heroPrimary}>
                Get started free
              </Link>
              <Link href="/pricing" className={page.heroSecondary}>
                See pricing <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <p className={page.heroNote}>No credit card required.</p>
          </div>
        </section>

        {/* ── Features ─────────────────────────────── */}
        <section className={page.features}>
          <div className={page.container}>
            <p className={page.sectionLabel}>Features</p>
            <h2 className={page.sectionTitle}>Everything you need to write well</h2>
            <p className={page.sectionSubtitle}>
              Scriverly combines AI analysis with a focused writing environment so you can think more and revise less.
            </p>
            <div className={page.featureGrid}>
              {features.map(f => (
                <div key={f.href} className={page.featureCard}>
                  <div className={page.featureIcon} aria-hidden="true">{f.icon}</div>
                  <h3 className={page.featureTitle}>
                    <Link href={f.href} className={page.featureLink}>{f.title}</Link>
                  </h3>
                  <p className={page.featureDesc}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Showcase ─────────────────────────────── */}
        <section className={page.howItWorks}>
          <div className={page.container}>
            <div className={page.showcase}>
              <div>
                <p className={page.sectionLabel}>Feedback you can act on</p>
                <h2 className={page.sectionTitle}>See exactly where the marks are going</h2>
                <ul className={page.showcaseList}>
                  {showcasePoints.map(p => (
                    <li key={p.strong}>
                      <Check size={18} aria-hidden="true" />
                      <span><strong>{p.strong}</strong>{p.rest}</span>
                    </li>
                  ))}
                </ul>
                <div className={page.sectionActionsStart}>
                  <Link href="/features/essay-feedback" className={page.heroSecondary}>
                    How essay feedback works <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <SampleAnalysis />
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────── */}
        <section className={page.features}>
          <div className={page.container}>
            <p className={page.sectionLabel}>How it works</p>
            <h2 className={page.sectionTitle}>From blank page to polished draft</h2>
            <p className={page.sectionSubtitle}>
              Three simple steps to an essay you&apos;re proud to submit.
            </p>
            <div className={page.steps}>
              {steps.map(s => (
                <div key={s.n} className={page.step}>
                  <div className={page.stepNumber} aria-hidden="true">{s.n}</div>
                  <h3 className={page.stepTitle}>{s.title}</h3>
                  <p className={page.stepDesc}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Comparison ───────────────────────────── */}
        <section className={page.howItWorks}>
          <div className={page.container}>
            <p className={page.sectionLabel}>Why Scriverly</p>
            <h2 className={page.sectionTitle}>Feedback on the essay, not just the sentences</h2>
            <p className={page.sectionSubtitle}>
              Grammar checkers stop at commas. AI essay writers replace your thinking. Scriverly sits in
              between: essay-level feedback, and every word still yours.
            </p>
            <ComparisonTable />
          </div>
        </section>

        {/* ── Supported options ────────────────────── */}
        <section className={page.features}>
          <div className={page.container}>
            <p className={page.sectionLabel}>Built for academic writing</p>
            <h2 className={page.sectionTitle}>Tailored to the assignment in front of you</h2>
            <p className={page.sectionSubtitle}>
              Tell Scriverly what you are writing once, and every outline and analysis follows it.
            </p>
            <SupportedOptions />
          </div>
        </section>

        {/* ── Audiences ────────────────────────────── */}
        <section className={page.howItWorks}>
          <div className={page.container}>
            <p className={page.sectionLabel}>Who it&apos;s for</p>
            <h2 className={page.sectionTitle}>Made for the way you write</h2>
            <ContentCards
              cards={audiences.map(a => ({
                href:  `/for/${a.slug}`,
                title: a.label,
                desc:  a.description,
              }))}
            />
          </div>
        </section>

        {/* ── Guides ───────────────────────────────── */}
        <section className={page.features}>
          <div className={page.container}>
            <p className={page.sectionLabel}>Free writing guides</p>
            <h2 className={page.sectionTitle}>Learn the craft, not just the fixes</h2>
            <ContentCards
              cards={featuredGuides.map(g => ({
                href:  `/guides/${g.slug}`,
                title: g.title,
                desc:  g.description,
              }))}
            />
            <div className={page.sectionActions}>
              <Link href="/guides" className={page.heroSecondary}>
                Browse all {guides.length} guides <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────── */}
        <section className={page.faq}>
          <div className={page.container}>
            <p className={page.sectionLabel}>FAQ</p>
            <h2 className={page.sectionTitle}>Common questions</h2>
            <FaqList faqs={faqs} />
          </div>
        </section>

        {/* ── CTA band ─────────────────────────────── */}
        <section className={page.ctaBand}>
          <div className={page.container}>
            <h2 className={page.ctaTitle}>Ready to write your best work?</h2>
            <p className={page.ctaSubtitle}>
              Join students and academics who use Scriverly to write clearer, more structured essays.
            </p>
            <div className={page.heroActions}>
              <Link href={signupHref({ source: 'home-footer' })} className={page.heroPrimary}>
                Create a free account
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }}
      />
    </div>
  );
}
