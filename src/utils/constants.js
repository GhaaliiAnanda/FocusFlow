export const MODES = {
  focus: {
    id: 'focus',
    label: 'Fokus',
    shortLabel: 'Fokus',
    defaultMinutes: 25,
    description: 'Waktunya berkonsentrasi penuh tanpa distraksi.',
    theme: {
      pageBg: 'bg-rose-50/60 dark:bg-slate-950',
      glowBg: 'bg-rose-500/10 dark:bg-rose-500/15',
      tabActive: 'bg-rose-500 text-white shadow-sm shadow-rose-500/25',
      buttonPrimary:
        'bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white shadow-lg shadow-rose-500/25',
      ringStroke: 'stroke-rose-500 dark:stroke-rose-400',
      badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
      accentText: 'text-rose-600 dark:text-rose-400',
      activeTaskBorder:
        'border-rose-400 bg-rose-50/80 dark:border-rose-500/60 dark:bg-rose-500/10',
      ringFocus: 'focus:ring-rose-500/30 focus:border-rose-400',
    },
  },
  shortBreak: {
    id: 'shortBreak',
    label: 'Istirahat Pendek',
    shortLabel: 'Istirahat Pendek',
    defaultMinutes: 5,
    description: 'Ambil napas sejenak, regangkan badan, dan minum air.',
    theme: {
      pageBg: 'bg-emerald-50/60 dark:bg-slate-950',
      glowBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
      tabActive: 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25',
      buttonPrimary:
        'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-lg shadow-emerald-600/25',
      ringStroke: 'stroke-emerald-500 dark:stroke-emerald-400',
      badge:
        'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
      accentText: 'text-emerald-600 dark:text-emerald-400',
      activeTaskBorder:
        'border-emerald-400 bg-emerald-50/80 dark:border-emerald-500/60 dark:bg-emerald-500/10',
      ringFocus: 'focus:ring-emerald-500/30 focus:border-emerald-400',
    },
  },
  longBreak: {
    id: 'longBreak',
    label: 'Istirahat Panjang',
    shortLabel: 'Istirahat Panjang',
    defaultMinutes: 15,
    description: 'Pulihkan energi sebelum masuk ke sesi fokus berikutnya.',
    theme: {
      pageBg: 'bg-sky-50/60 dark:bg-slate-950',
      glowBg: 'bg-sky-500/10 dark:bg-sky-500/15',
      tabActive: 'bg-sky-600 text-white shadow-sm shadow-sky-600/25',
      buttonPrimary:
        'bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white shadow-lg shadow-sky-600/25',
      ringStroke: 'stroke-sky-500 dark:stroke-sky-400',
      badge: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
      accentText: 'text-sky-600 dark:text-sky-400',
      activeTaskBorder:
        'border-sky-400 bg-sky-50/80 dark:border-sky-500/60 dark:bg-sky-500/10',
      ringFocus: 'focus:ring-sky-500/30 focus:border-sky-400',
    },
  },
}

export const MODE_ORDER = ['focus', 'shortBreak', 'longBreak']

export const DEFAULT_SETTINGS = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
  darkMode: false,
}
