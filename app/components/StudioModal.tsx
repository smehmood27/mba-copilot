'use client';

import { Check, X } from 'lucide-react';
import {
  ACCENTS,
  DEFAULT_COPILOT_NAME,
  type Personalization,
} from '@/lib/personalize';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  value: Personalization;
  onChange: (next: Personalization) => void;
}

/** "Make it yours": names, accent palette and heading font. Changes apply live. */
export default function StudioModal({ isOpen, onClose, value, onChange }: Props) {
  if (!isOpen) return null;
  const set = (patch: Partial<Personalization>) => onChange({ ...value, ...patch });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Make it yours"
        className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-800">Make it yours</h2>
            <p className="text-sm text-slate-500 mt-0.5">Saved in this browser only.</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg" aria-label="Close">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <label className="block mb-4">
          <span className="text-sm font-medium text-slate-700">Your first name</span>
          <input
            value={value.name}
            onChange={(e) => set({ name: e.target.value.slice(0, 30) })}
            placeholder="For your greeting"
            className="mt-1 w-full px-3 py-2 bg-white text-slate-800 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-columbia-500"
          />
        </label>

        <label className="block mb-5">
          <span className="text-sm font-medium text-slate-700">Name your copilot</span>
          <input
            value={value.copilotName}
            onChange={(e) => set({ copilotName: e.target.value.slice(0, 30) })}
            onBlur={() => !value.copilotName.trim() && set({ copilotName: DEFAULT_COPILOT_NAME })}
            placeholder={DEFAULT_COPILOT_NAME}
            className="mt-1 w-full px-3 py-2 bg-white text-slate-800 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-columbia-500"
          />
        </label>

        <p className="text-sm font-medium text-slate-700 mb-2">Accent color</p>
        <div className="flex gap-3 mb-5">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              onClick={() => set({ accent: a.id })}
              className="flex flex-col items-center gap-1 text-xs text-slate-600"
              aria-pressed={value.accent === a.id}
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center ring-offset-2 ring-offset-white transition-all ${
                  value.accent === a.id ? 'ring-2 ring-slate-800 scale-110' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: a.swatch }}
              >
                {value.accent === a.id && <Check className="w-5 h-5 text-white" />}
              </span>
              {a.label}
            </button>
          ))}
        </div>

        <p className="text-sm font-medium text-slate-700 mb-2">Heading style</p>
        <div className="grid grid-cols-2 gap-2">
          {(['serif', 'sans'] as const).map((d) => (
            <button
              key={d}
              onClick={() => set({ display: d })}
              aria-pressed={value.display === d}
              className={`px-3 py-3 rounded-xl border text-lg transition-colors ${
                value.display === d
                  ? 'border-columbia-500 bg-columbia-50 text-columbia-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              } ${d === 'serif' ? 'font-display' : 'font-sans'}`}
            >
              {d === 'serif' ? 'Editorial' : 'Modern'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
