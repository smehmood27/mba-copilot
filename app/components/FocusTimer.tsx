'use client';

import { Coffee, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * A Pomodoro timer: 25 minutes of focus, then a 5-minute break, then back again.
 * Click to start, click again to stop and reset. It counts against the clock, so a
 * background tab that throttles timers still shows the right time.
 */
export default function FocusTimer() {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  // When the current round ends (ms since 1970), or null while stopped.
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [left, setLeft] = useState(FOCUS_SECONDS);

  useEffect(() => {
    if (endsAt === null) return;
    const id = setInterval(() => {
      const remaining = Math.round((endsAt - Date.now()) / 1000);
      if (remaining > 0) {
        setLeft(remaining);
        return;
      }
      // Round over: flip between focus and break and keep going.
      const next = mode === 'focus' ? 'break' : 'focus';
      const seconds = next === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS;
      setMode(next);
      setLeft(seconds);
      setEndsAt(Date.now() + seconds * 1000);
    }, 500);
    return () => clearInterval(id);
  }, [endsAt, mode]);

  const running = endsAt !== null;
  const toggle = () => {
    if (running) {
      setEndsAt(null);
      setMode('focus');
      setLeft(FOCUS_SECONDS);
    } else {
      setEndsAt(Date.now() + left * 1000);
    }
  };

  const Icon = mode === 'focus' ? Timer : Coffee;
  return (
    <button
      onClick={toggle}
      className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors tabular-nums ${
        running
          ? 'bg-columbia-50 border-columbia-300 text-columbia-700'
          : 'border-slate-200 text-slate-600 hover:bg-slate-100'
      }`}
      title={
        running
          ? `${mode === 'focus' ? 'Focus' : 'Break'} round: click to stop`
          : 'Start a 25-minute focus round'
      }
      aria-label={running ? 'Stop the focus timer' : 'Start a 25-minute focus timer'}
    >
      <Icon className="w-3.5 h-3.5" />
      {running ? `${mode === 'focus' ? 'Focus' : 'Break'} ${clock(left)}` : 'Focus'}
    </button>
  );
}
