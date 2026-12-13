import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { FaqList, breadcrumbJsonLd } from '@/components/marketing/ContentArticle';
import { faqJsonLd as buildFaqJsonLd } from '@/content/types';
import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import { SITE_NAME, SITE_URL } from '@/config/site';
import { signupHref } from '@/libs/funnel';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing',
  description: `Start free with ${FREE_ANALYSIS_LIMIT} AI essay analyses and ${FREE_OUTLINE_LIMIT} outlines a month. Upgrade to Premium for $${PREMIUM_PRICE_USD}/month for unlimited feedback.`,
  path: '/pricing',
});

const plans = [
  {
    name: 'Free',
    price: '$0',
    cadence: 'forever',
    blurb: 'Everything you need to see what Scriverly does for a real assignment.',
    cta: 'Start for free',
    href: signupHref({ source: 'pricing', plan: 'free' }),
    featured: false,
    perks: [
      `${FREE_ANALYSIS_LIMIT} AI essay analyses per month`,
      `${FREE_OUTLINE_LIMIT} outline generations per month`,
      'Scores for clarity, structure, style, grammar, and vocabulary',
      'One-click grammar and style fixes',
      'Essay dashboard with word goals and due dates',
      'No credit card required',
    ],
  },
  {
    name: 'Premium',
    price: `$${PREMIUM_PRICE_USD}`,
    cadence: 'per month',
    blurb: 'For writers with more than a few essays a month and no patience for limits.',
    cta: 'Get Premium',
    href: signupHref({ source: 'pricing', plan: 'premium' }),
    featured: true,
    perks: [
      'Unlimited AI essay analyses',
      'Unlimited outline generations',
      'Everything in Free',
      'Cancel any time from your account settings',
    ],
  },
];

const faqs = [
  {
    q: 'Do I need a credit card to start?',
    a: 'No. Create a free account and use the free plan for as long as you like. You only add payment details if you choose to upgrade.',
  },
  {
    q: 'What counts toward the free limit?',
    a: `Each new analysis counts as one of your ${FREE_ANALYSIS_LIMIT} monthly analyses and each new outline as one of your ${FREE_OUTLINE_LIMIT}. If your essay has not changed since the last analysis, you get the saved result back and it does not count.`,
  },
  {
    q: 'When do the free limits reset?',
    a: 'At the start of each calendar month.',
  },
  {
    q: 'Can I cancel Premium?',
    a: 'Yes, at any time from your account settings. You keep Premium until the end of the period you have paid for.',
  },
  {
    q: 'What happens to my essays if I cancel?',
    a: `Nothing. Your essays, scores, and outlines stay in your account. You simply move back to ${FREE_ANALYSIS_LIMIT} analyses and ${FREE_OUTLINE_LIMIT} outlines a month.`,
  },
  {
    q: 'Do free accounts get every feature?',
    a: 'Yes. Free and Premium have exactly the same features. Premium removes the monthly limits on AI analyses and outlines.',
  },
  {
    q: 'How do I pay?',
    a: 'Payments are handled securely by Stripe, and the available payment methods are shown at checkout. Scriverly never sees or stores your full card details.',
  },
  {
    q: 'Is there a limit on how many essays I can write?',
    a: 'No. Both plans let you create and store as many essays as you like.',
  },
];

type Cell = boolean | string;

const comparison: Array<{ label: string; free: Cell; premium: Cell }> = [
  { label: 'AI essay analyses',                     free: `${FREE_ANALYSIS_LIMIT} / month`, premium: 'Unlimited' },
  { label: 'Outline generations',                   free: `${FREE_OUTLINE_LIMIT} / month`,  premium: 'Unlimited' },
  { label: 'Essays stored',                         free: 'Unlimited',                       premium: 'Unlimited' },
  { label: 'Five-part score and recommendations',   free: true,                              premium: true },
  { label: 'Grammar and style fixes with reasons',  free: true,                              premium: true },
  { label: 'APA, MLA and Chicago awareness',        free: true,                              premium: true },
  { label: 'Editor with autosave and word goals',   free: true,                              premium: true },
  { label: 'Dashboard with due dates',              free: true,                              premium: true },
  { label: 'Credit card required',                  free: false,                             premium: true },
];

function CellValue({ value }: { value: Cell }) {
  if (typeof value === 'string') return <>{value}</>;
  return value
    ? <><Check size={16} className={page.compareYes} aria-hidden="true" /><span className="sr-only">Yes</span></>
    : <><Minus size={16} className={page.compareNo} aria-hidden="true" /><span className="sr-only">No</span></>;
}

const pricingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `${SITE_NAME} Premium`,
  url: `${SITE_URL}/pricing`,
  image: [`${SITE_URL}/opengraph-image`, `${SITE_URL}/icons/icon-512.png`],
  description: 'AI writing assistant that scores essays, builds outlines and fixes grammar and style.',
  brand: { '@type': 'Brand', name: SITE_NAME },
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: `${SITE_URL}/pricing` },
    { '@type': 'Offer', name: 'Premium', price: String(PREMIUM_PRICE_USD), priceCurrency: 'USD', url: `${SITE_URL}/pricing` },
  ],
};

const faqJsonLd = buildFaqJsonLd(faqs);
const crumbs = breadcrumbJsonLd([{ label: 'Pricing', href: '/pricing' }]);

export default function PricingPage() {
  return (
    <>
      <section className={page.prosePage}>
        <div className={page.container}>
          <header className={`${page.proseHeader} ${page.centered}`}>
            <p className={page.proseEyebrow}>Pricing</p>
            <h1 className={page.proseTitle}>Start free. Upgrade when you outgrow it.</h1>
            <p className={page.proseSubtitle}>
              Try Scriverly on a real essay at no cost. Premium removes the monthly limits for ${PREMIUM_PRICE_USD} a month.
            </p>
          </header>

          <div className={page.pricingGrid}>
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`${page.planCard} ${plan.featured ? page.planCardFeatured : ''}`}
              >
                {plan.featured && <span className={page.planBadge}>Most popular</span>}
                <h2 className={page.planName}>{plan.name}</h2>
                <p className={page.planPrice}>
                  {plan.price} <span>{plan.cadence}</span>
                </p>
                <p className={page.planBlurb}>{plan.blurb}</p>
                <Link href={plan.href} className={page.heroPrimary}>{plan.cta}</Link>
                <ul className={page.planPerks}>
                  {plan.perks.map(perk => (
                    <li key={perk}>
                      <Check size={15} aria-hidden="true" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={page.planCompare}>
            <h2 className={`${page.sectionTitle} ${page.centered}`}>Compare plans</h2>
            <div className={page.compareWrap}>
              <table className={page.compareTable}>
                <caption className="sr-only">Free and Premium plans compared</caption>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Feature</span></th>
                    <th scope="col">Free</th>
                    <th scope="col" className={page.compareHighlight}>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(row => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td><CellValue value={row.free} /></td>
                      <td className={page.compareHighlight}><CellValue value={row.premium} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={page.faq}>
        <div className={page.container}>
          <p className={page.sectionLabel}>FAQ</p>
          <h2 className={page.sectionTitle}>Pricing questions</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className={page.ctaBand}>
        <div className={page.container}>
          <h2 className={page.ctaTitle}>Not sure yet? Try it on one essay.</h2>
          <p className={page.ctaSubtitle}>
            The free plan is enough to see whether Scriverly helps your writing. No card, no commitment.
          </p>
          <div className={page.heroActions}>
            <Link href={signupHref({ source: 'pricing-footer' })} className={page.heroPrimary}>
              Create a free account
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pricingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
    </>
  );
}
