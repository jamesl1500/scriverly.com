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
  /** Slugs from content/features.ts to link to. */
  features:    string[];
  /** Slugs from content/guides.ts to link to. */
  guides:      string[];
  faqs:        Array<{ q: string; a: string }>;
}

export const audiences: AudiencePage[] = [
  {
    slug:  'students',
    title: 'AI Essay Helper for Students',
    label: 'Students',
    description:
      'Get instant feedback on your essay drafts, build an outline in seconds, and fix grammar and style before you submit — without handing your essay to a ghostwriter.',
    headline: 'Better essays, without the all-nighter',
    intro:
      'Deadlines do not wait for office hours. Scriverly reads your draft while you are still writing it and tells you what to fix next, so the version you submit is the best one you could write.',
    points: [
      {
        title: 'Know your score before your teacher does',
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
    ],
    features: ['essay-feedback', 'essay-outline-generator'],
    guides:   ['how-to-write-an-argumentative-essay', 'how-to-write-an-essay-outline'],
    faqs: [
      {
        q: 'Will Scriverly write my essay for me?',
        a: 'No. It suggests structure and explains how to improve what you have written. The words are yours, which keeps your work honest and your voice intact.',
      },
      {
        q: 'Do I need to pay to try it?',
        a: 'No. The free plan needs no credit card and includes monthly AI analyses and outlines, enough to see the difference on a real assignment.',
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
    ],
    features: ['essay-feedback', 'grammar-and-style-checker'],
    guides:   ['how-to-write-a-thesis-statement', 'how-to-write-an-argumentative-essay'],
    faqs: [
      {
        q: 'Is my unpublished research safe?',
        a: 'Your writing is sent to our AI provider only to produce your feedback. We do not use it to train AI models, and you keep full ownership of it.',
      },
      {
        q: 'Which essay types are supported?',
        a: 'Argumentative, analytical, expository, persuasive, narrative, descriptive, and comparative, from high school through doctoral level.',
      },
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
    ],
    features: ['grammar-and-style-checker', 'essay-feedback'],
    guides:   ['how-to-write-a-thesis-statement', 'how-to-write-an-essay-outline'],
    faqs: [
      {
        q: 'Does it only fix grammar?',
        a: 'No. Alongside grammar, each analysis scores clarity, structure, style alignment, and vocabulary, with specific recommendations for each.',
      },
      {
        q: 'Can I apply fixes myself instead of accepting everything?',
        a: 'Yes. Each fix is optional, so you decide what goes into your essay.',
      },
    ],
  },
];

export function getAudience(slug: string): AudiencePage | undefined {
  return audiences.find(a => a.slug === slug);
}
