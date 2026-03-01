import { useRef } from 'react'

export function useBattlefieldSound() {
  const audioContextRef = useRef<AudioContext | null>(null)

  const play = () => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return

      if (!audioContextRef.current) {
        audioContextRef.current = new Ctx()
      }

      const ctx = audioContextRef.current
      if (ctx.state === 'suspended') {
        ctx.resume()
      }

      const now = ctx.currentTime

      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      oscillator.type = 'sawtooth'
      oscillator.frequency.setValueAtTime(150, now)
      oscillator.frequency.exponentialRampToValueAtTime(20, now + 0.15)

      gainNode.gain.setValueAtTime(0.15, now)
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.2)

      oscillator.start(now)
      oscillator.stop(now + 0.2)
    } catch {
      // Fallback: no sound if AudioContext not supported
    }
  }

  return { play }
}
