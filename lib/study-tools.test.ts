import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chatToMarkdown, FOLLOW_UPS, STUDY_TOOLS } from './study-tools.ts';

test('every study tool and follow-up has a label and a prompt', () => {
  for (const item of [...STUDY_TOOLS, ...FOLLOW_UPS]) {
    assert.ok(item.label.length > 0);
    assert.ok(item.prompt.length > 20);
  }
  assert.equal(new Set(STUDY_TOOLS.map((t) => t.id)).size, STUDY_TOOLS.length);
});

test('chatToMarkdown labels speakers and lists each answer\'s sources once', () => {
  const md = chatToMarkdown(
    [
      { role: 'user', content: 'What is a moat?' },
      {
        role: 'assistant',
        content: 'A durable advantage.',
        sources: [
          { filename: 'Strategy/ch1.pdf', score: 0.8 },
          { filename: 'Strategy/ch1.pdf', score: 0.7 },
        ],
      },
    ],
    new Date('2026-12-03T10:00:00Z'),
  );
  assert.match(md, /^# MBA Copilot chat/);
  assert.match(md, /_Exported 2026-12-03_/);
  assert.match(md, /## You\n\nWhat is a moat\?/);
  assert.match(md, /## Copilot\n\nA durable advantage\./);
  assert.equal(md.match(/ch1\.pdf/g)?.length, 1);
});
