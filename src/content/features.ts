import { FREE_ANALYSIS_LIMIT, FREE_OUTLINE_LIMIT, PREMIUM_PRICE_USD } from '@/config/consts';
import type { ContentPage } from './types';

const pricing = `The free plan includes ${FREE_ANALYSIS_LIMIT} AI analyses and ${FREE_OUTLINE_LIMIT} outline generations each month, with no credit card required. Premium is $${PREMIUM_PRICE_USD} per month and removes both limits.`;

export interface FeaturePage extends ContentPage {
  /** Three or four short facts shown in the "At a glance" block. */
  highlights:    string[];
  /** Slugs of guides worth reading alongside this feature. */
  relatedGuides: string[];
}

export const features: FeaturePage[] = [
  {
    slug:  'essay-feedback',
    title: 'AI Essay Feedback and Scoring',
    label: 'Essay feedback',
    description:
      'Get an overall score, a five-part breakdown, and specific, one-click improvements for your essay — tailored to its type and academic level.',
    intro:
      'Most feedback arrives days after you needed it. Scriverly reads your draft while you are still writing it and tells you, in plain language, what is working and what to fix next.',
    highlights: [
      'Overall score out of 100',
      'Clarity, structure, style, grammar and vocabulary scored separately',
      'Before-and-after rewrites you can apply in one click',
      'Calibrated to your essay type and academic level',
    ],
    sections: [
      {
        heading: 'A score you can act on',
        paragraphs: [
          'Every analysis gives your essay an overall score out of 100, then breaks it into five parts so you can see where the marks are going.',
        ],
        list: [
          'Clarity — whether each sentence says what you mean on the first read.',
          'Structure — how well your paragraphs and argument are organized.',
          'Style alignment — whether the writing fits the essay type and academic level you chose.',
          'Grammar — errors that would cost you marks.',
          'Vocabulary — word choice, range, and precision.',
        ],
        after: [
          'Every analysis also includes two or three sentences of overall feedback: an honest, plain-language read of where the draft stands.',
        ],
      },
      {
        heading: 'Recommendations, not a wall of red ink',
        paragraphs: [
          'Instead of flagging everything, Scriverly picks the three to six changes that would improve your essay most. Each recommendation is tagged by type — structure, argument, clarity, vocabulary, or style — and by severity, so you can start with what matters.',
          'Every recommendation explains the problem, quotes the sentence it is about, and shows a rewritten version of your own sentence. If you like the rewrite, apply it to your draft with one click. If you do not, leave it — the essay is yours.',
        ],
      },
      {
        heading: 'Feedback that knows what you are writing',
        paragraphs: [
          'An argumentative essay for a first-year course is judged differently from a doctoral analysis. When you create an essay you set its type, academic level, subject, and citation style, and the feedback is written with all of that in mind.',
          'Supported essay types are argumentative, analytical, expository, persuasive, narrative, descriptive, and comparative, from high school to doctoral level, with APA, MLA, or Chicago conventions. Change any of these later from the essay’s settings and the next analysis follows the new setting.',
        ],
      },
      {
        heading: 'It keeps up as you write',
        paragraphs: [
          'Open the Analysis panel next to your draft and it refreshes on its own when you pause writing. You can also re-run it whenever you like. If nothing in your essay has changed, you get the saved result back instantly and it does not count against your monthly allowance.',
        ],
      },
      {
        heading: 'How to get the most from it',
        list: [
          'Write a full draft of a section before you analyze it — feedback on three sentences is guesswork.',
          'Fix high-severity structure and argument notes first. Polishing sentences you later cut is wasted effort.',
          'Read the reason behind each grammar fix. The second time you make the same mistake, you will catch it yourself.',
          'Re-run the analysis after a revision to check the change landed, not just that the score moved.',
        ],
        ordered: true,
      },
      {
        heading: 'Your writing stays yours',
        paragraphs: [
          'Your essay is sent to our AI provider only to produce your feedback. We do not use your content to train AI models, and Scriverly never writes the essay for you.',
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [pricing],
      },
    ],
    faqs: [
      {
        q: 'How is the essay score calculated?',
        a: 'The AI reads your full draft alongside the essay type, academic level, subject, and citation style you set, then scores clarity, structure, style alignment, grammar, and vocabulary from 0 to 100.',
      },
      {
        q: 'Is the score the same as the grade my teacher will give?',
        a: 'No. Every marker and rubric is different. Treat the score as a way to compare drafts of the same essay — if it rises after a revision, the essay has most likely improved on the dimensions markers care about.',
      },
      {
        q: 'How long can my essay be?',
        a: 'Each analysis reads up to roughly 7,000 words. Longer documents are analyzed from the beginning up to that limit, so for a dissertation chapter, analyze one section at a time.',
      },
      {
        q: 'Does re-running the analysis use up my free allowance?',
        a: `Only when your essay has changed. If the text is identical to the last analysis, Scriverly returns the saved result instantly and it does not count toward your ${FREE_ANALYSIS_LIMIT} free analyses for the month.`,
      },
    ],
    relatedGuides: ['how-to-write-an-argumentative-essay', 'how-to-write-a-thesis-statement', 'how-to-revise-an-essay'],
  },
  {
    slug:  'essay-outline-generator',
    title: 'Essay Outline Generator',
    label: 'Outline generator',
    description:
      'Turn a title and topic into a structured essay outline with an introduction, body points, and conclusion — matched to your essay type and academic level.',
    intro:
      'The hardest part of an essay is often the first ten minutes. Give Scriverly your title and topic and it returns a structure you can start writing into straight away.',
    highlights: [
      'Introduction, body and conclusion in seconds',
      'Three to five body points sized to your essay',
      'Talking points, never finished paragraphs',
      'Tick items off beside your draft as you write',
    ],
    sections: [
      {
        heading: 'From a title to a plan',
        paragraphs: [
          'Scriverly builds the outline from what you tell it about the essay: the title, subject, an optional summary of what you want to argue, the essay type, and your academic level. The more specific the summary, the more specific the outline.',
          'A summary such as “Argue that remote work increases productivity for knowledge workers, using output studies and a counterargument about collaboration” will produce a far sharper plan than “remote work”.',
        ],
      },
      {
        heading: 'A structure you would recognize',
        paragraphs: [
          'Each outline is split into the three parts every marker expects.',
        ],
        list: [
          'Introduction — a hook, the background your reader needs, and your thesis statement.',
          'Body — three to five main points, depending on how complex the essay is.',
          'Conclusion — your thesis restated, the argument summarized, and a closing thought.',
        ],
        after: [
          'Headings are written for your actual topic rather than generic placeholders like “Main point 1”, and the body is shaped by the essay type and academic level you chose.',
        ],
      },
      {
        heading: 'Talking points, not finished paragraphs',
        paragraphs: [
          'Every item has a heading specific to your topic and a one or two sentence note on what to cover there. It tells you what belongs in the paragraph; it does not write the paragraph. That keeps the thinking, and the words, yours — which is what your institution’s academic integrity policy expects.',
        ],
      },
      {
        heading: 'It sits beside your draft',
        paragraphs: [
          'The outline opens in a panel next to the editor. Tick items off as you write them so you can see how much of the plan is done, and regenerate the outline if your argument changes direction.',
          'You can choose to start with an outline when you create a new essay, or open the panel at any point later.',
        ],
      },
      {
        heading: 'When to regenerate',
        list: [
          'Your thesis has changed — the old plan argues for something you no longer believe.',
          'You changed the essay type or academic level in the essay’s settings.',
          'Your marker asked for a different structure, such as point-by-point instead of block comparison.',
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [pricing],
      },
    ],
    faqs: [
      {
        q: 'Is using an AI outline generator cheating?',
        a: 'An outline is a plan, not submitted work, and Scriverly’s outlines contain headings and notes rather than prose. Most academic integrity policies allow planning help, but check your course rules — some assignments ask you to plan unaided.',
      },
      {
        q: 'How many body points will my outline have?',
        a: 'Between three and five, depending on the essay type, academic level, and how much ground your summary covers.',
      },
      {
        q: 'Can I edit the outline?',
        a: 'You can tick items off and regenerate the whole outline whenever your argument changes. To adjust individual points, change the essay’s summary in its settings and regenerate.',
      },
      {
        q: 'How many outlines can I make for free?',
        a: `${FREE_OUTLINE_LIMIT} each calendar month on the free plan. Premium removes the limit.`,
      },
    ],
    relatedGuides: ['how-to-write-an-essay-outline', 'how-to-write-a-thesis-statement', 'how-to-write-a-body-paragraph'],
  },
  {
    slug:  'grammar-and-style-checker',
    title: 'Grammar and Style Checker for Essays',
    label: 'Grammar and style',
    description:
      'Find genuine spelling and grammar errors and get style suggestions written for academic essays, each with a reason and a one-click fix.',
    intro:
      'General-purpose grammar checkers treat a lab report, a text message, and a dissertation the same way. Scriverly checks your essay as an essay.',
    highlights: [
      'Genuine errors only, each with a reason',
      'Style advice written for academic essays',
      'APA, MLA or Chicago aware',
      'One-click fixes — nothing changes without you',
    ],
    sections: [
      {
        heading: 'Real errors, with reasons',
        paragraphs: [
          'The spelling and grammar check lists genuine mistakes only — not stylistic preferences dressed up as errors — and keeps to the ten that matter most, so a messy first draft does not bury you. Each one shows your original text, the correction, and a short explanation, so you learn the rule instead of just accepting the fix.',
        ],
      },
      {
        heading: 'Style advice for academic writing',
        paragraphs: [
          'Alongside the grammar check, Scriverly gives style recommendations covering structure, argument, clarity, vocabulary, and style. Each one quotes the sentence it is about and offers a rewritten version, so the advice is never abstract.',
          'Typical suggestions include replacing informal phrasing with academic register, cutting filler from long sentences, varying repetitive vocabulary, and making a claim more precise.',
        ],
      },
      {
        heading: 'Citation style aware',
        paragraphs: [
          'Set your essay to APA, MLA, or Chicago and any feedback that touches citations or references is judged against that style.',
        ],
      },
      {
        heading: 'Apply a fix in one click',
        paragraphs: [
          'Every correction and rewrite has an apply button that makes the change in your draft for you. Nothing is changed without you choosing it.',
        ],
      },
      {
        heading: 'How it differs from a general grammar checker',
        list: [
          'It knows the essay type and academic level, so “too informal” means too informal for this assignment.',
          'It comments on argument and structure, not only on sentences.',
          'It explains each change rather than silently rewriting your voice.',
          'It sits inside the editor you are writing in, so there is no copying text back and forth.',
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [
          `Grammar and style feedback is part of every AI analysis. ${pricing}`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Will it rewrite my whole essay?',
        a: 'No. It suggests specific changes to specific sentences, and each one is applied only if you choose it.',
      },
      {
        q: 'Can it format my citations?',
        a: 'Scriverly does not generate citations or bibliographies. When your essay is set to APA, MLA, or Chicago, feedback that touches citations follows that style’s conventions.',
      },
    ],
    relatedGuides: ['how-to-revise-an-essay', 'apa-vs-mla-vs-chicago'],
  },
  {
    slug:  'essay-editor',
    title: 'Distraction-Free Essay Editor with Word Goals',
    label: 'Essay editor',
    description:
      'A clean, focused editor for academic essays with autosave, a live word count, progress toward your word goal, page markers, and AI feedback in a side panel.',
    intro:
      'Scriverly’s editor is built for one job: getting an essay from empty page to finished draft. Everything you need sits beside the text, and everything you do not is out of the way.',
    highlights: [
      'Autosaves as you type',
      'Live word count and word-goal progress',
      'Page markers and optional ruled lines',
      'Outline and AI analysis in a side panel',
    ],
    sections: [
      {
        heading: 'Set the essay up once',
        paragraphs: [
          'A short three-step setup asks for the title, subject, and an optional summary; the essay type, academic level, and citation style; and a word goal and due date. Every AI feature uses these settings, so you never have to explain the assignment twice.',
          'Change any of them later from the essay’s settings.',
        ],
      },
      {
        heading: 'Write without worrying about saving',
        paragraphs: [
          'The editor saves automatically shortly after you stop typing, and shows whether your latest changes are saved. Close the tab, come back on another device, and your draft is where you left it.',
        ],
      },
      {
        heading: 'Know how far you have to go',
        paragraphs: [
          'A live word count and a progress bar toward your word goal sit under the title. Page markers in the margin show roughly where each page would break, which helps when an assignment is set in pages rather than words.',
          'If you prefer the feel of a notebook, switch on ruled lines under your text. The choice is remembered on your device.',
        ],
      },
      {
        heading: 'Feedback and planning in the same window',
        paragraphs: [
          'Open the Outline panel to write against your plan and tick off points as you go, or the Analysis panel to see your score and suggestions update when you pause. Both sit beside the draft instead of in another tab.',
        ],
      },
      {
        heading: 'Formatting that stays out of the way',
        paragraphs: [
          'Headings, bold, italics, lists, and quotations cover what an essay needs. There are no fonts to fiddle with — the formatting your institution asks for is applied when you move the final text into your submission template.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the editor work offline?',
        a: 'Scriverly needs an internet connection to save your work and run AI features. If your connection drops, keep the tab open — the editor shows when changes have not been saved yet.',
      },
      {
        q: 'Can I paste in an essay I have already started?',
        a: 'Yes. Create a new essay and paste your draft into the editor. Word count, page markers, and AI analysis work on pasted text straight away.',
      },
      {
        q: 'How do I get my essay out of Scriverly?',
        a: 'Select the text in the editor and copy it into your word processor or submission template. Headings, lists, and emphasis are kept when you paste.',
      },
    ],
    relatedGuides: ['how-to-write-an-essay-introduction', 'how-to-write-a-body-paragraph'],
  },
  {
    slug:  'essay-dashboard',
    title: 'Essay Dashboard and Deadline Tracker',
    label: 'Essay dashboard',
    description:
      'See every essay in one place with its status, word count, and due date. Track words written and what is due next, and filter drafts from finished work.',
    intro:
      'When you have three essays due in the same fortnight, the hardest part is knowing which one to open. The dashboard answers that the moment you sign in.',
    highlights: [
      'Every essay with status, word count and due date',
      'Overdue and due-soon warnings',
      'Totals for essays finished and words written',
      'Filter by draft, in progress or complete',
    ],
    sections: [
      {
        heading: 'Everything you are writing, at a glance',
        paragraphs: [
          'The dashboard shows how many essays you have, how many are complete, how many are in progress, and how many words you have written in total. Below that, your most recent essays are listed with their type, status, and word count.',
        ],
      },
      {
        heading: 'Deadlines that are hard to miss',
        paragraphs: [
          'Give an essay a due date and its card shows how long you have left. Essays due within three days are highlighted, and anything past its date is marked overdue.',
        ],
      },
      {
        heading: 'Status that updates itself',
        paragraphs: [
          'New essays start as drafts and move to in progress as soon as you start writing. Mark an essay complete from its settings when you have submitted it. On the essays page you can filter by status to see only what still needs work.',
        ],
      },
      {
        heading: 'Built for a full term of writing',
        paragraphs: [
          'There is no limit on how many essays you keep in Scriverly on either plan. Your essays, scores, and outlines stay in your account until you delete them.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a limit on how many essays I can store?',
        a: 'No. Both the free and Premium plans let you keep as many essays as you like. The free plan limits only the number of AI analyses and outlines each month.',
      },
      {
        q: 'Can I delete an essay?',
        a: 'Yes, from the essays page. Deleting an essay removes it from your account permanently, so copy out anything you want to keep first.',
      },
    ],
    relatedGuides: ['how-to-write-an-essay-outline', 'how-to-revise-an-essay'],
  },
];

export function getFeature(slug: string): FeaturePage | undefined {
  return features.find(f => f.slug === slug);
}
