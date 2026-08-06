import { useState } from 'react'

const PALETTE = ['#1a1a4e', '#2d2878', '#5b4fcf', '#8b74f0', '#c4b5fd']

export default function ControlPanel({ sharpness, brightness, onEnhance }) {
  const [scale, setScale] = useState('4x')
  const [contrast, setContrast] = useState(130)
  const [saving, setSaving] = useState(false)
  const [enhancing, setEnhancing] = useState(false)

  function handleEnhance() {
    setEnhancing(true)
    setTimeout(() => {
      setEnhancing(false)
      onEnhance()
    }, 900)
  }

  function handleSave() {
    setSaving(true)
    setTimeout(() => setSaving(false), 1200)
  }

  const contrastDisplay = (contrast / 100).toFixed(2)

  const sharpStyle = {
    width: `${sharpness}%`,
    background: 'linear-gradient(90deg, #7c5cfc, #a78bfa)',
    transition: 'width 0.6s cubic-bezier(.4,0,.2,1)',
  }
  const brightStyle = {
    width: `${brightness}%`,
    background: 'linear-gradient(90deg, #3b82f6, #22d3ee)',
    transition: 'width 0.6s cubic-bezier(.4,0,.2,1)',
  }
  const contrastTrack = {
    background: `linear-gradient(90deg, #7c5cfc ${contrast / 3}%, rgba(255,255,255,0.1) ${contrast / 3}%)`,
  }

  return (
    <div
      className="rounded-2xl p-4 border border-white/[0.07] grid grid-cols-2 gap-4"
      style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)' }}
    >
      {/* ANALYSIS */}
      <div>
        <h4 className="text-[10px] font-bold tracking-[0.14em] text-[#8b9cc8] uppercase mb-3">
          Analysis
        </h4>

        {/* Sharpness */}
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#8b9cc8]">Sharpness</span>
            <span className="font-semibold text-purple-300">{sharpness}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
            <div className="h-full rounded-full" style={sharpStyle} />
          </div>
        </div>

        {/* Brightness */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#8b9cc8]">Brightness</span>
            <span className="font-semibold text-blue-300">{brightness}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
            <div className="h-full rounded-full" style={brightStyle} />
          </div>
        </div>

        {/* Palette */}
        <div className="flex gap-1.5">
          {PALETTE.map((c) => (
            <div
              key={c}
              className="w-5 h-5 rounded-[4px] ring-1 ring-white/10 cursor-pointer hover:scale-110 transition-transform"
              style={{ background: c }}
            />
          ))}
          <span className="text-[10px] text-[#8b9cc8] self-center ml-1">palette</span>
        </div>
      </div>

      {/* UPSCALE + CONTRAST */}
      <div>
        <h4 className="text-[10px] font-bold tracking-[0.14em] text-[#8b9cc8] uppercase mb-3">
          Upscale
        </h4>

        <div className="flex gap-2 mb-4 flex-wrap">
          {['1x', '2x', '4x'].map((s) => (
            <button
              key={s}
              onClick={() => setScale(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                scale === s
                  ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_12px_rgba(124,92,252,0.45)]'
                  : 'bg-transparent border-white/10 text-[#8b9cc8] hover:border-purple-500/50 hover:text-purple-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#8b9cc8]">Contrast</span>
            <span className="font-semibold text-purple-300">{contrastDisplay}</span>
          </div>
          <input
            type="range"
            min="100"
            max="300"
            step="1"
            value={contrast}
            onChange={(e) => setContrast(Number(e.target.value))}
            style={contrastTrack}
            className="w-full"
          />
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="col-span-2 flex gap-3">
        <button
          onClick={handleEnhance}
          disabled={enhancing}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold transition-all duration-200 disabled:opacity-70"
          style={{
            background: enhancing
              ? 'linear-gradient(135deg, #5a3dbf, #2563eb)'
              : 'linear-gradient(135deg, #7c5cfc, #3b82f6)',
            boxShadow: enhancing
              ? 'none'
              : '0 0 20px rgba(124,92,252,0.4)',
          }}
        >
          <span
            className="text-sm"
            style={{ animation: enhancing ? 'spin3 1s linear infinite' : 'spin3 3s linear infinite' }}
          >
            ✦
          </span>
          {enhancing ? 'Enhancing...' : 'Enhance'}
        </button>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl text-sm font-medium border border-white/10 bg-white/[0.04] text-white/90 transition-all duration-200 hover:bg-white/[0.08] hover:border-white/20 disabled:opacity-60"
        >
          {saving ? '✓ Saved' : '↓ Save'}
        </button>
      </div>
    </div>
  )
}
