import { useRef, useState, useCallback, useEffect } from 'react'

export default function ImageSlider({ enhanced }) {
  const wrapRef = useRef(null)
  const [pct, setPct] = useState(50)
  const dragging = useRef(false)

  const setPos = useCallback((clientX) => {
    if (!wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    const p = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    setPct(p)
  }, [])

  // Animate slider to 72% when "enhanced"
  useEffect(() => {
    if (enhanced) {
      let start = null
      const from = 50
      const to = 72
      const duration = 700
      function step(ts) {
        if (!start) start = ts
        const progress = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setPct(from + (to - from) * eased)
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }
  }, [enhanced])

  const onMouseDown = (e) => { dragging.current = true; setPos(e.clientX) }
  const onMouseMove = (e) => { if (dragging.current) setPos(e.clientX) }
  const onMouseUp = () => { dragging.current = false }
  const onTouchStart = (e) => { dragging.current = true; setPos(e.touches[0].clientX) }
  const onTouchMove = (e) => { if (dragging.current) setPos(e.touches[0].clientX) }
  const onTouchEnd = () => { dragging.current = false }

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/[0.07]"
      style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)' }}
    >
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-white/[0.07]">
        <span className="text-[10px] font-bold tracking-[0.14em] text-[#8b9cc8] uppercase">
          Before / After
        </span>
        <span className="text-[10px] text-[#8b9cc8]">Drag to compare</span>
      </div>

      {/* Slider area */}
      <div
        ref={wrapRef}
        className="relative h-56 md:h-64 cursor-col-resize select-none overflow-hidden"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        {/* BEFORE */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #0a0a1e 0%, #1a1a3e 50%, #0d0d2b 100%)',
          }}
        >
          {/* Decorative art — before (dim) */}
          <div className="relative w-full h-full overflow-hidden">
            <div
              className="absolute rounded-full"
              style={{
                width: 130, height: 130,
                top: '50%', left: '48%',
                transform: 'translate(-50%,-50%)',
                background: 'radial-gradient(circle, rgba(80,80,180,0.25), transparent)',
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                width: 60, height: 60,
                top: '30%', left: '70%',
                background: 'radial-gradient(circle, rgba(60,60,130,0.2), transparent)',
              }}
            />
          </div>
          <span
            className="absolute bottom-2.5 left-3 text-[9px] font-bold tracking-[0.14em] text-white px-2 py-0.5 rounded"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            ORIGINAL
          </span>
        </div>

        {/* AFTER */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #0f2045 0%, #1e3a6e 40%, #0a2040 70%, #16144a 100%)',
            clipPath: `inset(0 ${100 - pct}% 0 0)`,
          }}
        >
          {/* Decorative art — after (vivid, enhanced) */}
          <div className="relative w-full h-full overflow-hidden">
            <div
              className="absolute rounded-full"
              style={{
                width: 150, height: 150,
                top: '50%', left: '48%',
                transform: 'translate(-50%,-50%)',
                background: 'radial-gradient(circle, rgba(124,92,252,0.55), rgba(59,130,246,0.3), transparent)',
                filter: 'blur(3px)',
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                width: 80, height: 80,
                top: '28%', left: '68%',
                background: 'radial-gradient(circle, rgba(34,211,238,0.5), transparent)',
                filter: 'blur(2px)',
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                width: 40, height: 40,
                top: '65%', left: '25%',
                background: 'radial-gradient(circle, rgba(167,139,250,0.45), transparent)',
              }}
            />
          </div>
          <span
            className="absolute bottom-2.5 right-3 text-[9px] font-bold tracking-[0.14em] text-white px-2 py-0.5 rounded"
            style={{ background: 'rgba(124,92,252,0.8)' }}
          >
            ENHANCED
          </span>
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-[2px] pointer-events-none"
          style={{
            left: `${pct}%`,
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.75)',
          }}
        />

        {/* Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center pointer-events-none z-10 text-gray-700 font-bold text-sm"
          style={{
            left: `${pct}%`,
            background: 'rgba(255,255,255,0.95)',
            boxShadow: '0 2px 14px rgba(0,0,0,0.55)',
          }}
        >
          ⇔
        </div>
      </div>
    </div>
  )
}
