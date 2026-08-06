import ImageSlider from './ImageSlider'
import ControlPanel from './ControlPanel'
import { useState } from 'react'

const techBadges = [
  { label: 'React + Vite', color: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300' },
  { label: 'Python 3.9+', color: 'border-yellow-400/30 bg-yellow-400/10 text-yellow-300' },
  { label: 'OpenCV', color: 'border-red-400/30 bg-red-400/10 text-red-400' },
  { label: 'Express', color: 'border-purple-400/40 bg-purple-400/10 text-purple-300' },
]

export default function Hero() {
  const [enhanced, setEnhanced] = useState(false)
  const [sharpness, setSharpness] = useState(87)
  const [brightness, setBrightness] = useState(63)

  function handleEnhance() {
    setSharpness(Math.round(75 + Math.random() * 22))
    setBrightness(Math.round(52 + Math.random() * 38))
    setEnhanced(true)
  }

  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ── LEFT ── */}
        <div className="flex flex-col gap-7">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#a78bfa] animate-pulse2" />
            Fully offline &middot; No API key
          </div>

          {/* Headline */}
          <div>
            <h1 className="font-serif text-5xl xl:text-6xl leading-[1.08] tracking-tight">
              <em
                className="not-italic"
                style={{
                  background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Enhance
              </em>
              <br />
              every image.
            </h1>
            <p className="font-serif text-3xl xl:text-4xl text-white/30 italic mt-1 font-normal">
              No cloud.
            </p>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-[#8b9cc8] max-w-sm">
            Advanced image enhancement using OpenCV, Pillow, and NumPy. Upscale,
            sharpen, and denoise images locally with zero internet dependency.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 flex-wrap">
            <button
              style={{
                background: 'linear-gradient(135deg, #7c5cfc, #3b82f6)',
                boxShadow: '0 0 24px rgba(124,92,252,0.4)',
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(124,92,252,0.55)] active:scale-95"
            >
              &#8594; Run Locally
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border border-white/10 bg-white/[0.04] text-white/90 backdrop-blur transition-all duration-200 hover:border-purple-500/50 hover:bg-purple-500/10 active:scale-95">
              Live Demo &#8595;
            </button>
          </div>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2">
            {techBadges.map((b) => (
              <span
                key={b.label}
                className={`px-3 py-1 rounded-md text-[11px] font-bold tracking-wider border ${b.color}`}
              >
                {b.label}
              </span>
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-col gap-4">
          <ImageSlider enhanced={enhanced} />
          <ControlPanel
            sharpness={sharpness}
            brightness={brightness}
            onEnhance={handleEnhance}
          />
        </div>

      </div>
    </section>
  )
}
