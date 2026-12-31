import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** Fixed page background: fading grid, slow drifting glow orbs and a soft light that follows the cursor. */
export function Background() {
  const spot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        spot.current?.style.setProperty('--mx', `${e.clientX}px`)
        spot.current?.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />

      <motion.div
        className="absolute -top-40 left-[10%] h-[34rem] w-[34rem] rounded-full bg-primary/30 blur-[120px]"
        animate={{ x: [0, 80, -40, 0], y: [0, 60, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-[30%] -right-40 h-[30rem] w-[30rem] rounded-full bg-accent/30 blur-[120px]"
        animate={{ x: [0, -70, 30, 0], y: [0, -50, 40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-10rem] left-[35%] h-[26rem] w-[26rem] rounded-full bg-pink/20 blur-[130px]"
        animate={{ x: [0, 50, -60, 0], y: [0, -30, 10, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        ref={spot}
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(600px circle at var(--mx, -999px) var(--my, -999px), rgb(34 211 238 / 0.06), transparent 40%)',
        }}
      />
    </div>
  )
}
