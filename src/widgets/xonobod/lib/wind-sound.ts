const SECONDS = 2.8
const SILENCE = 0.0001

interface WindSound {
  readonly blow: () => void
  readonly close: () => void
}

function noise(audio: AudioContext): AudioBufferSourceNode {
  const buffer = audio.createBuffer(1, audio.sampleRate * Math.ceil(SECONDS), audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1
  const source = audio.createBufferSource()
  source.buffer = buffer
  return source
}

/** The wind is filtered noise that swells and dies away. Nothing sounds until the first blow. */
export function createWindSound(): WindSound {
  let context: AudioContext | null = null

  function blow() {
    context ??= new AudioContext()
    void context.resume()
    const start = context.currentTime + 0.01

    const air = context.createBiquadFilter()
    air.type = 'bandpass'
    air.Q.value = 1.4
    air.frequency.setValueAtTime(260, start)
    air.frequency.linearRampToValueAtTime(760, start + 1.1)
    air.frequency.linearRampToValueAtTime(220, start + SECONDS)

    const swell = context.createGain()
    swell.gain.setValueAtTime(SILENCE, start)
    swell.gain.linearRampToValueAtTime(0.3, start + 0.9)
    swell.gain.linearRampToValueAtTime(SILENCE, start + SECONDS)

    const source = noise(context)
    source.connect(air).connect(swell).connect(context.destination)
    source.start(start)
  }

  return {
    blow,
    close: () => {
      void context?.close()
      context = null
    },
  }
}
