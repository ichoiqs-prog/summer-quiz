import { useState } from 'react'

export default function Result({ result, onRestart }) {
  const [imgError, setImgError] = useState(false)
  const [toast, setToast] = useState(false)

  const handleShare = async () => {
    const text = `My perfect summer getaway is ${result.name}, ${result.country} ${result.flag}\n\n"${result.catchphrase}"\n\nWhat's yours? → Take the quiz!`
    if (navigator.share) {
      try {
        await navigator.share({ title: "My Summer Getaway", text })
      } catch {}
    } else {
      await navigator.clipboard.writeText(text)
      setToast(true)
      setTimeout(() => setToast(false), 2500)
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col animate-fade-in">
      {/* Background image */}
      {!imgError ? (
        <img
          src={result.image}
          alt={result.name}
          className="fixed inset-0 w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className="fixed inset-0 w-full h-full"
          style={{ background: result.fallback }}
        />
      )}

      {/* Gradient overlays */}
      <div className="fixed inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
      <div className="fixed inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />

      {/* Scrollable content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top spacer — taps through to image */}
        <div className="flex-1 min-h-[30vh]" />

        {/* Content card area */}
        <div className="px-5 pb-10 pt-8 max-w-lg mx-auto w-full animate-fade-up">

          {/* Label */}
          <p className="text-white/60 text-xs font-semibold uppercase tracking-[0.18em] mb-3">
            Your perfect summer getaway ✈️
          </p>

          {/* Destination name */}
          <h1
            className="text-white font-black leading-none mb-1"
            style={{ fontSize: 'clamp(2.8rem, 14vw, 5rem)', letterSpacing: '-0.03em' }}
          >
            {result.name}
          </h1>
          <p className="text-white/70 text-xl font-medium mb-5">
            {result.country} {result.flag}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {result.tags.map(tag => (
              <span
                key={tag}
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', backdropFilter: 'blur(4px)' }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="w-12 h-0.5 bg-white/30 mb-5" />

          {/* Catchphrase */}
          <p className="text-white text-xl font-semibold italic leading-snug mb-4">
            "{result.catchphrase}"
          </p>

          {/* Description */}
          <p className="text-white/75 text-sm leading-relaxed mb-8">
            {result.description}
          </p>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={onRestart}
              className="flex-1 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)' }}
            >
              🔄 Take Quiz Again
            </button>
            <button
              onClick={handleShare}
              className="flex-1 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95"
              style={{ background: '#ffffff', color: '#18181b' }}
            >
              📤 Share Result
            </button>
          </div>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div
          className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-xl z-50 animate-toast whitespace-nowrap"
        >
          ✓ Copied to clipboard!
        </div>
      )}
    </div>
  )
}
