import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import type { Faq } from './types';

export interface AudiencePage {
  slug:        string;
  /** <title> and og:title. */
  title:       string;
  /** Short label for cards and breadcrumbs. */
  label:       string;
  description: string;
  /** <h1>. */
  headline:    string;
  intro:       string;
  /** Problems this audience faces, each paired with how Scriverly helps. */
  points:      Array<{ title: string; desc: string }>;
  /** How Scriverly fits into this audience's writing process, in order. */
  workflow:    Array<{ title: string; desc: string }>;
  /** Slugs from content/features.ts to link to. */
  features:    string[];
  /** Slugs from content/guides.ts to link to. */
  guides:      string[];
  faqs:        Faq[];
}

const freePlan = `The free plan needs no credit card and includes ${FREE_ANALYSIS_LIMIT} AI analyses and ${FREE_OUTLINE_LIMIT} outlines every month. Premium is $${PREMIUM_PRICE_USD} a month and removes both limits.`;

const integrityFaq: Faq = {
  q: 'Is using Scriverly allowed under academic integrity rules?',
  a: 'Scriverly does not write your essay. It gives feedback, explains errors, and suggests structure, much like a writing center or a tutor would. Policies differ between institutions and courses, so check your own course rules on AI tools — and when in doubt, ask your instructor.',
};

