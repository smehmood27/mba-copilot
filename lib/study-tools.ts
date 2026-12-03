/** One-click study prompts, quick follow-ups, and chat export. Pure helpers, no React. */

export interface StudyTool {
  id: string;
  label: string;
  hint: string;
  prompt: string;
}

/** Each prompt goes through the normal chat, so answers still cite the student's documents. */
export const STUDY_TOOLS: StudyTool[] = [
  {
    id: 'summary',
    label: 'Summarize',
    hint: 'The big ideas in a page',
    prompt:
      'Summarize the key ideas in my selected documents. Start with a three-sentence overview, then give the main points as short bullets, each with its source.',
  },
  {
    id: 'quiz',
    label: 'Quiz me',
    hint: '5 questions, one at a time',
    prompt:
      'Quiz me on my selected documents. Ask 5 questions of increasing difficulty, one at a time. Ask the first question now and wait for my answer before giving feedback and the next question.',
  },
  {
    id: 'flashcards',
    label: 'Flashcards',
    hint: 'Front and back, ready to review',
    prompt:
      'Make 10 flashcards from my selected documents. Format each as **Q:** question, then **A:** answer, with the source in brackets. Focus on concepts, frameworks and definitions an MBA exam could test.',
  },
  {
    id: 'cheatsheet',
    label: 'Cheat sheet',
    hint: 'One page for exam day',
    prompt:
      'Build a one-page exam cheat sheet from my selected documents: key frameworks, formulas, definitions and the examples worth remembering. Use headings and tight bullets, and cite the source for each item.',
  },
  {
    id: 'terms',
    label: 'Key terms',
    hint: 'A glossary of what matters',
    prompt:
      'List the 12 most important terms in my selected documents as a glossary. Give each a one-sentence plain-English definition and the document it comes from.',
  },
];

export interface FollowUp {
  label: string;
  prompt: string;
}

/** Chips shown under the latest answer. */
export const FOLLOW_UPS: FollowUp[] = [
  { label: 'Explain simpler', prompt: 'Explain your last answer more simply, as if to a smart friend outside business.' },
  { label: 'Go deeper', prompt: 'Go deeper on your last answer: the reasoning, the trade-offs and what the documents say about them.' },
  { label: 'Give an example', prompt: 'Give a concrete real-world example that illustrates your last answer.' },
  { label: 'Test me on this', prompt: 'Ask me one question that tests whether I understood your last answer, then wait for my reply.' },
];

interface ExportableMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: { filename: string; score: number }[];
}

/** A whole conversation as Markdown, with each answer's source documents listed. */
export function chatToMarkdown(messages: ExportableMessage[], when: Date): string {
  const lines = [`# MBA Copilot chat`, '', `_Exported ${when.toISOString().slice(0, 10)}_`, ''];
  for (const msg of messages) {
    lines.push(msg.role === 'user' ? '## You' : '## Copilot', '', msg.content.trim(), '');
    if (msg.sources && msg.sources.length > 0) {
      const names = [...new Set(msg.sources.map((s) => s.filename))];
      lines.push(`_Sources: ${names.join(', ')}_`, '');
    }
  }
  return lines.join('\n');
}
