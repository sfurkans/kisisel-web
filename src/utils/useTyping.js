import { useState, useEffect } from 'react'

export function useTyping(texts, { speed = 80, deleteSpeed = 40, pause = 1800 } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState('typing')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const current = texts[index]

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        const t = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          speed
        )
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setPhase('deleting'), pause)
      return () => clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (displayed.length > 0) {
        const t = setTimeout(
          () => setDisplayed((d) => d.slice(0, -1)),
          deleteSpeed
        )
        return () => clearTimeout(t)
      }
      setIndex((i) => (i + 1) % texts.length)
      setPhase('typing')
    }
  }, [displayed, phase, index, texts, speed, deleteSpeed, pause])

  return displayed
}
