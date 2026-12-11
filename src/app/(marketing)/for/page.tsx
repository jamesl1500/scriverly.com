import type { Metadata } from 'next';
import { ContentCards, ContentCta, breadcrumbJsonLd, itemListJsonLd } from '@/components/marketing/ContentArticle';
import { audiences } from '@/content/audiences';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Scriverly for every kind of writer',
  description:
    'See how Scriverly helps high school students, college students, graduate researchers, and English language learners write clearer, better-structured essays.',
  path: '/for',
});

export default function AudiencesPage() {
  const list = itemListJsonLd(
    'Who Scriverly is for',
    audiences.map(a => ({ name: a.title, href: `/for/${a.slug}` })),
  );
  const crumbs = breadcrumbJsonLd([{ label: 'Who it’s for', href: '/for' }]);

  return (
    <section className={page.prosePage}>
      <div className={page.container}>
        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>Who it&apos;s for</p>
          <h1 className={page.proseTitle}>Scriverly for every kind of writer</h1>
          <p className={page.proseSubtitle}>
            A first essay in high school and a doctoral chapter need very different feedback.
            Pick the description that fits you and see how Scriverly helps with the writing you
            actually do.
          </p>
        </header>
        <ContentCards
          cards={audiences.map(a => ({
            href:  `/for/${a.slug}`,
            title: a.label,
            desc:  a.description,
          }))}
        />
        <ContentCta
          source="for-index"
          title="Whatever you are writing, start free"
          text="Set your essay type and academic level, and Scriverly tailors every outline and analysis to match."
        />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(list) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
    </section>
  );
}