export const audiences: AudiencePage[] = [
  {
    slug:  'students',
    title: 'AI Essay Helper for College Students',
    label: 'College students',
    description:
      'Get instant feedback on your essay drafts, build an outline in seconds, and fix grammar and style before you submit — without handing your essay to a ghostwriter.',
    headline: 'Better essays, without the all-nighter',
    intro:
      'Deadlines do not wait for office hours. Scriverly reads your draft while you are still writing it and tells you what to fix next, so the version you submit is the best one you could write.',
    points: [
      {
        title: 'Know your score before your instructor does',
        desc:  'Get an overall score out of 100 and a breakdown of clarity, structure, style, grammar, and vocabulary the moment you finish a draft.',
      },
      {
        title: 'Beat the blank page',
        desc:  'Generate an outline with headings and talking points that fit your essay type and level, then write it in your own words.',
      },
      {
        title: 'Fix mistakes in one click',
        desc:  'See the problem, the reason, and a rewrite of your own sentence. Apply it or leave it — the essay stays yours.',
      },
      {
        title: 'Juggle every deadline',
        desc:  'See all your essays with due dates and word counts on one dashboard, with overdue and due-soon warnings.',
      },
      {
        title: 'Hit the word count honestly',
        desc:  'A live progress bar toward your word goal shows how far you have to go — and feedback helps you add substance, not padding.',
      },
      {
        title: 'Learn as you go',
        desc:  'Every fix comes with a reason, so the mistakes you make in your first essay of the term are gone by the last.',
      },
    ],
    workflow: [
      { title: 'Set up the assignment', desc: 'Enter the title, subject, essay type, level, citation style, word goal, and due date.' },
      { title: 'Plan', desc: 'Generate an outline and adjust your thesis before you commit to a draft.' },
      { title: 'Draft', desc: 'Write in the editor with the outline beside you, ticking off points as you go.' },
      { title: 'Revise', desc: 'Run an analysis, fix structure first, then apply the grammar and style fixes you agree with.' },
    ],
    features: ['essay-feedback', 'essay-outline-generator', 'essay-dashboard'],
    guides:   ['how-to-write-an-argumentative-essay', 'how-to-write-an-essay-outline', 'how-to-revise-an-essay'],
    faqs: [
      {
        q: 'Will Scriverly write my essay for me?',
        a: 'No. It suggests structure and explains how to improve what you have written. The words are yours, which keeps your work honest and your voice intact.',
      },
      integrityFaq,
      {
        q: 'Do I need to pay to try it?',
        a: `No. ${freePlan}`,
      },
      {
        q: 'Does it work for every subject?',
        a: 'It works for essays in any subject. You set the subject when you create the essay, and feedback takes it into account.',
      },
      {
        q: 'Can I use it on my phone?',
        a: 'Scriverly runs in any modern web browser. Long-form writing is most comfortable on a laptop or desktop.',
      },
    ],
  },
  {
    slug:  'high-school-students',
    title: 'Essay Writing Help for High School Students',
    label: 'High school students',
    description:
      'Feedback set to high school level: clear explanations of grammar and structure, outlines for every essay type, and a score that shows you how to improve.',
    headline: 'Essay feedback that meets you where you are',
    intro:
      'High school is where essay writing is learned, and learning needs feedback. Scriverly gives clear, level-appropriate feedback on every draft — explained in plain language, never written for you.',
    points: [
      {
        title: 'Feedback at your level',
        desc:  'Choose high school as your academic level and feedback is pitched for that standard — not judged against a university paper.',
      },
      {
        title: 'Every essay type you are taught',
        desc:  'Argumentative, persuasive, expository, narrative, descriptive, analytical, and comparative essays are all supported.',
      },
      {
        title: 'Explanations you can learn from',
        desc:  'Every grammar fix and style suggestion explains why, so you understand the rule instead of just clicking accept.',
      },
      {
        title: 'Structure made visible',
        desc:  'Outlines show you the introduction, body, and conclusion every essay needs, with notes on what goes in each.',
      },
    ],
    workflow: [
      { title: 'Pick the essay type', desc: 'Tell Scriverly what kind of essay your teacher has asked for.' },
      { title: 'Plan the paragraphs', desc: 'Generate an outline with a thesis and three to five body points.' },
      { title: 'Write it yourself', desc: 'Draft each paragraph in the editor using the outline as a guide.' },
      { title: 'Check and improve', desc: 'Run an analysis and work through the suggestions before you hand it in.' },
    ],
    features: ['essay-feedback', 'essay-outline-generator', 'grammar-and-style-checker'],
    guides:   ['how-to-write-a-body-paragraph', 'how-to-write-an-essay-introduction', 'how-to-write-a-persuasive-essay'],
    faqs: [
      integrityFaq,
      {
        q: 'Is Scriverly free for high school students?',
        a: freePlan,
      },
      {
        q: 'Does it help with the five-paragraph essay?',
        a: 'Yes. An outline for a short essay gives you an introduction, three body points, and a conclusion — the five-paragraph structure — with notes on what each paragraph should do.',
      },
    ],
  },
  {
    slug:  'graduate-students',
    title: 'Writing Assistant for Graduate Students and Researchers',
    label: 'Graduate students',
    description:
      'Feedback tuned for graduate and doctoral writing: argument structure, precise vocabulary, and APA, MLA, or Chicago conventions, so reviewers read your ideas and not your errors.',
    headline: 'Sharper academic writing at graduate level',
    intro:
      'At this level the ideas are rarely the problem. Structure, precision, and consistency are. Scriverly gives feedback calibrated to graduate and doctoral writing, not generic advice written for a first-year paper.',
    points: [
      {
        title: 'Feedback set to your level',
        desc:  'Choose graduate or doctoral and the analysis judges your argument, register, and vocabulary against that standard.',
      },
      {
        title: 'Structure that holds a long argument',
        desc:  'Check that each paragraph earns its place and that your thesis carries through from introduction to conclusion.',
      },
      {
        title: 'Citation conventions in mind',
        desc:  'Set APA, MLA, or Chicago when you create an essay and feedback follows those conventions.',
      },
      {
        title: 'Precision over padding',
        desc:  'Style recommendations target vague claims, wordy phrasing, and imprecise vocabulary — the habits reviewers notice first.',
      },
      {
        title: 'Chapter by chapter',
        desc:  'Work on a thesis or dissertation one chapter or section at a time, each with its own word goal and deadline.',
      },
      {
        title: 'A second reader on demand',
        desc:  'Get a fresh read of a section at midnight before you send it to your supervisor, not a week later.',
      },
    ],
    workflow: [
      { title: 'Split the work', desc: 'Create one essay per chapter or section, each with its own goal and due date.' },
      { title: 'Draft in focus', desc: 'Write in the editor with autosave and a live word count.' },
      { title: 'Review section by section', desc: 'Analyze each section — up to about 7,000 words at a time — at graduate or doctoral level.' },
      { title: 'Polish before review', desc: 'Apply style and grammar fixes so your supervisor’s comments can focus on the ideas.' },
    ],
    features: ['essay-feedback', 'grammar-and-style-checker', 'essay-editor'],
    guides:   ['how-to-write-a-thesis-statement', 'apa-vs-mla-vs-chicago', 'how-to-write-an-analytical-essay'],
    faqs: [
      {
        q: 'Is my unpublished research safe?',
        a: 'Your writing is sent to our AI provider only to produce your feedback. We do not use it to train AI models, and you keep full ownership of it.',
      },
      {
        q: 'Can it handle a full dissertation?',
        a: 'Each analysis reads up to roughly 7,000 words, so analyze long documents a chapter or section at a time. That also produces more specific feedback.',
      },
      {
        q: 'Which essay types are supported?',
        a: 'Argumentative, analytical, expository, persuasive, narrative, descriptive, and comparative, from high school through doctoral level.',
      },
      integrityFaq,
    ],
  },
  {
    slug:  'esl-writers',
    title: 'Essay Checker for English Language Learners',
    label: 'English language learners',
    description:
      'Write academic English with confidence. Scriverly explains each grammar and style fix, so every essay teaches you something for the next one.',
    headline: 'Write academic English with confidence',
    intro:
      'Academic English has rules that dictionaries do not teach. Scriverly flags the mistakes that cost marks and explains why each change works, so you learn the pattern instead of just accepting a correction.',
    points: [
      {
        title: 'Explanations, not just corrections',
        desc:  'Every suggestion says what is wrong and shows a before-and-after rewrite of your own sentence.',
      },
      {
        title: 'Academic tone, not textbook tone',
        desc:  'Style feedback matches the essay type and level you are writing for, so your work sounds like the genre.',
      },
      {
        title: 'Grow your vocabulary in context',
        desc:  'The vocabulary score and suggestions help you choose more precise words for the argument you are making.',
      },
      {
        title: 'The errors that matter most',
        desc:  'The grammar check keeps to genuine errors, most important first, so you are not overwhelmed by every small preference.',
      },
      {
        title: 'Your ideas, your voice',
        desc:  'Fixes are suggestions you choose to apply, so the essay still sounds like you — just clearer.',
      },
    ],
    workflow: [
      { title: 'Write your draft first', desc: 'Get your ideas down without stopping to check every word.' },
      { title: 'Run an analysis', desc: 'See your score for clarity, grammar, and vocabulary.' },
      { title: 'Learn from each fix', desc: 'Read the reason for each correction before you apply it.' },
      { title: 'Track your patterns', desc: 'Notice which mistakes repeat across essays — and watch them disappear.' },
    ],
    features: ['grammar-and-style-checker', 'essay-feedback'],
    guides:   ['how-to-write-a-thesis-statement', 'how-to-write-a-body-paragraph', 'how-to-revise-an-essay'],
    faqs: [
      {
        q: 'Does it only fix grammar?',
        a: 'No. Alongside grammar, each analysis scores clarity, structure, style alignment, and vocabulary, with specific recommendations for each.',
      },
      {
        q: 'Can I apply fixes myself instead of accepting everything?',
        a: 'Yes. Each fix is optional, so you decide what goes into your essay.',
      },
      {
        q: 'Is the feedback in English only?',
        a: 'Yes. Scriverly is designed for essays written in English, and its feedback is written in English.',
      },
      {
        q: 'Is there a free plan?',
        a: freePlan,
      },
    ],
  },
];

export function getAudience(slug: string): AudiencePage | undefined {
  return audiences.find(a => a.slug === slug);
}
