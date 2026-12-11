import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import ContentArticle, { ContentCards, ContentCta } from '@/components/marketing/ContentArticle';
import { features, getFeature } from '@/content/features';
import { getGuide } from '@/content/guides';
import { jsonLd, pageMetadata } from '@/libs/seo';
import { SITE_NAME, SITE_URL } from '@/config/site';
import page from '@/styles/pages/marketing.module.scss';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs below exist — anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return features.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};

  return pageMetadata({
    title:       feature.title,
    description: feature.description,
    path:        `/features/${feature.slug}`,
  });
}

export default async function FeaturePage({ params }: PageProps) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const otherFeatures = features.filter(f => f.slug !== feature.slug);
  const relatedGuides = feature.relatedGuides.map(getGuide).filter(g => g !== undefined);
  const path = `/features/${feature.slug}`;

  // Describes the feature as part of the Scriverly web app, so search engines
  // can tie each feature page back to the product.
  const featureJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: feature.title,
    description: feature.description,
    url: `${SITE_URL}${path}`,
    about: {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      featureList: feature.highlights,
    },
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  return (
    <ContentArticle
      content={feature}
      parent={{ label: 'Features', href: '/features' }}
      path={path}
      lead={
        <aside className={page.glance} aria-label="At a glance">
          <p className={page.glanceHeading}>At a glance</p>
          <ul className={page.glanceList}>
            {feature.highlights.map(h => (
              <li key={h}><Check size={15} aria-hidden="true" />{h}</li>
            ))}
          </ul>
        </aside>
      }
    >
      <ContentCta
        source={`feature-${feature.slug}`}
        title="Try it on your next essay"
        text="Create a free account and get feedback on your first draft in minutes."
      />
      {relatedGuides.length > 0 && (
        <ContentCards
          heading="Related writing guides"
          cards={relatedGuides.map(g => ({
            href:  `/guides/${g.slug}`,
            title: g.title,
            desc:  g.description,
          }))}
        />
      )}
      <ContentCards
        heading="More features"
        cards={otherFeatures.map(f => ({
          href:  `/features/${f.slug}`,
          title: f.title,
          desc:  f.description,
        }))}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(featureJsonLd) }} />
    </ContentArticle>
  );
}
