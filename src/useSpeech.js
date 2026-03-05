// useSpeech.js
// iOS swap: vervang door expo-speech → Speech.speak(text, { language:'nl-NL', rate:0.92, pitch:1.15 })

import { useRef, useEffect, useCallback } from 'react'

export function useSpeech() {
  const voiceRef = useRef(null)

  useEffect(() => {
    const pick = () => {
      const voices = window.speechSynthesis?.getVoices() || []
      if (!voices.length) return
      const order = [
        v => v.lang.startsWith('nl') && /fenna|lotte|sarah|femke/i.test(v.name),
        v => v.name === 'Google Nederlands',
        v => v.lang.startsWith('nl') && !/xander|male/i.test(v.name),
        v => v.lang.startsWith('nl'),
        v => true,
      ]
      for (const test of order) {
        const m = voices.find(test)
        if (m) { voiceRef.current = m; return }
      }
    }
    pick()
    if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = pick
  }, [])

  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    if (voiceRef.current) u.voice = voiceRef.current
    u.lang='nl-NL'; u.rate=0.92; u.pitch=1.15; u.volume=0.9
    window.speechSynthesis.speak(u)
  }, [])

  return { speak }
}
