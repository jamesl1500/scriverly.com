import type { Metadata } from 'next';
import { ContentCards, ContentCta, breadcrumbJsonLd, itemListJsonLd } from '@/components/marketing/ContentArticle';
import { GUIDE_CATEGORIES, guides, guidesInCategory } from '@/content/guides';
import { jsonLd, pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Essay Writing Guides',
  description:
    'Free, step-by-step essay writing guides: thesis statements, introductions, body paragraphs, conclusions, every major essay type, revision, and APA, MLA, and Chicago style.',
  path: '/guides',
});

export default function GuidesPage() {
  const listJsonLd = itemListJsonLd(
    'Essay writing guides',
    guides.map(g => ({ name: g.title, href: `/guides/${g.slug}` })),
  );
  const crumbs = breadcrumbJsonLd([{ label: 'Guides', href: '/guides' }]);

  return (
    <section className={page.prosePage}>
      <div className={page.container}>

        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>Guides</p>
          <h1 className={page.proseTitle}>Essay writing guides</h1>
          <p className={page.proseSubtitle}>
            Clear, practical advice on the parts of essay writing that students find hardest —
            written to be used, not just read. Every guide is free, with examples and a checklist
            you can apply to the essay in front of you.
          </p>
        </header>

        <nav className={page.categoryNav} aria-label="Guide categories">
          {GUIDE_CATEGORIES.map(c => (
            <a key={c.id} href={`#${c.id}`} className={page.categoryChip}>
              {c.label} <span>{guidesInCategory(c.id).length}</span>
            </a>
          ))}
        </nav>

        {GUIDE_CATEGORIES.map(category => {
          const inCategory = guidesInCategory(category.id);
          if (inCategory.length === 0) return null;
          return (
            <section key={category.id} id={category.id} className={page.guideCategory} aria-labelledby={`${category.id}-heading`}>
              <h2 id={`${category.id}-heading`} className={page.guideCategoryTitle}>{category.label}</h2>
              <p className={page.guideCategoryDesc}>{category.desc}</p>
              <ContentCards
                cards={inCategory.map(g => ({
                  href:  `/guides/${g.slug}`,
                  title: g.title,
                  desc:  g.description,
                }))}
              />
            </section>
          );
        })}

        <ContentCta
          source="guides-index"
          title="Write your next essay with feedback built in"
          text="Scriverly gives you an outline, a score, and specific improvements as you write."
        />

      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(listJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
    </section>
  );
}
