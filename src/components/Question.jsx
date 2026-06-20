import { useState } from 'react'

export default function Question({ question, questionIndex, totalQuestions, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const { accent, options } = question
  const progress = ((questionIndex) / totalQuestions) * 100

  const handleSelect = (opt) => {
    if (selected !== null) return
    setSelected(opt.wi)
    setTimeout(() => onAnswer(opt.wi), 300)
  }

  const gridClass =
    options.length === 2 ? 'grid grid-cols-2 gap-3' :
    options.length === 3 ? 'grid grid-cols-1 gap-3' :
    'grid grid-cols-2 gap-3'

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: accent.light }}
    >
      {/* Progress bar */}
      <div className="h-1.5 bg-black/10 w-full">
        <div
          className="h-full rounded-r-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%`, background: accent.color }}
        />
      </div>

      {/* Step indicator */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent.color }}>
          Question {questionIndex + 1} of {totalQuestions}
        </span>
        <div className="flex gap-1.5">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i < questionIndex ? '20px' : i === questionIndex ? '28px' : '8px',
                background: i <= questionIndex ? accent.color : 'rgba(0,0,0,0.15)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Question text */}
      <div className="px-5 pt-6 pb-8 animate-fade-up">
        <h2
          className="font-black leading-tight mb-2"
          style={{
            fontSize: 'clamp(1.5rem, 6vw, 2rem)',
            color: '#18181b',
            letterSpacing: '-0.02em',
          }}
        >
          {question.question}
        </h2>
        <p className="text-sm" style={{ color: '#71717a' }}>
          {question.subtitle}
        </p>
      </div>

      {/* Answer options */}
      <div className={`px-5 pb-10 ${gridClass} animate-fade-up-1`}>
        {options.map((opt) => {
          const isSelected = selected === opt.wi
          return (
            <button
              key={opt.wi}
              onClick={() => handleSelect(opt)}
              className="text-left rounded-2xl border-2 transition-all duration-200 active:scale-95 focus:outline-none"
              style={{
                background: isSelected ? accent.light : '#ffffff',
                borderColor: isSelected ? accent.color : 'transparent',
                boxShadow: isSelected
                  ? `0 0 0 3px ${accent.color}33, 0 4px 16px ${accent.color}22`
                  : '0 2px 12px rgba(0,0,0,0.08)',
                padding: options.length === 2 ? '20px 18px' : '16px',
                transform: isSelected ? 'scale(1.02)' : undefined,
              }}
              onMouseEnter={e => {
                if (selected === null) e.currentTarget.style.borderColor = accent.color + '66'
              }}
              onMouseLeave={e => {
                if (selected !== opt.wi) e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              {options.length <= 3 ? (
                /* Horizontal layout for 2-3 options */
                <div className="flex items-start gap-4">
                  <span
                    className="text-3xl flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl"
                    style={{ background: isSelected ? accent.color + '22' : '#f4f4f5' }}
                  >
                    {opt.emoji}
                  </span>
                  <div>
                    <p className="font-bold text-base text-zinc-800">{opt.text}</p>
                    {opt.desc && (
                      <p className="text-sm mt-0.5" style={{ color: '#71717a' }}>{opt.desc}</p>
                    )}
                  </div>
                </div>
              ) : (
                /* Vertical layout for 4 options (2x2 grid) */
                <div className="flex flex-col items-center text-center gap-3">
                  <span
                    className="text-3xl w-14 h-14 flex items-center justify-center rounded-2xl"
                    style={{ background: isSelected ? accent.color + '22' : '#f4f4f5' }}
                  >
                    {opt.emoji}
                  </span>
                  <p className="font-bold text-sm text-zinc-800 leading-snug">{opt.text}</p>
                </div>
              )}

              {/* Checkmark */}
              {isSelected && (
                <div
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: accent.color }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
