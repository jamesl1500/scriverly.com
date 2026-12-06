import type { Metadata } from 'next';
import { ContentCards } from '@/components/marketing/ContentArticle';
import { audiences } from '@/content/audiences';
import { pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Scriverly for every kind of writer',
  description:
    'See how Scriverly helps students, graduate researchers, and English language learners write clearer, better-structured essays.',
  path: '/for',
});

export default function AudiencesPage() {
  return (
    <section className={page.prosePage}>
      <div className={page.container}>
        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>Who it&apos;s for</p>
          <h1 className={page.proseTitle}>Scriverly for every kind of writer</h1>
          <p className={page.proseSubtitle}>
            Pick the description that fits you and see how Scriverly helps with the writing you actually do.
          </p>
        </header>
        <ContentCards
          cards={audiences.map(a => ({
            href:  `/for/${a.slug}`,
            title: a.label,
            desc:  a.description,
          }))}
        />
      </div>
    </section>
  );
}
