import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  currentStreak,
  DEFAULT_PERSONALIZATION,
  greeting,
  parsePersonalization,
  parseStats,
  recordQuestion,
} from './personalize.ts';

test('parsePersonalization keeps good values and repairs bad ones', () => {
  assert.deepEqual(parsePersonalization(null), DEFAULT_PERSONALIZATION);
  assert.deepEqual(parsePersonalization('not json'), DEFAULT_PERSONALIZATION);
  const p = parsePersonalization(
    JSON.stringify({ name: ' Sam ', copilotName: '', accent: 'neon', display: 'sans' }),
  );
  assert.equal(p.name, 'Sam');
  assert.equal(p.copilotName, 'MBA Copilot'); // blank falls back
  assert.equal(p.accent, 'columbia'); // unknown accent falls back
  assert.equal(p.display, 'sans');
  assert.equal(parsePersonalization(JSON.stringify({ accent: 'ember' })).accent, 'ember');
});

test('greeting follows the hour and the name', () => {
  assert.equal(greeting('Sam', new Date(2026, 11, 3, 9)), 'Good morning, Sam');
  assert.equal(greeting('', new Date(2026, 11, 3, 14)), 'Good afternoon');
  assert.equal(greeting('Sam', new Date(2026, 11, 3, 20)), 'Good evening, Sam');
  assert.equal(greeting('Sam', new Date(2026, 11, 3, 2)), 'Still up, Sam');
});

test('recordQuestion counts questions and adds each day once', () => {
  const day = new Date(2026, 11, 3, 10);
  let s = recordQuestion({ days: [], questions: 0 }, day);
  s = recordQuestion(s, new Date(2026, 11, 3, 23));
  assert.deepEqual(s, { days: ['2026-12-03'], questions: 2 });
});

test('currentStreak counts consecutive days and survives until the day is over', () => {
  const today = new Date(2026, 11, 3);
  const stats = { days: ['2026-12-01', '2026-12-02', '2026-12-03'], questions: 5 };
  assert.equal(currentStreak(stats, today), 3);
  // Haven't studied yet today: yesterday's streak still stands.
  assert.equal(currentStreak({ days: ['2026-12-01', '2026-12-02'], questions: 2 }, today), 2);
  // A gap resets it.
  assert.equal(currentStreak({ days: ['2026-11-28'], questions: 1 }, today), 0);
  assert.equal(currentStreak({ days: [], questions: 0 }, today), 0);
});

test('parseStats drops malformed days', () => {
  assert.deepEqual(parseStats(JSON.stringify({ days: ['2026-12-03', 'yesterday', 7], questions: 3.9 })), {
    days: ['2026-12-03'],
    questions: 3,
  });
});
