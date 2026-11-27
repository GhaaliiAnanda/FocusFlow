let sharedAudioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx()
  }
  return sharedAudioCtx
}

/**
 * Membuka/melanjutkan AudioContext pada interaksi pengguna agar alarm dapat berbunyi otomatis.
 */
export async function unlockAudio() {
  const ctx = getAudioContext()
  if (!ctx) return
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      // Abaikan jika browser menolak resume tanpa gesture
    }
  }
}

/**
 * Memainkan nada chime lembut menggunakan Web Audio API tanpa file eksternal.
 */
export async function playAlarmSound() {
  const ctx = getAudioContext()
  if (!ctx) return

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      return
    }
  }

  const now = ctx.currentTime
  // Tiga nada lembut naik (C5 - E5 - G5) diulang sekali dengan jeda singkat
  const notes = [
    { freq: 523.25, start: 0, duration: 0.45 },
    { freq: 659.25, start: 0.18, duration: 0.45 },
    { freq: 783.99, start: 0.36, duration: 0.7 },
    { freq: 523.25, start: 0.95, duration: 0.45 },
    { freq: 659.25, start: 1.13, duration: 0.45 },
    { freq: 783.99, start: 1.31, duration: 0.85 },
  ]

  notes.forEach(({ freq, start, duration }) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now + start)

    gain.gain.setValueAtTime(0.0001, now + start)
    gain.gain.exponentialRampToValueAtTime(0.16, now + start + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now + start)
    osc.stop(now + start + duration + 0.05)
  })
}
