import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentArticle, { ContentCards, ContentCta } from '@/components/marketing/ContentArticle';
import { getFeature } from '@/content/features';
import { GUIDE_CATEGORIES, guides, getGuide, type GuidePage } from '@/content/guides';
import { SITE_NAME, SITE_URL } from '@/config/site';
import { jsonLd, pageMetadata } from '@/libs/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs below exist — anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const base = pageMetadata({
    title:       guide.title,
    description: guide.description,
    path:        `/guides/${guide.slug}`,
  });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type:          'article',
      publishedTime: guide.published,
      modifiedTime:  guide.updated,
    },
  };
}

/** Every word of body copy, for reading time and Article.wordCount. */
function countWords(guide: GuidePage): number {
  const text = [
    guide.intro,
    ...guide.sections.flatMap(s => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? []), ...(s.after ?? [])]),
    ...(guide.faqs ?? []).flatMap(f => [f.q, f.a]),
  ].join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}

const RELATED_GUIDE_COUNT = 4;

/** Guides in the same category first, then the rest, capped. */
function relatedGuides(guide: GuidePage): GuidePage[] {
  const others = guides.filter(g => g.slug !== guide.slug);
  return [
    ...others.filter(g => g.category === guide.category),
    ...others.filter(g => g.category !== guide.category),
  ].slice(0, RELATED_GUIDE_COUNT);
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const feature = getFeature(guide.relatedFeature);
  const otherGuides = relatedGuides(guide);
  const category = GUIDE_CATEGORIES.find(c => c.id === guide.category);
  const wordCount = countWords(guide);
  const readingMinutes = Math.max(1, Math.round(wordCount / 230));

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    articleSection: category?.label,
    wordCount,
    inLanguage: 'en',
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: `${SITE_URL}/opengraph-image`,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <ContentArticle
      content={guide}
      parent={{ label: 'Guides', href: '/guides' }}
      path={path}
      meta={
        <>
          {category?.label} · {readingMinutes} min read · Last updated{' '}
          <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </>
      }
    >
      {feature && (
        <ContentCta
          source={`guide-${guide.slug}`}
          title={`Put it into practice with ${SITE_NAME}`}
          text={feature.description}
        />
      )}
      <ContentCards
        heading="More writing guides"
        cards={otherGuides.map(g => ({
          href:  `/guides/${g.slug}`,
          title: g.title,
          desc:  g.description,
        }))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
    </ContentArticle>
  );
}
