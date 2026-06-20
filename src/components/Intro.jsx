export default function Intro({ onStart }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f97316 0%, #ec4899 45%, #8b5cf6 100%)' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-60px] left-[-60px] w-60 h-60 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }}
      />

      {/* Floating emoji decorations */}
      <div className="absolute top-10 left-8 text-4xl opacity-60 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>☀️</div>
      <div className="absolute top-20 right-10 text-3xl opacity-50 animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '3.5s' }}>🌊</div>
      <div className="absolute bottom-24 right-8 text-4xl opacity-60 animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '2.8s' }}>🌴</div>
      <div className="absolute bottom-16 left-10 text-3xl opacity-50 animate-bounce" style={{ animationDelay: '1.2s', animationDuration: '3.2s' }}>✈️</div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-md w-full">
        <div className="animate-fade-up text-7xl mb-6">🏝️</div>

        <h1
          className="animate-fade-up-1 text-white font-black leading-tight mb-4"
          style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', letterSpacing: '-0.02em' }}
        >
          What's your<br />summer getaway?
        </h1>

        <p className="animate-fade-up-2 text-white/80 text-lg leading-relaxed mb-10 max-w-xs mx-auto">
          Answer 5 quick questions and we'll match you with your perfect destination.
        </p>

        <div className="animate-fade-up-3">
          <button
            onClick={onStart}
            className="group bg-white font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl transition-all duration-200 hover:scale-105 hover:shadow-3xl active:scale-95"
            style={{ color: '#f97316' }}
          >
            Start Quiz
            <span className="inline-block ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </div>

        <p className="animate-fade-up-3 text-white/50 text-sm mt-6">
          Takes about 1 minute · 8 destinations
        </p>
      </div>
    </div>
  )
}
