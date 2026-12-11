import type { GuidePage } from './guides';

/**
 * Guides added after the first three. Kept in their own file so neither grows
 * unwieldy; `guides.ts` merges them into the single exported list.
 */
export const moreGuides: GuidePage[] = [
  // ── Essay structure ─────────────────────────────────────────────────────────
  {
    slug:  'how-to-write-an-essay-introduction',
    title: 'How to Write an Essay Introduction',
    label: 'Introductions',
    category: 'essay-structure',
    description:
      'How to write an essay introduction that earns attention, gives the right context, and ends on a clear thesis — with a three-part formula and examples.',
    intro:
      'Your introduction has one job: get the reader from “what is this about?” to “I know what you are arguing and why it matters” in a single paragraph. Most introductions fail by trying to do more than that.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-feedback',
    sections: [
      {
        heading: 'The three parts of an introduction',
        list: [
          'Hook: one or two sentences that make the reader want to keep going.',
          'Context: the background a reader needs to understand your thesis — definitions, the debate, the text or period you are writing about.',
          'Thesis: your answer to the question, usually as the final sentence.',
        ],
        ordered: true,
        after: [
          'Think of it as a funnel: start with something specific and interesting, widen just enough to orient the reader, then narrow to your claim.',
        ],
      },
      {
        heading: 'Hooks that work in academic writing',
        paragraphs: [
          'A hook does not have to be dramatic. In an academic essay the best hooks are precise and relevant to the argument that follows.',
        ],
        list: [
          'A surprising fact or statistic, with its source.',
          'A short, telling quotation from the text you are analyzing.',
          'A concrete example or case that illustrates the problem.',
          'A widely held view that your essay will complicate.',
        ],
      },
      {
        heading: 'Hooks to avoid',
        list: [
          '“Since the dawn of time…” — too broad to mean anything.',
          'Dictionary definitions of common words.',
          'Rhetorical questions you never answer.',
          '“In this essay I will…” as the very first sentence.',
        ],
      },
      {
        heading: 'How much context to give',
        paragraphs: [
          'Give only what the reader needs to understand the thesis. If you are writing about a novel, name the author and title and say just enough about the plot to set up your claim. Detailed evidence belongs in the body paragraphs.',
          'A useful test: could you delete the sentence and still understand the thesis? If so, it is probably body material — or not needed at all.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Question: Should universities make lecture recordings available to all students?',
          'Hook: “For a student who works night shifts, a 9 a.m. lecture is not a choice between attending and skipping — it is a choice between learning and sleeping.” Context: “Recording lectures began as an accessibility measure, but it is now standard at many institutions, and critics argue it encourages absence.” Thesis: “Universities should record all lectures, because the benefits for students with disabilities, caring responsibilities, and jobs outweigh a modest fall in attendance that recordings themselves help to offset.”',
        ],
      },
      {
        heading: 'Write it last',
        paragraphs: [
          'It is easier to introduce an argument you have already made. Draft a rough introduction so you have a working thesis, write the body, then return and rewrite the introduction so it matches the essay you actually wrote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long should an essay introduction be?',
        a: 'Roughly 10 percent of the essay. For a 1,000-word essay that is about 100 words — one paragraph. Longer papers may use two paragraphs, but the thesis still comes at the end.',
      },
      {
        q: 'Should I summarize my main points in the introduction?',
        a: 'A brief roadmap is useful in long essays and some disciplines, such as the social sciences. In a short essay a clear thesis is usually enough.',
      },
      {
        q: 'Can I start with a quotation?',
        a: 'Yes, if it is short and you explain its relevance immediately. Avoid famous quotations that have no direct link to your argument.',
      },
    ],
  },
  {
    slug:  'how-to-write-a-body-paragraph',
    title: 'How to Write a Strong Body Paragraph (PEEL Method)',
    label: 'Body paragraphs',
    category: 'essay-structure',
    description:
      'Build every body paragraph around one claim using the PEEL structure — point, evidence, explanation, link — with examples and common mistakes.',
    intro:
      'Body paragraphs are where an essay is won or lost. Each one should prove one thing, and do it so clearly that a reader skimming only the first sentence of each paragraph could follow your argument.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-feedback',
    sections: [
      {
        heading: 'The PEEL structure',
        list: [
          'Point: a topic sentence that states the paragraph’s claim.',
          'Evidence: a quotation, statistic, study, or example that supports it.',
          'Explanation: how and why the evidence proves the point.',
          'Link: a sentence connecting the point back to the thesis or on to the next paragraph.',
        ],
        ordered: true,
        after: [
          'You will see variations — PEEL, PEAL, PEEC, TEEL — but they describe the same shape: claim, proof, reasoning, connection.',
        ],
      },
      {
        heading: 'Write a topic sentence that makes a claim',
        paragraphs: [
          'A topic sentence is a mini-thesis. “Social media is used by many teenagers” states a fact. “Social media harms teenage sleep more than any other screen activity because it is designed to be endless” makes a claim the rest of the paragraph can prove.',
        ],
      },
      {
        heading: 'Choose evidence that fits the claim',
        paragraphs: [
          'Use the most specific evidence you have. A precise figure from a named study is stronger than a general statement, and a short, well-chosen quotation is stronger than a long one. Introduce evidence so the reader knows where it comes from, and cite it in the style your course uses.',
        ],
      },
      {
        heading: 'Explanation is where the marks are',
        paragraphs: [
          'Markers consistently say the same thing: students drop in evidence and move on. Explanation is the analysis — what the evidence shows, why it matters, and how it supports your point. As a rule of thumb, spend at least as many words explaining evidence as quoting it.',
          'Useful prompts: “This suggests…”, “This matters because…”, “Unlike X, this shows…”.',
        ],
      },
      {
        heading: 'Link the paragraph to the argument',
        paragraphs: [
          'End by showing how the paragraph advances the thesis, or by setting up the next point. Avoid simply repeating the topic sentence — a link should move the argument on.',
        ],
      },
      {
        heading: 'Example paragraph',
        paragraphs: [
          'The labels in brackets show each part of the structure; the evidence slot shows where your cited source goes.',
          '(Point) Restricting phones in lessons improves attention because it removes the cost of constant task-switching. (Evidence) [Cite a study here — for example, research comparing how much of a lecture students recall with their phone on the desk versus in another room.] (Explanation) The mere presence of a phone draws on attention students need for learning; a restriction therefore helps even well-behaved students, not just those who misuse their devices. (Link) If restrictions help the students who would never break the rules, the case for them does not depend on discipline at all.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Two or three points crammed into one paragraph.',
          'A topic sentence that is a fact rather than a claim.',
          'Quotations left to speak for themselves.',
          'Paragraphs that summarize a source instead of using it.',
          'No link back to the thesis.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long should a body paragraph be?',
        a: 'Usually 150 to 250 words in a school or undergraduate essay. If a paragraph runs past a page, it probably contains two points.',
      },
      {
        q: 'How many body paragraphs should an essay have?',
        a: 'Three is the classic number for a five-paragraph essay, but the right number is however many points your thesis needs — typically three to five for 1,000 to 2,000 words.',
      },
      {
        q: 'Can a body paragraph have more than one piece of evidence?',
        a: 'Yes. Two pieces of evidence that support the same point, each with its own explanation, often make a stronger paragraph than one.',
      },
    ],
  },
  {
    slug:  'how-to-write-a-conclusion',
    title: 'How to Write an Essay Conclusion',
    label: 'Conclusions',
    category: 'essay-structure',
    description:
      'Write a conclusion that does more than repeat your introduction: restate the thesis with new weight, pull the argument together, and end on why it matters.',
    intro:
      'A good conclusion leaves the reader with your argument fixed in their mind. A weak one repeats the introduction word for word and stops. The difference is mostly one question: so what?',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-feedback',
    sections: [
      {
        heading: 'What a conclusion should do',
        list: [
          'Restate the thesis in new words, now that you have proved it.',
          'Pull the main points together to show how they add up.',
          'Answer “so what?” — why the argument matters beyond this essay.',
        ],
        ordered: true,
      },
      {
        heading: 'Restate, don’t repeat',
        paragraphs: [
          'Your reader has now seen the evidence, so the thesis can carry more weight than it did in the introduction. Compare “Schools should restrict phones because it improves attention” with “Restricting phones is less about discipline than about giving every student the same chance to concentrate.” The second reflects what the essay showed.',
        ],
      },
      {
        heading: 'Synthesize rather than summarize',
        paragraphs: [
          'A summary lists your points again. A synthesis shows how they connect: “Because attention improves, and because the benefit is greatest for students who struggle most, restrictions narrow the gap rather than simply raising averages.”',
        ],
      },
      {
        heading: 'Ways to answer “so what?”',
        list: [
          'Point to a consequence: what should change if your argument is right?',
          'Connect to a bigger debate your topic is part of.',
          'Note a question your essay raises for further research.',
          'Return to the image or example from your hook, now seen differently.',
        ],
      },
      {
        heading: 'What to leave out',
        list: [
          'New evidence or a new argument — if it matters, it belongs in the body.',
          '“In conclusion” as the opening words. The reader can see it is the last paragraph.',
          'Apologies or hedging, such as “this is only my opinion”.',
          'Sweeping claims your essay has not earned.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long should a conclusion be?',
        a: 'About the same length as your introduction — roughly 10 percent of the essay, and usually a single paragraph.',
      },
      {
        q: 'Can I ask a question at the end of my essay?',
        a: 'A forward-looking question can work if your essay has answered its main question first. Do not end on a question your essay should have answered.',
      },
      {
        q: 'Should I use “in conclusion”?',
        a: 'It is not wrong, but it is unnecessary. Start with the restated thesis instead.',
      },
    ],
  },

  // ── Essay types ─────────────────────────────────────────────────────────────
  {
    slug:  'how-to-write-a-compare-and-contrast-essay',
    title: 'How to Write a Compare and Contrast Essay',
    label: 'Compare and contrast essays',
    category: 'essay-types',
    description:
      'Plan and write a compare and contrast essay: choosing a basis for comparison, the block and point-by-point structures, and a thesis that says what the comparison reveals.',
    intro:
      'A compare and contrast essay looks at two or more subjects side by side. The trap is producing two lists of facts. The goal is an argument: what do we understand about these subjects only by putting them together?',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-outline-generator',
    sections: [
      {
        heading: 'Choose a basis for comparison',
        paragraphs: [
          'Decide what you are comparing the subjects on — their causes, methods, themes, effects, or assumptions. Two novels can be compared on how they treat memory; two policies on who bears their costs. Without a basis, a comparison becomes a list.',
        ],
      },
      {
        heading: 'Brainstorm similarities and differences',
        paragraphs: [
          'Draw two columns, or a Venn diagram, and list every point of similarity and difference under your chosen basis. Then circle the three or four that are most revealing. Obvious similarities (“both are novels”) rarely make the cut.',
        ],
      },
      {
        heading: 'Write a comparative thesis',
        paragraphs: [
          'Weak: “The French and American revolutions had similarities and differences.” Strong: “Although both revolutions appealed to universal rights, the American revolution preserved existing institutions while the French one tried to replace them, which explains their very different aftermaths.” A strong thesis names the basis and says what the comparison shows.',
        ],
      },
      {
        heading: 'Pick a structure',
        list: [
          'Block method: everything about subject A, then everything about subject B, then a section that brings them together. Simple to write and good for short essays, but the comparison can get lost.',
          'Point-by-point method: each body paragraph takes one point and discusses both subjects. Harder to write, but keeps the comparison in front of the reader and is usually preferred for longer essays.',
        ],
      },
      {
        heading: 'Use comparative language',
        paragraphs: [
          'Signal the relationship in every paragraph so the reader never has to infer it.',
        ],
        list: [
          'Similarity: likewise, similarly, in the same way, both.',
          'Difference: whereas, by contrast, unlike, on the other hand, however.',
          'Weight: more significantly, the crucial difference is.',
        ],
      },
      {
        heading: 'Common mistakes',
        list: [
          'Describing each subject without ever comparing them.',
          'Giving one subject far more space than the other.',
          'A conclusion that says only “they are similar in some ways and different in others”.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I use the block or point-by-point structure?',
        a: 'Point-by-point for most essays over about 1,000 words, because it keeps the comparison visible. Block works for short essays or when the subjects need a lot of explanation before they can be compared.',
      },
      {
        q: 'Do I need to cover similarities and differences equally?',
        a: 'No. Focus on whichever is more revealing. Comparing two things that look alike often means emphasizing differences, and vice versa.',
      },
      {
        q: 'Which essay type should I pick in Scriverly?',
        a: 'Choose “Comparative” when you create the essay so that outlines and feedback are written for a comparison.',
      },
    ],
  },
  {
    slug:  'how-to-write-an-analytical-essay',
    title: 'How to Write an Analytical Essay',
    label: 'Analytical essays',
    category: 'essay-types',
    description:
      'Learn how to write an analytical essay that goes beyond summary: forming an interpretive claim, close reading evidence, and explaining how and why it works.',
    intro:
      'An analytical essay asks how or why something works — a poem, a historical event, a policy, an advertisement. It is less about whether something is good or bad and more about showing the reader something they would not have seen on their own.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-feedback',
    sections: [
      {
        heading: 'Analysis versus summary',
        paragraphs: [
          'Summary says what happens. Analysis says how it happens, why it matters, and what it means. “Macbeth kills Duncan” is summary. “Macbeth’s hallucinated dagger shows that his ambition has already outrun his reason before he commits the murder” is analysis.',
          'If a sentence could be written by someone who had only read a plot summary, it is not analysis.',
        ],
      },
      {
        heading: 'Ask a how or why question',
        paragraphs: [
          'Start with a question that has no obvious answer: why does the narrator never name the town? How does the speech build trust before asking for sacrifice? What explains the policy’s failure in rural areas? Your thesis is your answer.',
        ],
      },
      {
        heading: 'Write an interpretive thesis',
        paragraphs: [
          'An analytical thesis makes a claim about meaning or mechanism, and it should be something a careful reader could interpret differently. “The novel uses weather imagery” is an observation. “The novel uses weather to show that its characters’ choices matter less than forces they cannot control” is an interpretation.',
        ],
      },
      {
        heading: 'Close read your evidence',
        paragraphs: [
          'Choose short pieces of evidence and look at them closely: a word choice, an image, a structural shift, a statistic’s framing. Quote only the words you are analyzing, then spend several sentences on what they do.',
        ],
      },
      {
        heading: 'Structure the essay around claims',
        paragraphs: [
          'Organize body paragraphs by idea, not by the order things appear in the source. Each paragraph should advance a part of your interpretation; together they should build toward the thesis.',
        ],
      },
      {
        heading: 'Useful verbs for analysis',
        list: [
          'suggests, implies, reveals, exposes',
          'emphasizes, undercuts, complicates, reinforces',
          'contrasts, echoes, anticipates, transforms',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I give my opinion in an analytical essay?',
        a: 'Your interpretation is an opinion, but it must be supported by evidence from the source. Avoid evaluative statements like “this is a great poem” unless the assignment asks for evaluation.',
      },
      {
        q: 'How much should I quote?',
        a: 'Quote less than you think. Short, precise quotations that you analyze in depth earn more credit than long passages.',
      },
      {
        q: 'What is the difference between analytical and argumentative essays?',
        a: 'Both make a claim and support it. An analytical essay interprets how or why something works; an argumentative essay takes a position on what should be believed or done.',
      },
    ],
  },
  {
    slug:  'how-to-write-a-persuasive-essay',
    title: 'How to Write a Persuasive Essay',
    label: 'Persuasive essays',
    category: 'essay-types',
    description:
      'How to write a persuasive essay that moves a reader to agree or act — using ethos, pathos, and logos, a clear call to action, and an honest answer to objections.',
    intro:
      'A persuasive essay tries to change what the reader thinks or does. Evidence still matters, but so do credibility, audience, and emotion — used honestly.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-feedback',
    sections: [
      {
        heading: 'Know your audience',
        paragraphs: [
          'Persuasion depends on who you are persuading. A school board, your classmates, and a newspaper’s readers care about different things and need different evidence. Write down who the reader is and what they currently believe before you plan.',
        ],
      },
      {
        heading: 'Take a clear position',
        paragraphs: [
          'Your thesis should state what you want the reader to believe or do: “Our town should replace its parking minimums with a parking cap downtown.” Vague positions persuade no one.',
        ],
      },
      {
        heading: 'Use the three appeals',
        list: [
          'Logos — logic and evidence: data, examples, cause and effect.',
          'Ethos — credibility: fair treatment of the topic, reliable sources, relevant experience.',
          'Pathos — emotion and values: a concrete story or image that makes the stakes real.',
        ],
        after: [
          'Strong persuasive essays lead with logos and use pathos sparingly. An emotional appeal without evidence reads as manipulation.',
        ],
      },
      {
        heading: 'Order your reasons for impact',
        paragraphs: [
          'A common pattern is to open with a strong reason, put the weaker ones in the middle, and finish with your strongest. Readers remember beginnings and endings best.',
        ],
      },
      {
        heading: 'Answer objections',
        paragraphs: [
          'Your reader already has objections. Name the most likely one and respond to it: “Some business owners worry customers will stop coming” — then answer it with evidence, such as what happened to trade in towns that made the same change. Ignoring objections makes you look either unaware or evasive.',
        ],
      },
      {
        heading: 'End with a call to action',
        paragraphs: [
          'Tell the reader what to do with your argument — vote, change a policy, reconsider a belief — and make the request specific and achievable.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a persuasive essay the same as an argumentative essay?',
        a: 'They overlap. Argumentative essays rely mainly on evidence and fair treatment of opposing views; persuasive essays can also appeal to emotion and values and usually end with a call to action.',
      },
      {
        q: 'Can I use personal stories?',
        a: 'Yes, briefly, as a way to make an abstract point concrete. Support the story with evidence that it is typical.',
      },
      {
        q: 'Which essay type should I pick in Scriverly?',
        a: 'Choose “Persuasive” so feedback judges your appeals and call to action, rather than holding you to the stricter balance of an argumentative essay.',
      },
    ],
  },
  {
    slug:  'how-to-write-an-expository-essay',
    title: 'How to Write an Expository Essay',
    label: 'Expository essays',
    category: 'essay-types',
    description:
      'Write a clear expository essay that explains a topic objectively: choosing a focus, organizing information logically, and staying neutral without being dull.',
    intro:
      'An expository essay explains. It tells the reader how something works, why something happened, or what something is — without arguing for a side. Clarity and organization are everything.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-outline-generator',
    sections: [
      {
        heading: 'Common forms of expository writing',
        list: [
          'Process: how something works or how to do it.',
          'Cause and effect: why something happened and what followed.',
          'Definition: what a concept means and how it is used.',
          'Classification: the types or categories within a topic.',
          'Problem and solution: a problem and the ways it has been addressed.',
        ],
      },
      {
        heading: 'Narrow the topic',
        paragraphs: [
          '“Climate change” is too big to explain in 1,000 words. “How ocean acidification affects coral reefs” is not. Choose a focus you can explain thoroughly in the space you have.',
        ],
      },
      {
        heading: 'Write a thesis that states your angle',
        paragraphs: [
          'An expository thesis does not take a side, but it does set out what you will explain and how: “Ocean acidification damages coral reefs in three connected ways: it weakens skeletons, slows growth, and makes reefs more vulnerable to storms.”',
        ],
      },
      {
        heading: 'Organize for the reader',
        paragraphs: [
          'Order your points so each one makes the next easier to understand — chronologically for processes and histories, from cause to effect, or from simple to complex. Use clear topic sentences so the reader always knows where they are.',
        ],
      },
      {
        heading: 'Stay objective without being flat',
        paragraphs: [
          'Use third person, precise vocabulary, and reliable sources. Avoid loaded words (“shocking”, “obviously”). Clarity is interesting: a well-chosen example or analogy keeps the reader engaged without adding opinion.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I include my opinion in an expository essay?',
        a: 'No. The aim is to inform. If you find yourself arguing that something should happen, the assignment may really be argumentative — check the prompt.',
      },
      {
        q: 'Do expository essays need citations?',
        a: 'Yes, whenever you use facts, figures, or ideas from a source. Use the citation style your course requires.',
      },
    ],
  },
  {
    slug:  'how-to-write-a-narrative-essay',
    title: 'How to Write a Narrative Essay',
    label: 'Narrative essays',
    category: 'essay-types',
    description:
      'Write a narrative essay that tells a true story with a point: choosing the right moment, structuring the arc, showing rather than telling, and reflecting on meaning.',
    intro:
      'A narrative essay tells a story — usually your own — to make a point. It is the essay type closest to fiction, but it is still an essay: the story exists to show the reader something.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'essay-editor',
    sections: [
      {
        heading: 'Choose a small moment',
        paragraphs: [
          'The best narrative essays focus on a single event or a short period: a conversation, a mistake, a first day. “My summer job” is too broad. “The afternoon I had to tell a customer we had lost her dog” is a story.',
        ],
      },
      {
        heading: 'Know what the story means',
        paragraphs: [
          'Before you write, finish this sentence: “This story shows that…”. The answer is your controlling idea. You may never state it directly, but every scene should serve it.',
        ],
      },
      {
        heading: 'Structure the arc',
        list: [
          'Opening: drop the reader into the moment.',
          'Rising action: the tension or problem builds.',
          'Climax: the turning point.',
          'Resolution: what happened next.',
          'Reflection: what you understand now that you did not then.',
        ],
        ordered: true,
      },
      {
        heading: 'Show, don’t tell',
        paragraphs: [
          '“I was nervous” tells. “I read the first line of my speech four times without taking in a word” shows. Use concrete detail, dialogue, and action to let the reader feel the moment rather than being told about it.',
        ],
      },
      {
        heading: 'Make the reflection earn its place',
        paragraphs: [
          'The reflection is what turns a story into an essay. Avoid clichés (“I learned to never give up”). Be specific about what changed in how you think or act — and be honest if the lesson was complicated.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I write a narrative essay in first person?',
        a: 'Yes. Most narrative essays use “I”. Keep the tense consistent — past tense is most common.',
      },
      {
        q: 'Is a personal statement a narrative essay?',
        a: 'Often, in part. Personal statements usually combine a short narrative with reflection on what it shows about you.',
      },
    ],
  },

  // ── Planning and revising ───────────────────────────────────────────────────
  {
    slug:  'how-to-revise-an-essay',
    title: 'How to Revise and Proofread an Essay: A Checklist',
    label: 'Revising and proofreading',
    category: 'writing-process',
    description:
      'A practical revision checklist: fix the argument first, then paragraphs, then sentences, then proofread — plus techniques for catching the errors you always miss.',
    intro:
      'Revision is not proofreading. Proofreading fixes typos; revision fixes the essay. Doing them in the right order is the fastest way to a better grade.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'grammar-and-style-checker',
    sections: [
      {
        heading: 'Revise from big to small',
        list: [
          'Argument: does the essay answer the question, and does the thesis match what you argued?',
          'Structure: does each paragraph make one point, in an order that builds?',
          'Paragraphs: does each one have evidence and explanation?',
          'Sentences: are they clear, concise, and in an academic register?',
          'Proofreading: spelling, grammar, punctuation, and citations.',
        ],
        ordered: true,
        after: [
          'Working top-down means you never polish a sentence you later delete.',
        ],
      },
      {
        heading: 'Step away first',
        paragraphs: [
          'Leave the draft for at least a few hours, ideally a day. You need to read it as a reader, not as the person who remembers what they meant.',
        ],
      },
      {
        heading: 'Check the argument with a reverse outline',
        paragraphs: [
          'Write down the main point of each paragraph in a few words. Read the list on its own. Does it form a logical argument for your thesis? Are any points repeated, missing, or out of order? Fix the structure before anything else.',
        ],
      },
      {
        heading: 'Tighten your sentences',
        list: [
          'Cut throat-clearing: “It is important to note that”, “In today’s society”.',
          'Replace vague words — “things”, “aspects”, “very” — with precise ones.',
          'Turn passive constructions active where the actor matters.',
          'Split sentences that run past three lines.',
          'Check that every “this” is followed by a noun: “this finding”, not just “this”.',
        ],
      },
      {
        heading: 'Proofread differently',
        paragraphs: [
          'Your brain autocorrects familiar text. Change how you read so you see what is really there.',
        ],
        list: [
          'Read aloud, slowly.',
          'Change the font or size before your final read.',
          'Read the last sentence first and work backwards.',
          'Keep a list of your own recurring mistakes and search for them.',
        ],
      },
      {
        heading: 'Final checks before you submit',
        list: [
          'Word count within the limit.',
          'Every source cited in the text appears in the reference list, and vice versa.',
          'Formatting matches the required style: title page, headings, margins, spacing.',
          'File named and saved as the assignment asks.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many drafts should an essay go through?',
        a: 'At least two: one to get the argument down and one to revise it. Most strong essays go through three or more, with a final proofread at the end.',
      },
      {
        q: 'Can a grammar checker replace proofreading?',
        a: 'No. Checkers miss correctly spelled wrong words and cannot tell whether a sentence says what you meant. Use one to catch errors, then read the essay yourself.',
      },
    ],
  },

  // ── Citations and style ─────────────────────────────────────────────────────
  {
    slug:  'apa-vs-mla-vs-chicago',
    title: 'APA vs MLA vs Chicago: Which Citation Style Should You Use?',
    label: 'APA, MLA and Chicago',
    category: 'citations',
    description:
      'The differences between APA, MLA, and Chicago style — who uses each, how in-text citations and reference lists work, and side-by-side examples.',
    intro:
      'APA, MLA, and Chicago are the three citation styles students meet most. They all do the same job — showing where your evidence comes from — but they format it differently, and different subjects expect different styles.',
    published: '2026-12-10',
    updated:   '2026-12-10',
    relatedFeature: 'grammar-and-style-checker',
    sections: [
      {
        heading: 'Which style should you use?',
        paragraphs: [
          'Always follow your instructor or publication first. If you have a free choice, the conventions are:',
        ],
        list: [
          'APA (American Psychological Association): psychology, education, nursing, business, and the social sciences.',
          'MLA (Modern Language Association): English, literature, languages, and cultural studies.',
          'Chicago (The Chicago Manual of Style): history, art history, philosophy, and some humanities and social science publishing.',
        ],
        after: [
          'Each style is updated periodically, so check which edition your course uses.',
        ],
      },
      {
        heading: 'APA style at a glance',
        list: [
          'In-text citation: author and year, with a page number for direct quotations — (Nguyen, 2021, p. 14).',
          'Reference list titled “References”, in alphabetical order by author.',
          'The date comes early in the reference because recency matters in the sciences.',
          'Article and book titles in the reference list use sentence case.',
        ],
      },
      {
        heading: 'MLA style at a glance',
        list: [
          'In-text citation: author and page number, no comma — (Nguyen 14).',
          'Source list titled “Works Cited”, in alphabetical order by author.',
          'Titles use title case; book titles in italics, article titles in quotation marks.',
          'Built around “core elements” such as author, title, container, publisher, and date, so it adapts to most source types.',
        ],
      },
      {
        heading: 'Chicago style at a glance',
        paragraphs: [
          'Chicago offers two systems, and you should use only one in a paper.',
        ],
        list: [
          'Notes and bibliography: superscript numbers in the text point to footnotes or endnotes, with a full “Bibliography” at the end. Common in history and the humanities.',
          'Author-date: in-text citations similar to APA — (Nguyen 2021, 14) — with a reference list. Common in the sciences and social sciences.',
        ],
      },
      {
        heading: 'The same source in each style',
        paragraphs: [
          'A book by Linh Nguyen called The Quiet Classroom, published by Riverbank Press in 2021, cited at page 14:',
        ],
        list: [
          'APA in-text: (Nguyen, 2021, p. 14). Reference: Nguyen, L. (2021). The quiet classroom. Riverbank Press.',
          'MLA in-text: (Nguyen 14). Works Cited: Nguyen, Linh. The Quiet Classroom. Riverbank Press, 2021.',
          'Chicago note: 1. Linh Nguyen, The Quiet Classroom (Riverbank Press, 2021), 14. Bibliography: Nguyen, Linh. The Quiet Classroom. Riverbank Press, 2021.',
        ],
        after: [
          'In a real paper, titles of books are italicized in all three styles. The example source is invented for illustration.',
        ],
      },
      {
        heading: 'Habits that prevent citation mistakes',
        list: [
          'Record full source details the moment you take a note, not at the end.',
          'Cite paraphrases as well as quotations — the idea needs credit, not just the words.',
          'Check that every in-text citation has a matching entry in the list, and vice versa.',
          'Do not mix styles, even when a source gives you a ready-made citation in another one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the main difference between APA and MLA?',
        a: 'APA puts the year of publication in the in-text citation — (Nguyen, 2021) — because the sciences care about how recent research is. MLA uses the page number instead — (Nguyen 14) — because the humanities often quote specific passages.',
      },
      {
        q: 'Is Chicago style footnotes or in-text citations?',
        a: 'Both: Chicago has a notes-and-bibliography system that uses footnotes and an author-date system that uses in-text citations. Use whichever your instructor specifies, and never mix them.',
      },
      {
        q: 'Does Scriverly support all three styles?',
        a: 'Yes. Set APA, MLA, or Chicago when you create an essay and any feedback about citations follows that style. Scriverly does not generate citations for you.',
      },
    ],
  },
];
