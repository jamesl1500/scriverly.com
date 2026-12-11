import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbJsonLd } from '@/components/marketing/ContentArticle';
import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import { faqJsonLd, slugify, type Faq } from '@/content/types';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Help Center',
  description:
    'Answers to common questions about using Scriverly: creating essays, AI feedback and outlines, plans and billing, your account, and your privacy.',
  path: '/help-center',
});

const categories: Array<{ title: string; articles: Faq[] }> = [
  {
    title: 'Getting started',
    articles: [
      {
        q: 'Creating your first essay',
        a: 'From your dashboard or the Essays page, choose New essay. A three-step setup asks for the title, subject, and an optional summary; the essay type, academic level, and citation style; and an optional word goal and due date. You can then start with a generated outline or go straight to the editor.',
      },
      {
        q: 'How the AI analysis panel works',
        a: 'Open the Analysis panel beside the editor to see your overall score, five sub-scores, style recommendations, and grammar fixes. It refreshes automatically a few seconds after you stop typing, and you can re-run it at any time. If your essay has not changed since the last analysis, the saved result is shown and nothing is used from your allowance.',
      },
      {
        q: 'Using the outline generator',
        a: 'Open the Outline panel and generate an outline from your essay’s title, subject, summary, type, and level. Tick items off as you write them, and regenerate if your argument changes. A more specific summary gives a more specific outline.',
      },
      {
        q: 'Bringing in writing you have already started',
        a: 'Create a new essay and paste your draft into the editor. Headings, lists, and emphasis are kept, and the word count and AI features work on pasted text straight away.',
      },
      {
        q: 'Switching between a blank and ruled page',
        a: 'Use the paper style option in the editor to show ruled lines under your text. The choice is remembered on that device.',
      },
    ],
  },
  {
    title: 'Writing and feedback',
    articles: [
      {
        q: 'Understanding your AI analysis score',
        a: 'Every analysis scores your essay out of 100 overall and separately for clarity, structure, style alignment, grammar, and vocabulary. Use the sub-scores to decide where to focus: low structure means reorganize before polishing sentences. Scores are most useful for comparing drafts of the same essay.',
      },
      {
        q: 'Choosing your academic level and essay type',
        a: 'Pick the level you are studying at — high school, undergraduate, graduate, or doctoral — and the essay type your assignment asks for. Both change how feedback is judged. You can change them later from the essay’s settings, and the next analysis or outline uses the new values.',
      },
      {
        q: 'Citation style support',
        a: 'Set APA, MLA, or Chicago when you create an essay or in its settings. Feedback that touches citations follows that style. Scriverly does not generate citations or reference lists.',
      },
      {
        q: 'Applying style and grammar suggestions',
        a: 'Each recommendation and grammar fix has an apply button that replaces the original text in your draft. If the original sentence has since been edited, apply it manually instead. Nothing is changed unless you choose it.',
      },
      {
        q: 'Analyzing long essays',
        a: 'Each analysis reads up to roughly 7,000 words. For longer documents such as a dissertation, create a separate essay for each chapter or section.',
      },
    ],
  },
  {
    title: 'Plans and billing',
    articles: [
      {
        q: 'What the free plan includes',
        a: `Every feature, with ${FREE_ANALYSIS_LIMIT} AI analyses and ${FREE_OUTLINE_LIMIT} outline generations each calendar month. Limits reset at the start of each month. There is no limit on how many essays you create.`,
      },
      {
        q: 'Upgrading to Premium',
        a: `Go to Settings → Billing and choose Upgrade to Premium, or choose Premium on the pricing page. Checkout is handled by Stripe. Premium is $${PREMIUM_PRICE_USD} a month and removes the monthly limits straight away.`,
      },
      {
        q: 'Cancelling your subscription',
        a: 'Go to Settings → Billing and choose Manage subscription to open the billing portal, where you can cancel. You keep Premium until the end of the period you have paid for, and your essays stay in your account afterwards.',
      },
      {
        q: 'Updating your payment details',
        a: 'Settings → Billing → Manage subscription opens the secure Stripe billing portal, where you can manage your payment method and subscription.',
      },
      {
        q: 'Billing questions and charges',
        a: 'If something about a charge looks wrong, contact us through the contact page with the email address on your account and we will look into it.',
      },
    ],
  },
  {
    title: 'Account and privacy',
    articles: [
      {
        q: 'Changing your email address or password',
        a: 'Go to Settings → Account. Changing your email sends a confirmation link to the new address. If you have forgotten your password, use “Forgot password?” on the log-in page.',
      },
      {
        q: 'Did not receive a verification email',
        a: 'Check your spam or junk folder first. From the verification screen you can request a new email. If it still does not arrive, contact us.',
      },
      {
        q: 'AI training and your content',
        a: 'Your essays are sent to our AI provider only to generate your feedback and outlines. We do not use your content to train AI models, and you keep full ownership of what you write.',
      },
      {
        q: 'Getting a copy of your data',
        a: 'You can copy any essay out of the editor at any time. For a copy of all the personal data we hold about you, email privacy@scriverly.com.',
      },
      {
        q: 'Deleting your account and data',
        a: 'Go to Settings → Danger zone and follow the steps to delete your account. This permanently removes your account, essays, and feedback. If you have Premium, cancel it first so you are not billed again.',
      },
    ],
  },
];

const allArticles = categories.flatMap(c => c.articles);

export default function HelpCenterPage() {
  return (
    <section className={page.prosePage}>
      <div className={page.container}>

        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>Support</p>
          <h1 className={page.proseTitle}>Help center</h1>
          <p className={page.proseSubtitle}>
            Answers to the questions we hear most. If you can&apos;t find what you&apos;re
            looking for, reach out via our{' '}
            <Link href="/contact">contact page</Link> and we&apos;ll get back to you promptly.
          </p>
        </header>

        <div className={page.helpGrid}>
          {categories.map(cat => (
            <section key={cat.title} className={page.helpCategory} aria-labelledby={slugify(cat.title)}>
              <h2 id={slugify(cat.title)} className={page.helpCategoryTitle}>{cat.title}</h2>
              <ul className={page.helpArticles}>
                {cat.articles.map(article => (
                  <li key={article.q}>
                    <details className={page.helpArticle} id={slugify(article.q)}>
                      <summary>{article.q}</summary>
                      <p>{article.a}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className={page.helpCta}>
          <p className={page.helpCtaText}>
            Still need help? Our support team typically responds within one business day.
            Looking for writing advice instead? Try our <Link href="/guides">essay writing guides</Link>.
          </p>
          <Link href="/contact" className={page.heroPrimary}>
            Contact support
          </Link>
        </div>

      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(allArticles)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([{ label: 'Help center', href: '/help-center' }])) }}
      />
    </section>
  );
}
