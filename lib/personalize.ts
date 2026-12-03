/** Personal touches kept in this browser: names, accent palette, heading font, study streak. */

export const ACCENTS = [
  { id: 'columbia', label: 'Columbia', swatch: '#006fcf' },
  { id: 'ember', label: 'Ember', swatch: '#ea580c' },
  { id: 'forest', label: 'Forest', swatch: '#059669' },
  { id: 'violet', label: 'Violet', swatch: '#7c3aed' },
  { id: 'rose', label: 'Rose', swatch: '#e11d48' },
] as const;

export type AccentId = (typeof ACCENTS)[number]['id'];
export type DisplayFont = 'serif' | 'sans';

export interface Personalization {
  name: string;
  copilotName: string;
  accent: AccentId;
  display: DisplayFont;
}

export const DEFAULT_COPILOT_NAME = 'MBA Copilot';
export const PERSONALIZE_KEY = 'personalization';
export const STUDY_STATS_KEY = 'studyStats';

export const DEFAULT_PERSONALIZATION: Personalization = {
  name: '',
  copilotName: DEFAULT_COPILOT_NAME,
  accent: 'columbia',
  display: 'serif',
};

/** Read saved personalization, falling back field by field so a bad value can't break the page. */
export function parsePersonalization(raw: string | null): Personalization {
  const base = DEFAULT_PERSONALIZATION;
  if (!raw) return base;
  try {
    const p: unknown = JSON.parse(raw);
    if (typeof p !== 'object' || p === null) return base;
    const o = p as Record<string, unknown>;
    const text = (v: unknown, fallback: string, max: number) =>
      typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : fallback;
    return {
      name: typeof o.name === 'string' ? o.name.trim().slice(0, 30) : base.name,
      copilotName: text(o.copilotName, base.copilotName, 30),
      accent: ACCENTS.some((a) => a.id === o.accent) ? (o.accent as AccentId) : base.accent,
      display: o.display === 'sans' ? 'sans' : 'serif',
    };
  } catch {
    return base;
  }
}

/** "Good morning, Sam" by the hour; without a name, no comma. */
export function greeting(name: string, now: Date): string {
  const h = now.getHours();
  const part = h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return name ? `${part}, ${name}` : part;
}

export interface StudyStats {
  days: string[]; // YYYY-MM-DD, most recent 60
  questions: number;
}

export const EMPTY_STATS: StudyStats = { days: [], questions: 0 };

export function parseStats(raw: string | null): StudyStats {
  if (!raw) return EMPTY_STATS;
  try {
    const p = JSON.parse(raw) as Partial<StudyStats>;
    const days = Array.isArray(p.days)
      ? p.days.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
      : [];
    const questions = typeof p.questions === 'number' && p.questions > 0 ? Math.floor(p.questions) : 0;
    return { days, questions };
  } catch {
    return EMPTY_STATS;
  }
}

/** A local calendar day as YYYY-MM-DD (not UTC, so a late-night study session counts today). */
export function dayKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

/** Count one more question, and today as a study day. */
export function recordQuestion(stats: StudyStats, today: Date): StudyStats {
  const key = dayKey(today);
  const days = stats.days.includes(key) ? stats.days : [...stats.days, key].sort().slice(-60);
  return { days, questions: stats.questions + 1 };
}

/** Days in a row up to today (or up to yesterday, so the streak survives until you've studied today). */
export function currentStreak(stats: StudyStats, today: Date): number {
  const have = new Set(stats.days);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!have.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (have.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
