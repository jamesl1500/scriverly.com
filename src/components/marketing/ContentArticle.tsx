import type { ReactNode } from 'react';
import Link from 'next/link';
import { faqJsonLd, slugify, type ContentPage } from '@/content/types';
import { SITE_URL } from '@/config/site';
import { signupHref } from '@/libs/funnel';
import { jsonLd } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

interface Crumb {
  label: string;
  href:  string;
}

interface ContentArticleProps {
  content:  ContentPage;
  /** Parent section, e.g. { label: 'Features', href: '/features' }. */
  parent:   Crumb;
  /** Path of this page, e.g. '/features/essay-feedback'. */
  path:     string;
  meta?:    ReactNode;
  /** Shown above the FAQ, e.g. a "steps" or "at a glance" block. */
  lead?:     ReactNode;
  children?: ReactNode;
}

/** Pages with at least this many sections get an "On this page" list. */
const TOC_MIN_SECTIONS = 4;

/** Shared layout for feature and guide pages: breadcrumb, header, body copy. */
export default function ContentArticle({ content, parent, path, meta, lead, children }: ContentArticleProps) {
  const breadcrumbs = breadcrumbJsonLd([parent, { label: content.title, href: path }]);

  return (
    <article className={page.prosePage}>
      <div className={page.container}>
        <nav className={page.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={parent.href}>{parent.label}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{content.label}</span>
        </nav>

        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>{parent.label}</p>
          <h1 className={page.proseTitle}>{content.title}</h1>
          <p className={page.proseSubtitle}>{content.intro}</p>
          {meta && <p className={page.proseMeta}>{meta}</p>}
        </header>

        {lead}

        {content.sections.length >= TOC_MIN_SECTIONS && (
          <nav className={page.toc} aria-labelledby="toc-heading">
            <p id="toc-heading" className={page.tocHeading}>On this page</p>
            <ol className={page.tocList}>
              {content.sections.map(section => (
                <li key={section.heading}>
                  <a href={`#${slugify(section.heading)}`}>{section.heading}</a>
                </li>
              ))}
              {content.faqs && content.faqs.length > 0 && (
                <li><a href="#faq">Frequently asked questions</a></li>
              )}
            </ol>
          </nav>
        )}

        <div className={`${page.proseBody} ${page.contentBody}`}>
          {content.sections.map(section => {
            const List = section.ordered ? 'ol' : 'ul';
            return (
              <section key={section.heading} aria-labelledby={slugify(section.heading)}>
                <h2 id={slugify(section.heading)} className={page.anchorTarget}>{section.heading}</h2>
                {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
                {section.list && (
                  <List>
                    {section.list.map(item => <li key={item}>{item}</li>)}
                  </List>
                )}
                {section.after?.map(text => <p key={text}>{text}</p>)}
              </section>
            );
          })}
        </div>

        {content.faqs && content.faqs.length > 0 && (
          <section className={page.contentFaq} aria-labelledby="faq">
            <h2 id="faq" className={`${page.contentCardsHeading} ${page.anchorTarget}`}>
              Frequently asked questions
            </h2>
            <FaqList faqs={content.faqs} />
          </section>
        )}

        {children}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }}
      />
      {content.faqs && content.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(content.faqs)) }}
        />
      )}
    </article>
  );
}

interface CardLink {
  href:  string;
  title: string;
  desc:  string;
}

/** Grid of linked cards — used for index pages and "related" blocks. */
export function ContentCards({ heading, cards }: { heading?: string; cards: CardLink[] }) {
  return (
    <div className={page.contentCards}>
      {heading && <h2 className={page.contentCardsHeading}>{heading}</h2>}
      <ul className={page.contentCardGrid}>
        {cards.map(card => (
          <li key={card.href}>
            <Link href={card.href} className={page.contentCard}>
              <span className={page.contentCardTitle}>{card.title}</span>
              <span className={page.contentCardDesc}>{card.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Closing call to action shared by content pages. */
export function ContentCta({ title, text, source = 'content' }: { title: string; text: string; source?: string }) {
  return (
    <div className={page.contentCta}>
      <h2 className={page.contentCtaTitle}>{title}</h2>
      <p className={page.contentCtaText}>{text}</p>
      <Link href={signupHref({ source })} className={page.heroPrimary}>
        Get started free
      </Link>
    </div>
  );
}

/** Question-and-answer list shared by every page with an FAQ. */
export function FaqList({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  return (
    <dl className={page.faqList}>
      {faqs.map(({ q, a }) => (
        <div key={q} className={page.faqItem}>
          <dt className={page.faqQuestion}>{q}</dt>
          <dd className={page.faqAnswer}>{a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** BreadcrumbList JSON-LD; Home is added as the first crumb. */
export function breadcrumbJsonLd(trail: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: 'Home', href: '/' }, ...trail].map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: crumb.href === '/' ? SITE_URL : `${SITE_URL}${crumb.href}`,
    })),
  };
}

/** ItemList JSON-LD for an index page that links to its children. */
export function itemListJsonLd(name: string, items: Array<{ name: string; href: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: `${SITE_URL}${item.href}`,
    })),
  };
}
