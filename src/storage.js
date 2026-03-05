// storage.js — alle lokale opslag
// iOS swap: vervang localStorage door AsyncStorage met dezelfde interface

const KEY = 'kernkracht-v1'

export const DEFAULT_PROGRESS = {
  level: 1,
  durationMultiplier: 1.0,
  restReduction: 0,
  sets: 2,
  totalSessions: 0,
  lastRPE: null,
  lastDate: null,
  lastExerciseIds: [],
  setsUp: false,
}

export const DEFAULT_REMINDERS = {
  days: [],
  time: '07:00',
  enabled: false,
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) }
  } catch { return null }
}

export function saveProgress(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch {}
}

export function loadReminders() {
  try {
    const raw = localStorage.getItem(KEY + '-rem')
    if (!raw) return null
    return { ...DEFAULT_REMINDERS, ...JSON.parse(raw) }
  } catch { return null }
}

export function saveReminders(r) {
  try { localStorage.setItem(KEY + '-rem', JSON.stringify(r)) } catch {}
}
