import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { ContentCards, FaqList, breadcrumbJsonLd } from '@/components/marketing/ContentArticle';
import { faqJsonLd } from '@/content/types';
import { audiences, getAudience } from '@/content/audiences';
import { getFeature } from '@/content/features';
import { getGuide } from '@/content/guides';
import { FREE_ANALYSIS_LIMIT } from '@/config/consts';
import { signupHref } from '@/libs/funnel';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const audience = getAudience(slug);
  if (!audience) return {};

  return pageMetadata({
    title:       audience.title,
    description: audience.description,
    path:        `/for/${audience.slug}`,
  });
}

export default async function AudiencePage({ params }: PageProps) {
  const { slug } = await params;
  const audience = getAudience(slug);
  if (!audience) notFound();

  const path = `/for/${audience.slug}`;
  const source = `for-${audience.slug}`;
  const features = audience.features.map(getFeature).filter(f => f !== undefined);
  const guides = audience.guides.map(getGuide).filter(g => g !== undefined);

  const crumbs = breadcrumbJsonLd([
    { label: 'Who it’s for', href: '/for' },
    { label: audience.label, href: path },
  ]);
  const faqs = faqJsonLd(audience.faqs);

  return (
    <>
      <section className={page.hero}>
        <div className={page.container}>
          <div className={page.heroBadge}>For {audience.label.toLowerCase()}</div>
          <h1 className={page.heroTitle}>{audience.headline}</h1>
          <p className={page.heroSubtitle}>{audience.intro}</p>
          <div className={page.heroActions}>
            <Link href={signupHref({ source: `${source}-hero` })} className={page.heroPrimary}>
              Get started free
            </Link>
            <Link href="/pricing" className={page.heroSecondary}>
              See pricing <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <p className={page.heroNote}>
            No credit card required. {FREE_ANALYSIS_LIMIT} free analyses every month.
          </p>
        </div>
      </section>

      <section className={page.features}>
        <div className={page.container}>
          <p className={page.sectionLabel}>How Scriverly helps</p>
          <h2 className={page.sectionTitle}>Built around the way you write</h2>
          <div className={page.steps}>
            {audience.points.map((point, i) => (
              <div key={point.title} className={page.step}>
                <div className={page.stepNumber} aria-hidden="true">{i + 1}</div>
                <h3 className={page.stepTitle}>{point.title}</h3>
                <p className={page.stepDesc}>{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={page.howItWorks}>
        <div className={page.container}>
          <p className={page.sectionLabel}>Your workflow</p>
          <h2 className={page.sectionTitle}>How it fits into an assignment</h2>
          <ol className={page.workflow}>
            {audience.workflow.map(step => (
              <li key={step.title}>
                <h3 className={page.workflowTitle}>{step.title}</h3>
                <p className={page.workflowDesc}>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={page.faq}>
        <div className={page.container}>
          <p className={page.sectionLabel}>FAQ</p>
          <h2 className={page.sectionTitle}>Common questions</h2>
          <FaqList faqs={audience.faqs} />

          <ContentCards
            heading="Explore the features"
            cards={features.map(f => ({
              href:  `/features/${f.slug}`,
              title: f.title,
              desc:  f.description,
            }))}
          />
          {guides.length > 0 && (
            <ContentCards
              heading="Writing guides"
              cards={guides.map(g => ({
                href:  `/guides/${g.slug}`,
                title: g.title,
                desc:  g.description,
              }))}
            />
          )}
        </div>
      </section>

      <section className={page.ctaBand}>
        <div className={page.container}>
          <h2 className={page.ctaTitle}>Try it on your next essay</h2>
          <p className={page.ctaSubtitle}>
            Create a free account and get feedback on your first draft in minutes.
          </p>
          <div className={page.heroActions}>
            <Link href={signupHref({ source: `${source}-footer` })} className={page.heroPrimary}>
              Create a free account
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqs) }} />
    </>
  );
}
